require('dotenv').config();
const express = require('express');
const path = require('path');
const fs = require('fs');
const crypto = require('crypto');
const Safepay = require('@sfpy/node-core');

const app = express();
app.use(express.json({ limit: '100kb' }));
app.use(express.urlencoded({ extended: false }));
app.use(express.static(__dirname));

const PORT = Number(process.env.PORT || 3000);
const ENV = (process.env.SAFEPAY_ENV || 'sandbox').toLowerCase();
const HOST = ENV === 'production' ? 'https://api.getsafepay.com' : 'https://sandbox.api.getsafepay.com';
const BASE_URL = (process.env.BASE_URL || `http://localhost:${PORT}`).replace(/\/$/, '');
const PRICE = Math.max(1, Number(process.env.INVITATION_PRICE_PKR || 1500));
const ORDERS_FILE = path.join(__dirname, 'orders.json');

function readOrders() {
  try { return JSON.parse(fs.readFileSync(ORDERS_FILE, 'utf8')); }
  catch { return {}; }
}
function writeOrders(orders) {
  fs.writeFileSync(ORDERS_FILE, JSON.stringify(orders, null, 2));
}
function client() {
  const secret = process.env.SAFEPAY_SECRET_KEY;
  const publicKey = process.env.SAFEPAY_PUBLIC_KEY;
  if (!secret || secret.startsWith('YOUR_') || !publicKey || publicKey.startsWith('YOUR_')) throw new Error('Safepay sandbox/live API keys are not configured. Add both keys to the .env file.');
  return Safepay(secret, { authType: 'secret', host: HOST });
}
function safeText(value, max = 100) {
  return String(value || '').replace(/[<>]/g, '').trim().slice(0, max);
}

app.get('/api/config', (_req, res) => {
  res.json({ currency: 'PKR', pricePerInvitation: PRICE, environment: ENV });
});

app.post('/api/create-checkout', async (req, res) => {
  try {
    const name = safeText(req.body.name, 100);
    const email = safeText(req.body.email, 160);
    const phone = safeText(req.body.phone, 30);
    const items = Array.isArray(req.body.items) ? req.body.items.slice(0, 10) : [];
    if (!name || !/^\S+@\S+\.\S+$/.test(email) || !items.length) {
      return res.status(400).json({ error: 'Enter a valid name, email and at least one invitation.' });
    }

    // Price is calculated on the server; never trust a browser-supplied total.
    const orderId = `IL-${Date.now()}-${crypto.randomBytes(3).toString('hex').toUpperCase()}`;
    const amount = Math.round(PRICE * items.length * 100); // Safepay amount uses paisa (lowest PKR denomination).
    const sf = client();
    const session = await sf.payments.session.setup({
      merchant_api_key: process.env.SAFEPAY_PUBLIC_KEY,
      intent: 'CYBERSOURCE',
      mode: 'payment',
      entry_mode: 'raw',
      currency: 'PKR',
      amount,
      metadata: { order_id: orderId, customer_name: name, customer_email: email, customer_phone: phone, item_count: String(items.length) },
      include_fees: false
    });
    const tracker = session?.data?.tracker?.token || session?.tracker?.token;
    if (!tracker) throw new Error('Safepay did not return a payment tracker. Check your API keys and account settings.');

    const auth = await sf.auth.passport.create();
    const tbt = auth?.data?.data || auth?.data || auth?.token;
    if (!tbt) throw new Error('Safepay authentication token was not returned.');

    const checkout = sf.checkouts.payment.create({
      tracker,
      tbt,
      environment: ENV,
      source: 'hosted',
      redirect_url: `${BASE_URL}/payment/complete`,
      cancel_url: `${BASE_URL}/payment/cancel`
    });
    const checkoutUrl = typeof checkout === 'string' ? checkout : checkout?.url;
    if (!checkoutUrl || !checkoutUrl.startsWith('https://')) throw new Error('Safepay checkout URL could not be created.');

    const orders = readOrders();
    orders[orderId] = { orderId, tracker, name, email, phone, items, amount, currency: 'PKR', status: 'PENDING', createdAt: new Date().toISOString() };
    writeOrders(orders);
    res.json({ checkoutUrl, orderId });
  } catch (err) {
    console.error('Checkout creation failed:', err.message);
    res.status(502).json({ error: err.message || 'Could not start payment. Please try again.' });
  }
});

