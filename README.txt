INVILOVE — ROYAL LUXURY INVITATION STORE

WHAT'S INCLUDED
- Luxury wedding entrance, animated doors, rose petals and browser-generated welcome music.
- Occasion pages, themes, invitation builder and live invitation preview.
- Cart with PKR pricing.
- Real Safepay hosted checkout integration (server-side; no card details touch this website).
- Server-side price calculation and payment-status verification with Safepay.

IMPORTANT PAYMENT STATUS
The code is integrated with Safepay's hosted checkout API. It starts in SANDBOX mode, which is for test transactions and does not collect real money. To accept actual payments, you must create a Safepay production account, complete KYC/onboarding, request the required payment methods, and add the LIVE public and secret API keys. Production credentials are issued by Safepay; this project cannot generate them.

LOCAL SETUP (WINDOWS / VS CODE)
1. Install Node.js 18 or newer: https://nodejs.org/
2. Extract this ZIP and open the extracted folder in VS Code.
3. Open Terminal > New Terminal.
4. Run: npm install
5. Copy .env.example to a new file named .env.
6. Create a Safepay sandbox account: https://getsafepay.pk/signup
7. Copy the sandbox public API key and secret key from your Safepay dashboard into .env.
8. Keep SAFEPAY_ENV=sandbox and set BASE_URL=http://localhost:3000
9. Run: npm start
10. Open http://localhost:3000
11. Add an invitation to cart and test the hosted Safepay checkout using Safepay's sandbox test credentials/cards.

LIVE PAYMENT SWITCH
After Safepay approves your production merchant account:
- Set SAFEPAY_ENV=production
- Replace both keys with production credentials
- Set BASE_URL to your deployed HTTPS website URL
- Deploy/restart the backend.
Never put the Safepay secret key in index.html, script.js, GitHub, or any public repository.

DEPLOYMENT
This is now a Node.js app (not a static-only site), because payment secrets must stay on a server.
Recommended: deploy this whole folder as a Node Web Service on Render.
1. Push this folder to a private GitHub repository.
2. In Render, create New > Web Service and connect the repository.
3. Build command: npm install
4. Start command: npm start
5. Add environment variables from .env.example in Render's Environment tab.
6. Set BASE_URL to the HTTPS URL Render gives your app.
7. Deploy and test in sandbox first.

PRICE
Default price is PKR 1,500 per invitation. Change INVITATION_PRICE_PKR in .env / hosting environment if your project needs another price. The server calculates totals itself; browser totals are display-only.

PAYMENT CONFIRMATION
After the hosted payment page redirects back, the backend asks Safepay for the tracker status. An order is marked PAID only when Safepay reports TRACKER_ENDED. Orders are written to orders.json on the server. For a production business, use a persistent database/storage and configure Safepay webhooks as part of launch hardening.

DOCUMENTATION
Safepay Express Checkout: https://getsafepay.com/docs/payments/get-started/express-checkout?platform=web
Safepay Signup: https://getsafepay.pk/signup
Render: https://render.com/

This project includes the actual payment integration code, but cannot go live for real money until Safepay has approved the merchant and issued live credentials.
