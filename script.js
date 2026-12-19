const eventData=[
 {name:"Dholki",symbol:"♫",label:"PAKISTANI WEDDING",desc:"A lively evening of dhol beats, music, laughter and family traditions.",theme:"Dholki Green",className:"dholki",flower:"✿",decor:"Genda phool strings",palette:"Emerald green · Marigold yellow",details:["Genda phool garlands","Dhol & musical motifs","Green and gold invitation","Family dholki gathering"]},
 {name:"Mayun",symbol:"☼",label:"PAKISTANI WEDDING",desc:"A sunlit celebration of ubtan, blessings, yellow hues and joyful rituals.",theme:"Mayun Yellow",className:"mayun",flower:"❀",decor:"White flowers & ubtan",palette:"Marigold yellow · White",details:["Yellow and ivory palette","White flowers & ubtan bowls","Traditional sweets","Mayun ceremony details"]},
 {name:"Mehndi",symbol:"❧",label:"PAKISTANI WEDDING",desc:"A colourful night of henna, roses, tulips, sweets and celebration.",theme:"Mehndi Garden",className:"mehndi",flower:"❀",decor:"Roses & tulips",palette:"Mehndi green · Rose pink",details:["Mehndi green accents","Rose and tulip flowers","Henna-inspired patterns","Sweets and dhol motifs"]},
 {name:"Shadi",symbol:"♕",label:"PAKISTANI WEDDING",desc:"A grand wedding celebration wrapped in golden details and roses.",theme:"Golden Shadi",className:"shadi",flower:"✿",decor:"Golden stage & roses",palette:"Champagne gold · Rose",details:["Golden royal frames","Rose floral arrangements","Grand stage styling","Bride and groom details"]},
 {name:"Walima",symbol:"✧",label:"PAKISTANI WEDDING",desc:"An elegant reception with graceful purple tones and white florals.",theme:"Purple Walima",className:"walima",flower:"❀",decor:"White floral walima stage",palette:"Royal purple · White",details:["Purple and ivory palette","White flower arrangements","Elegant reception styling","Venue and guest details"]},
 {name:"Wedding",symbol:"♡",label:"LOVE & COMMITMENT",desc:"A timeless invitation for a beautiful beginning together.",theme:"Royal Romance",className:"royal",flower:"❦",decor:"Royal arches & drapes",palette:"Ivory · Antique gold",details:["Couple names optional","Ceremony and reception","Family hosts","Dress code and RSVP"]},
 {name:"Birthday",symbol:"✦",label:"MILESTONE MOMENTS",desc:"A memorable celebration designed around the guest of honour.",theme:"Blush Celebration",className:"birthday",flower:"✧",decor:"Candlelight & lanterns",palette:"Blush · Champagne",details:["Celebrant name","Age or milestone","Party details","Theme and dress code"]},
 {name:"Engagement",symbol:"◇",label:"LOVE & COMMITMENT",desc:"Celebrate the promise of a beautiful future.",theme:"Golden Promise",className:"royal",flower:"♡",decor:"Fresh floral arrangement",palette:"Champagne · Ivory",details:["Names optional","Engagement ceremony","Family hosts","Venue and timing"]},
 {name:"Anniversary",symbol:"∞",label:"MILESTONE MOMENTS",desc:"Celebrate a love story and every chapter within it.",theme:"Everlasting Rose",className:"birthday",flower:"❦",decor:"Roses & tulips",palette:"Rose · Warm gold",details:["Names optional","Years celebrated","Dinner or gathering","Personal message"]},
 {name:"Baby Shower",symbol:"☾",label:"LIFE'S LITTLE MIRACLES",desc:"Welcome a little wonder with a sweet and thoughtful invitation.",theme:"Little Blossom",className:"mayun",flower:"✿",decor:"White flowers & ubtan",palette:"Ivory · Soft yellow",details:["Parents' names","Shower date","Venue and gift note","Soft floral styling"]},
 {name:"Graduation",symbol:"✧",label:"NEW BEGINNINGS",desc:"Celebrate hard work, achievement and the next chapter.",theme:"The Achievement Edit",className:"royal",flower:"✦",decor:"Royal arches & drapes",palette:"Midnight · Gold",details:["Graduate name","Degree or milestone","Ceremony details","Reception venue"]},
 {name:"Corporate Gala",symbol:"▣",label:"GATHER & CONNECT",desc:"A refined invitation for launches, galas and business celebrations.",theme:"Midnight Prestige",className:"walima",flower:"✧",decor:"Candlelight & lanterns",palette:"Onyx · Champagne",details:["Company or host","Event purpose","Venue and schedule","Attire and RSVP"]}
];
const themeData=[
 {name:"Dholki Green",event:"Dholki",cls:"dholki",flower:"✿",desc:"Emerald · Marigold · Genda phool",symbol:"✿"},
 {name:"Mayun Yellow",event:"Mayun",cls:"mayun",flower:"❀",desc:"Sunshine yellow · White flowers · Ubtan",symbol:"❀"},
 {name:"Mehndi Garden",event:"Mehndi",cls:"mehndi",flower:"❧",desc:"Mehndi green · Roses · Tulips",symbol:"❧"},
 {name:"Golden Shadi",event:"Shadi",cls:"shadi",flower:"✿",desc:"Champagne gold · Roses · Royal decor",symbol:"♕"},
 {name:"Purple Walima",event:"Walima",cls:"walima",flower:"❀",desc:"Royal purple · White flowers",symbol:"✧"},
 {name:"Royal Romance",event:"Wedding",cls:"royal",flower:"❦",desc:"Ivory · Antique gold · Ornate borders",symbol:"♕"},
 {name:"Blush Celebration",event:"Birthday",cls:"birthday",flower:"✧",desc:"Blush pink · Champagne · Candlelight",symbol:"✧"}
];
const eventGrid=document.getElementById("eventGrid"),themeGrid=document.getElementById("themeGrid");
eventData.forEach((ev,i)=>{let c=document.createElement("article");c.className="event-card";c.style.setProperty("--accent",accent(ev.className));c.style.setProperty("--glow",glow(ev.className));c.innerHTML=`<div class="event-card-content"><div class="card-label">${ev.label}</div><div class="event-symbol">${ev.symbol}</div><h3>${ev.name}</h3><p>${ev.desc}</p><span class="arrow">↗</span></div>`;c.addEventListener("click",()=>showEvent(i));eventGrid.appendChild(c)});
themeData.forEach((t,i)=>{let c=document.createElement("article");c.className="theme-card";c.innerHTML=`<div class="theme-art" style="${themeStyle(t.cls)}"><span class="floral">${t.flower}</span><small>THE ${t.event.toUpperCase()} EDIT</small><strong>${t.name}</strong></div><div class="theme-meta"><b>${t.name}</b><span>${t.desc}</span></div>`;c.addEventListener("click",()=>selectTheme(i));themeGrid.appendChild(c)});
function accent(c){return ({dholki:"#e8c65f",mayun:"#e7ce75",mehndi:"#b5c68b",shadi:"#e2c17d",walima:"#d5bce8",birthday:"#e6b3c3",royal:"#e4c98e"})[c]||"#d8bd80"}
function glow(c){return ({dholki:"#2d7b4b99",mayun:"#d4ad3699",mehndi:"#547d4299",shadi:"#a47a3b99",walima:"#72528b99",birthday:"#9b526c99",royal:"#98713c99"})[c]||"#98713c99"}
function themeStyle(c){let bg={dholki:"linear-gradient(145deg,#174a2c,#0b2619)",mayun:"linear-gradient(145deg,#f2d77b,#a77b29)",mehndi:"linear-gradient(145deg,#315b39,#b3a56e)",shadi:"linear-gradient(145deg,#d7b76f,#6f4b20)",walima:"linear-gradient(145deg,#6b4b88,#2d1c43)",birthday:"linear-gradient(145deg,#d99bae,#67394d)",royal:"linear-gradient(145deg,#cbb47d,#4c3a1c)"};return `--theme-bg:${bg[c]};--theme-glow:${glow(c)};--theme-flower:${accent(c)}`}
const occasion=document.getElementById("occasion"),themeSelect=document.getElementById("themeSelect");
eventData.forEach(ev=>{let o=document.createElement("option");o.value=ev.name;o.textContent=ev.name;occasion.appendChild(o)});
themeData.forEach(t=>{let o=document.createElement("option");o.value=t.name;o.textContent=t.name;themeSelect.appendChild(o)});
let currentEvent=eventData[0],currentTheme=themeData[0],cart=[];
let invitationPrice=1500;
fetch("/api/config").then(r=>r.ok?r.json():null).then(c=>{if(c&&c.pricePerInvitation){invitationPrice=c.pricePerInvitation;document.getElementById("unitPrice").textContent="PKR "+invitationPrice.toLocaleString("en-PK");renderCart()}}).catch(()=>{});
function showEvent(i){
 currentEvent=eventData[i]; occasion.value=currentEvent.name;
 const t=themeData.find(x=>x.event===currentEvent.name)||themeData[5];selectTheme(themeData.indexOf(t));
 const page=document.getElementById("occasionPage");page.className="occasion-page active page-"+currentEvent.className;
 document.getElementById("pageLabel").textContent=currentEvent.label;
 document.getElementById("pageFlower").textContent=currentEvent.flower;
 document.getElementById("pageTitle").textContent=currentEvent.name;
 document.getElementById("pageDescription").textContent=currentEvent.desc;
 document.getElementById("pagePalette").textContent=currentEvent.theme+"  ·  "+currentEvent.palette;
 document.getElementById("pageDetails").innerHTML=currentEvent.details.map((x,j)=>`<div class="page-detail"><span>0${j+1}</span><b>${x}</b></div>`).join("");
 document.querySelectorAll("main > section:not(#occasionPage)").forEach(el=>el.classList.add("page-hidden"));
 document.getElementById("occasionPage").scrollIntoView({behavior:"smooth",block:"start"});
}
function selectTheme(i){if(i<0)i=0;currentTheme=themeData[i];themeSelect.value=currentTheme.name;document.querySelectorAll(".theme-card").forEach((c,j)=>c.classList.toggle("selected",j===i));document.getElementById("invitePreview").className="invite-preview theme-"+currentTheme.cls;document.getElementById("previewFlower").textContent=currentTheme.flower;document.getElementById("previewDecoration").textContent="✧ "+(currentEvent.decor||"FRESH FLORALS").toUpperCase()+" ✧";updatePreview()}
document.getElementById("useEvent").addEventListener("click",()=>{document.getElementById("eventModal").classList.remove("show");document.getElementById("create").scrollIntoView({behavior:"smooth"});updatePreview()});
document.getElementById("backEvents").addEventListener("click",()=>{document.getElementById("occasionPage").classList.remove("active");document.querySelectorAll("main > section:not(#occasionPage)").forEach(el=>el.classList.remove("page-hidden"));document.getElementById("events").scrollIntoView({behavior:"smooth"})});
document.getElementById("pageCreate").addEventListener("click",()=>{document.getElementById("create").scrollIntoView({behavior:"smooth"});updatePreview()});
document.getElementById("pageThemes").addEventListener("click",()=>{document.getElementById("themes").scrollIntoView({behavior:"smooth"})});
document.getElementById("closeEvent").addEventListener("click",()=>document.getElementById("eventModal").classList.remove("show"));
document.getElementById("eventModal").addEventListener("click",e=>{if(e.target.id==="eventModal")e.currentTarget.classList.remove("show")});
occasion.addEventListener("change",()=>{currentEvent=eventData.find(e=>e.name===occasion.value)||eventData[0];const t=themeData.find(x=>x.event===currentEvent.name)||themeData[5];selectTheme(themeData.indexOf(t));updatePreview()});
themeSelect.addEventListener("change",()=>{let i=themeData.findIndex(t=>t.name===themeSelect.value);selectTheme(i)});
document.getElementById("decoration").addEventListener("change",updatePreview);
["personOne","personTwo","heading","date","time","venue","host","message"].forEach(id=>document.getElementById(id).addEventListener("input",updatePreview));
function safe(s){return s.replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
function updatePreview(){currentEvent=eventData.find(e=>e.name===occasion.value)||currentEvent;let one=document.getElementById("personOne").value.trim(),two=document.getElementById("personTwo").value.trim();document.getElementById("previewOccasion").textContent="YOU ARE INVITED TO CELEBRATE "+currentEvent.name.toUpperCase();document.getElementById("previewHeading").innerHTML=safe(document.getElementById("heading").value||currentEvent.name+" Celebration");document.getElementById("previewNames").textContent=one?(two?one+" & "+two:one):two;let msg=document.getElementById("message").value;document.getElementById("previewMessage").textContent=msg||"Join us for a beautiful celebration filled with joy, warmth and cherished memories.";let date=document.getElementById("date").value,time=document.getElementById("time").value;document.getElementById("previewDate").textContent=(date?new Date(date+"T12:00:00").toLocaleDateString(undefined,{weekday:"long",day:"numeric",month:"long",year:"numeric"}).toUpperCase():"DATE TO BE ANNOUNCED")+(time?" · "+time:"");document.getElementById("previewVenue").textContent=document.getElementById("venue").value||"VENUE DETAILS";document.getElementById("previewHost").textContent=document.getElementById("host").value?"HOSTED BY "+document.getElementById("host").value.toUpperCase():"";document.getElementById("previewDecoration").textContent="✧ "+document.getElementById("decoration").value.toUpperCase()+" ✧";document.getElementById("invitePreview").className="invite-preview theme-"+currentTheme.cls}
document.getElementById("createForm").addEventListener("submit",e=>{e.preventDefault();updatePreview();document.getElementById("invitePreview").scrollIntoView({behavior:"smooth",block:"center"});toast("Your invitation preview is ready ✦")});
function snapshot(){return {event:occasion.value,theme:themeSelect.value,one:document.getElementById("personOne").value,two:document.getElementById("personTwo").value,heading:document.getElementById("heading").value,date:document.getElementById("date").value,venue:document.getElementById("venue").value,decoration:document.getElementById("decoration").value}}
function renderCart(){document.getElementById("cartCount").textContent=cart.length;document.getElementById("cartTotal").textContent=(cart.length*invitationPrice).toLocaleString("en-PK");let box=document.getElementById("cartItems");if(!cart.length){box.innerHTML='<p class="empty-cart">Your invitation cart is empty.<br>Choose an occasion and add your card.</p>';return}box.innerHTML=cart.map((x,i)=>`<div class="cart-item"><div><b>${safe(x.event)} Invitation</b><small>${safe(x.theme)} · ${safe(x.decoration)} · PKR ${invitationPrice.toLocaleString("en-PK")}</small></div><button class="remove-item" data-remove="${i}">Remove ×</button></div>`).join("");box.querySelectorAll("[data-remove]").forEach(b=>b.addEventListener("click",()=>{cart.splice(Number(b.dataset.remove),1);renderCart()}))}
document.getElementById("addCart").addEventListener("click",()=>{cart.push(snapshot());renderCart();toast("Invitation added to your cart ✦")});
document.getElementById("createCard").addEventListener("click",()=>{updatePreview();toast("Invitation card preview created ✦")});
document.getElementById("cartOpen").addEventListener("click",()=>document.getElementById("cartDrawer").classList.add("show"));
document.getElementById("closeCart").addEventListener("click",()=>document.getElementById("cartDrawer").classList.remove("show"));
document.getElementById("continueCreate").addEventListener("click",()=>{document.getElementById("cartDrawer").classList.remove("show");document.getElementById("create").scrollIntoView({behavior:"smooth"})});
function toast(msg){let t=document.getElementById("toast");t.textContent=msg;t.classList.add("show");setTimeout(()=>t.classList.remove("show"),2200)}
let musicOn=true,audioCtx=null,musicTimer=null,musicStep=0;
function playNote(freq,duration=.9,volume=.035){if(!audioCtx)return;const osc=audioCtx.createOscillator(),gain=audioCtx.createGain();osc.type="sine";osc.frequency.value=freq;gain.gain.setValueAtTime(.0001,audioCtx.currentTime);gain.gain.exponentialRampToValueAtTime(volume,audioCtx.currentTime+.12);gain.gain.exponentialRampToValueAtTime(.0001,audioCtx.currentTime+duration);osc.connect(gain);gain.connect(audioCtx.destination);osc.start();osc.stop(audioCtx.currentTime+duration+.05)}
function startMusic(){if(!musicOn)return;const AC=window.AudioContext||window.webkitAudioContext;if(!AC)return;if(!audioCtx)audioCtx=new AC();audioCtx.resume();if(musicTimer)return;const notes=[523.25,659.25,783.99,659.25,587.33,698.46,880,698.46,523.25,659.25,783.99,1046.5];musicTimer=setInterval(()=>{if(musicOn){playNote(notes[musicStep%notes.length],1.25,.018);if(musicStep%4===0)playNote(notes[musicStep%notes.length]/2,1.8,.012);musicStep++}},620)}
function stopMusic(){musicOn=false;if(musicTimer){clearInterval(musicTimer);musicTimer=null}if(audioCtx)audioCtx.suspend();document.querySelector("#soundToggle span").textContent="Sound off"}
function makePetals(){const layer=document.getElementById("petalLayer");for(let i=0;i<34;i++){const petal=document.createElement("i");petal.className="petal";petal.style.left=Math.random()*100+"%";petal.style.animationDuration=(5+Math.random()*6)+"s";petal.style.animationDelay=(Math.random()*2)+"s";petal.style.setProperty("--drift",(Math.random()*220-110)+"px");layer.appendChild(petal);setTimeout(()=>petal.remove(),12500)}}
document.getElementById("openEnvelope").addEventListener("click",()=>{let intro=document.getElementById("introScreen");intro.classList.add("opening");startMusic();makePetals();setTimeout(()=>{intro.classList.add("hide");document.body.classList.remove("locked");document.getElementById("site").classList.add("entered")},1950)});
document.getElementById("soundToggle").addEventListener("click",()=>{if(musicOn){stopMusic()}else{musicOn=true;startMusic();document.querySelector("#soundToggle span").textContent="Sound on"}});
document.getElementById("checkoutOpen").addEventListener("click",()=>{document.getElementById("cartDrawer").classList.remove("show");if(!cart.length){toast("Add an invitation before checkout ✦");return}document.getElementById("checkoutTotal").textContent="PKR "+(cart.length*invitationPrice).toLocaleString("en-PK");document.getElementById("checkoutModal").classList.add("show")});
document.getElementById("checkoutClose").addEventListener("click",()=>document.getElementById("checkoutModal").classList.remove("show"));
document.getElementById("checkoutModal").addEventListener("click",e=>{if(e.target.id==="checkoutModal")e.currentTarget.classList.remove("show")});
document.getElementById("placeOrder").addEventListener("click",async()=>{const name=document.getElementById("buyerName").value.trim(),email=document.getElementById("buyerEmail").value.trim(),phone=document.getElementById("buyerPhone").value.trim();if(!name||!email||!email.includes("@")){toast("Please enter your name and a valid email ✦");return}const btn=document.getElementById("placeOrder");btn.disabled=true;btn.textContent="Connecting securely…";try{const response=await fetch("/api/create-checkout",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({name,email,phone,items:cart})});const data=await response.json();if(!response.ok)throw new Error(data.error||"Could not start payment");window.location.href=data.checkoutUrl}catch(error){toast(error.message||"Payment could not start. Please try again.");btn.disabled=false;btn.textContent="Pay securely with Safepay ↗"}});
selectTheme(0);updatePreview();renderCart();
async function generateInvitationMessage() {
  const response = await fetch("/api/generate-message", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      event: "Wedding",
      names: "Bride & Groom",
      tone: "romantic and royal"
    })
  });

  const data = await response.json();

  if (data.success) {
    document.querySelector("#message").value = data.message;
  } else {
    alert("AI message generation failed");
  }
}