app.get('/payment/complete', async (req, res) => {
  const tracker = safeText(req.query.tracker, 160);
  const orders = readOrders();
  const order = Object.values(orders).find(o => o.tracker === tracker);
  if (!order) return res.status(404).send(resultPage('Order not found', 'We could not match this payment to an InviLove order.', false));
  try {
    const sf = client();
    const result = await sf.reporter.payments.fetch(tracker);
    const state = result?.data?.tracker?.state || result?.tracker?.state;
    if (state === 'TRACKER_ENDED') {
      order.status = 'PAID';
      order.paidAt = new Date().toISOString();
      orders[order.orderId] = order;
      writeOrders(orders);
      return res.send(resultPage('Payment successful', `Thank you, ${order.name}. Your InviLove order ${order.orderId} is confirmed.`, true));
    }
    order.status = 'NOT_CONFIRMED';
    orders[order.orderId] = order;
    writeOrders(orders);
    return res.send(resultPage('Payment not confirmed', 'Your payment is not marked as complete yet. Please contact support with order ' + order.orderId + '.', false));
  } catch (err) {
    console.error('Payment verification failed:', err.message);
    return res.status(502).send(resultPage('Verification pending', 'We could not verify the payment just now. Please contact support with order ' + order.orderId + '.', false));
  }
});

app.get('/payment/cancel', (_req, res) => res.send(resultPage('Payment cancelled', 'No payment confirmation was received. You can return to InviLove and try again.', false)));

app.get('/api/orders/:id', (req, res) => {
  const order = readOrders()[safeText(req.params.id, 80)];
  if (!order) return res.status(404).json({ error: 'Order not found' });
  res.json({ orderId: order.orderId, status: order.status, currency: order.currency, amount: order.amount, itemCount: order.items.length, createdAt: order.createdAt, paidAt: order.paidAt || null });
});

function resultPage(title, message, success) {
  const color = success ? '#d6b46b' : '#c98c8c';
  return `<!doctype html><html><head><meta name="viewport" content="width=device-width,initial-scale=1"><title>${title} | InviLove</title><style>body{margin:0;min-height:100vh;display:grid;place-items:center;background:radial-gradient(circle,#4b2b1b,#130b08);color:#f8ead0;font-family:Georgia,serif;text-align:center}.card{max-width:560px;margin:24px;padding:48px 32px;border:1px solid ${color};border-radius:24px;background:#1b100de8;box-shadow:0 0 60px #d5a34a22}h1{color:${color};font-size:clamp(30px,6vw,48px)}p{line-height:1.8}a{display:inline-block;margin-top:20px;padding:14px 28px;border-radius:40px;background:linear-gradient(120deg,#f5dfaa,#bd8b3d);color:#27170b;text-decoration:none}</style></head><body><main class="card"><div>✧ INVILOVE ✧</div><h1>${title}</h1><p>${message}</p><a href="/">Return to InviLove</a></main></body></html>`;
}
app.post("/api/generate-message", async (req, res) => {
  try {
    const { event, names, tone } = req.body;

    const completion = await groq.chat.completions.create({
      model: "llama-3.3-70b-versatile",
      messages: [
        {
          role: "system",
          content: "You are a luxury wedding invitation writer for InviLove. Write elegant, beautiful and personalized invitation messages."
        },
        {
          role: "user",
          content: `Create a beautiful ${tone || "romantic"} invitation message for ${event || "Wedding"}. Names: ${names || "the couple"}.`
        }
      ],
      temperature: 0.8,
      max_tokens: 300
    });

    res.json({
      success: true,
      message: completion.choices[0].message.content
    });

  } catch (error) {
    console.error("Groq error:", error.message);
    res.status(500).json({
      success: false,
      error: "Message generation failed."
    });
  }
});
app.listen(PORT, () => console.log(`InviLove running on port ${PORT} (${ENV})`));
