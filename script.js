const stage = document.getElementById("stage");
const content = document.getElementById("content");

function show(title, body, label = "SarahOS") {
  stage.className = "window";
  stage.innerHTML = `
    <div class="titlebar"><span class="apple">●</span><span>${label}</span><span class="window-dots">— □ ×</span></div>
    <div class="window-content">${body}</div>`;
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function boot() {
  const lines = [
    "Checking relationship files...",
    "Locating world's most amazing girlfriend...",
    "Loading kindness and cuteness modules...",
    "Preparing extremely scientific evaluation..."
  ];
  let i = 0, progress = 0;
  const line = document.getElementById("boot-line");
  const bar = document.getElementById("boot-progress");
  const timer = setInterval(() => {
    progress += 25;
    bar.style.width = progress + "%";
    line.textContent = lines[i++];
    if (progress >= 100) {
      clearInterval(timer);
      setTimeout(verification, 550);
    }
  }, 650);
}
boot();

// PERSONAL CONTENT: add your own photos and messages here.
// Put image files in assets/photos/, then add their paths below.
const photoFiles = [
  "assets/photos/IMG_5135.jpg",
  "assets/photos/IMG_5136.jpg",
  "assets/photos/IMG_5138.jpg",
  "assets/photos/IMG_5140.jpg",
  "assets/photos/IMG_5218.PNG",
  "assets/photos/IMG_5262.jpg",
  "assets/photos/IMG_5263.jpg",
  "assets/photos/IMG_5269.jpg",
  "assets/photos/IMG_5277.jpg",
  "assets/photos/IMG_5305.jpg",
  "assets/photos/IMG_5307.jpg",
  "assets/photos/IMG_5337.jpg",
  "assets/photos/IMG_5342.jpg",
  "assets/photos/IMG_5343.jpg",
  "assets/photos/IMG_5344.jpg",
  "assets/photos/IMG_5345.jpg",
  "assets/photos/IMG_5347.jpg",
  "assets/photos/IMG_5348.jpg",
  "assets/photos/IMG_5350.jpg",
  "assets/photos/IMG_5352.jpg",
  "assets/photos/IMG_5353.jpg",
  "assets/photos/IMG_5354.jpg",
  "assets/photos/IMG_5355.jpg",
  "assets/photos/IMG_5359.jpg",
  "assets/photos/IMG_5360.jpg",
  "assets/photos/IMG_5362.PNG",
  "assets/photos/IMG_5363.jpg",
  "assets/photos/IMG_5364.jpg",
  "assets/photos/IMG_5366.jpg",
  "assets/photos/IMG_5367.jpg",
  "assets/photos/IMG_5373.jpg",
  "assets/photos/IMG_5374.jpg",
  "assets/photos/IMG_5375.jpg",
  "assets/photos/IMG_5376.jpg",
  "assets/photos/IMG_5378.jpg",
  "assets/photos/IMG_5381.jpg",
  "assets/photos/IMG_5382.jpg",
  "assets/photos/IMG_5383.jpg",
  "assets/photos/IMG_5391.jpg",
  "assets/photos/IMG_5393.jpg",
  "assets/photos/IMG_5394.jpg",
  "assets/photos/IMG_5395.jpg",
  "assets/photos/IMG_5398.jpg",
  "assets/photos/IMG_5419.jpg",
  "assets/photos/IMG_5434.jpg",
  "assets/photos/IMG_5435.jpg",
  "assets/photos/IMG_5436.jpg",
  "assets/photos/IMG_5438.jpg",
  "assets/photos/IMG_5440.jpg",
  "assets/photos/IMG_5441.jpg",
  "assets/photos/IMG_5442.jpg",
  "assets/photos/IMG_5443.jpg",
  "assets/photos/IMG_5455.jpg",
  "assets/photos/IMG_5494.jpg",
  "assets/photos/IMG_5495.jpg",
  "assets/photos/IMG_5503.jpg",
  "assets/photos/IMG_5507.jpg",
  "assets/photos/IMG_5508.jpg",
  "assets/photos/IMG_5512.jpg",
  "assets/photos/IMG_5520.jpg",
  "assets/photos/lp_image.jpg",
  "assets/photos/lp_image(1).jpg",
  "assets/photos/lp_image(2).jpg",
  "assets/photos/lp_image(3).jpg",
  "assets/photos/lp_image(4).jpg",
  "assets/photos/lp_image(5).jpg",
  "assets/photos/lp_image(6).jpg"
  // "assets/photos/our-photo-1.jpg",
  // "assets/photos/our-photo-2.png",
];

// Add your own messages here. Each message needs a title and text.
const personalMessages = [
  { title: "Late Night Conversations", text: "I love talking with you at night. Sometimes it's not always the happiest, but its where we really get to know what each other are feeling. Like you always said, communication is key. Sleepy Sarah is also very fun to talk with btw. Anyways, I love playing games with you at night, and just listening to you. Sorry for all the times I fall asleep before I say goodnight. I just realized that I tell you goodmorning, but never goodnight. Next time I'll say it before I fall asleep, or you can fall asleep first and I'll say it and go to sleep :)" },
  { title: "Waking Up", text: "Every day when I wake up, I hope to hear your voice like that time. You're always the first thought on my mind. One day, we'll wake up face to face instead of just on call. I wait for that day to come, and hopefully it can be in a few years. I'll send you more voicenotes to wake up too as well!" },
  { title: "Cat Cafe", text: "I know you love cats, and so do I. When we have our own home, we'll have two tiny kittens of our own, one white and one black. They'll be our children, and you'll finally have a stress reliever whenever you need it." },
  { title: "Library Time", text: "Cdramas and more cdramas. When are we gonna finish the list? You wanna now something? we better watch even more when we no longer have school so we can finally catch up on all the amazing cdrama's we haven't watched. Wanna know something else? You're picking :P Hehehehe" },
  { title: "Cooking", text: "So umm, I lowkey can't make food, but for you I'll learn. I want to be able to give you a nice warm meal to come home too after work, and a nice comfy breakfast when you wake up. That being said, cleaning will also be my job since you hate cleaning." },
  { title: "Cdramas", text: "I love watching you and the cdrama at the same time. They always remind me of us, and how we could acc be a good couple since we watch so much, like our expectations and really high lmao. On our wedding, we can refilm your favourite scene" },
  { title: "Danmei", text: "We haven't talked too much about it, just from reels. But spending time with you at indigo was really fun, and I can't wait to read little mushroom and all of your other recomendations. Global examination was soooo good, and one day we'll be reading them together in bed." },
  { title: "Hugs", text: "Hehehe, thats all I'm going to say. I know you already know how I feel about hugs." },
  { title: "Sarah's Voice", text: "I love talking with you, and listening to your voice notes. I've never properly told you, but I like to listen to them for fun, and I have a few of them saved in my voice memos :P anyways, you should send me some after I fall asleep." },
  { title: "Kiss", text: "Although I'm not quite ready for that much right now, one day I will. And when that day comes it will be my turn. :) this way you don't have to worry either. I love you Sarah." }
];


function verification() {
  show("User verification", `
    <div class="panel center">
      <span class="tag">SECURITY CHECK 01</span>
      <h2>USER VERIFICATION</h2>
      <p>Are you the most amazing girlfriend in the world?</p>
      <p class="small-note">Please answer honestly. The system is very serious.</p>
      <div class="actions" id="verify-actions">
        <button class="primary" id="yes-button">YES, obviously</button>
        <button class="secondary" id="no-button">No</button>
      </div>
      <p class="small-note" id="verify-note">One answer is strongly recommended.</p>
    </div>`);
  let yesScale = 1, noScale = 1, attempts = 0;
  const yes = document.getElementById("yes-button");
  const no = document.getElementById("no-button");
  yes.addEventListener("click", identity);
  no.addEventListener("click", () => {
    attempts++;
    yesScale = Math.min(1 + attempts * .22, 2.6);
    noScale = Math.max(1 - attempts * .18, .25);
    yes.style.transform = `scale(${yesScale})`;
    no.style.transform = `scale(${noScale})`;
    document.getElementById("verify-note").textContent =
      ["Incorrect response. Please reconsider.", "The NO option is experiencing technical difficulties.", "Interesting. The system disagrees.", "We both know that's not true."][Math.min(attempts - 1, 3)];
  });
}

function identity() {
  show("Identity confirmation", `
    <div class="panel center">
      <span class="tag">SECURITY CHECK 02</span>
      <h2>Confirming identity...</h2>
      <p class="mono muted">SUBJECT: GIRLFRIEND</p>
      <p class="mono muted">RELATIONSHIP STATUS: VERIFIED ♥</p>
      <div class="progress"><span id="identity-progress"></span></div>
      <p class="small-note" id="identity-line">Cross-checking extremely important credentials...</p>
    </div>`);
  const bar = document.getElementById("identity-progress");
  const line = document.getElementById("identity-line");
  let n = 0;
  const t = setInterval(() => {
    n += 20; bar.style.width = n + "%";
    if (n === 40) line.textContent = "Checking girlfriend credentials...";
    if (n === 80) line.textContent = "Credentials are suspiciously excellent.";
    if (n >= 100) { clearInterval(t); setTimeout(scan, 500); }
  }, 350);
}

function scan() {
  const traits = ["Cuteness", "Kindness", "Compassion", "Studiousness", "Intelligence"];
  show("Personality diagnostics", `
    <div class="panel center">
      <span class="tag">PERSONALITY SCAN</span>
      <h2>Scanning personality...</h2>
      <p class="muted">Comparing results against normal human limits.</p>
      <div class="scan-list">
        ${traits.map(x => `<div class="scan-item"><div class="scan-head"><span>${x}</span><span class="too-high">TOO HIGH</span></div><div class="meter"><span></span></div></div>`).join("")}
      </div>
      <h2 style="color:#b54e7c">ALL LIMITS EXCEEDED</h2>
      <p class="small-note">Conclusion: ridiculously amazing girlfriend detected.</p>
      <button class="primary" id="continue-scan">Continue</button>
    </div>`);
  document.getElementById("continue-scan").addEventListener("click", warning);
}

function warning() {
  show("Critical warning", `
    <div class="panel center">
      <div class="warning">⚠</div>
      <span class="tag">SYSTEM WARNING 03</span>
      <h2>HIGH RISK DETECTED</h2>
      <div class="warning-text">
        THREAT: BLANKET THEFT<br>
        SEVERITY: CRITICAL<br>
        FREQUENCY: REPEATED INCIDENTS EXPECTED
      </div>
      <p>System has detected a high probability of blankets being stolen during cold weather.</p>
      <p class="small-note">Recommended action: accept that the blanket is now shared property.</p>
      <button class="primary" id="warning-next">I understand</button>
    </div>`);
  document.getElementById("warning-next").addEventListener("click", expired);
}

function expired() {
  show("Licence expired", `
    <div class="panel center">
      <span class="tag">IMPORTANT SYSTEM NOTICE</span>
      <h2>OS REPAIR TOOL ACCESS EXPIRED</h2>
      <p>Your access to the SarahOS repair tool has expired unexpectedly.</p>
      <div class="license">
        <p class="eyebrow">REPAIR ACCESS RENEWAL TERM</p>
        <strong>80 YEARS</strong>
        <p class="small-note">Renew to restore access to Zimo, girlfriend privileges and lifetime happiness.</p>
      </div>
      <p>Renew now to restore all essential SarahOS features.</p>
      <button class="primary" id="pay-now">PAY NOW →</button>
    </div>`);
  document.getElementById("pay-now").addEventListener("click", payment);
}

function payment() {
  show("Affection payment portal", `
    <div class="panel center">
      <span class="tag">SECURE PAYMENT PORTAL • AFFECTION ONLY</span>
      <h2>Relationship Renewal</h2>
      <p>To renew your licence for 80 years, please submit the following payment.</p>
      <div class="payment-grid">
        <div class="field"><label for="hugs">♡ Hugs</label><input id="hugs" type="number" min="0" step="1" value="520"></div>
        <div class="field"><label for="kisses">♡ Kisses</label><input id="kisses" type="number" min="0" step="1" value="1314"></div>
        <div class="field"><label for="hours">☾ Cuddle time (hours)</label><input id="hours" type="number" min="0" step="1" value="8050"></div>
      </div>
      <p class="small-note">Accepted payment methods: hugs, kisses and cuddle time. No credit cards. No cash. Just affection.</p>
      <button class="primary" id="submit-payment">CONFIRM PAYMENT ♥</button>
    </div>`);
  document.getElementById("submit-payment").addEventListener("click", () => {
    const values = ["hugs", "kisses", "hours"].map(id => Number(document.getElementById(id).value));
    if (values.some(v => !Number.isFinite(v) || v < 0 || !Number.isInteger(v))) {
      alert("Please enter valid whole-number amounts for all three payment types.");
      return;
    }
    receipt(values);
  });
}

function receipt(values) {
  show("Payment successful", `
    <div class="panel center">
      <div class="boot-mark" style="width:64px;height:64px;font-size:34px">✓</div>
      <span class="tag">TRANSACTION COMPLETE</span>
      <h2>PAYMENT SUCCESSFUL</h2>
      <div class="receipt">
        <div class="ok">STATUS: ACCEPTED ✓</div>
        HUGS: ${values[0].toLocaleString()}<br>
        KISSES: ${values[1].toLocaleString()}<br>
        CUDDLE HOURS: ${values[2].toLocaleString()}<br>
        ------------------------------<br>
        REPAIR ACCESS: 80 YEARS<br>
        INCLUDED: ZIMO + GIRLFRIEND PRIVILEGES + LIFETIME HAPPINESS<br>
        REFUNDS: NOT AVAILABLE<br>
        CANCELLATIONS: NOT AVAILABLE<br>
        CUSTOMER STATUS: VERY LOVED
      </div>
      <p><strong>No refunds. No cancellations. No exceptions.</strong></p>
      <p class="small-note">Thank you for renewing your relationship licence. We look forward to the next 80 years.</p>
      <button class="primary" id="enter-desktop">ENTER DESKTOP →</button>
    </div>`);
  document.getElementById("enter-desktop").addEventListener("click", desktop);
}

function desktop() {
  show("SarahOS Desktop", `
    <div class="desktop">
      <div class="desktop-top"><span>♥ SarahOS</span><span>80 YEARS RENEWED</span></div>
      <div class="desktop-icons">
        <button class="desktop-icon" data-open="photos"><span>📷</span>Our Photos</button>
        <button class="desktop-icon" data-open="messages"><span>💬</span>Messages</button>
        <button class="desktop-icon" data-open="letter"><span>💌</span>A Letter</button>
      </div>
    </div>
    <p class="small-note">Desktop unlocked. Select an icon to explore.</p>`);
  document.querySelectorAll("[data-open]").forEach(btn => {
    btn.addEventListener("click", () => openDesktopItem(btn.dataset.open));
  });
}

function openDesktopItem(item) {
  const pages = {
    photos: `
      <span class="tag">PERSONAL FILES</span><h2>Our Photos</h2>
      <div class="photo-placeholder">
        ${photoFiles.length ? `<div class="photo-grid">${photoFiles.map((src, i) => `<img class="photo-slot photo-image" src="${src}" alt="Our photo ${i + 1}" loading="lazy">`).join("")}</div>` : `<strong>Photo gallery coming soon ♥</strong><p class="small-note">Add photos to assets/photos/ and list their filenames in photoFiles near the top of script.js.</p><div class="photo-grid"><div class="photo-slot">Photo 01</div><div class="photo-slot">Photo 02</div><div class="photo-slot">Photo 03</div><div class="photo-slot">Photo 04</div></div>`}
      </div>`,
    memories: `
      <span class="tag">MEMORY ARCHIVE</span><h2>Our Memories</h2>
      <div class="photo-placeholder"><p>Some moments deserve their own little place in the universe.</p><p class="small-note">Add memory notes in the personalMessages list in script.js, or use the Messages icon.</p></div>`,
    messages: `
      <span class="tag">PRIVATE INBOX</span><h2>Messages for Sarah</h2>
      <div class="photo-placeholder">${personalMessages.length ? personalMessages.map((m, i) => `<article class="message-card"><strong>${m.title}</strong><p>${m.text}</p></article>`).join("") : `<p>No messages loaded yet ♥</p><p class="small-note">Add messages to the personalMessages list near the top of script.js. Each one has a title and text.</p>`}</div>`,
    letter: `
      <span class="tag">CONFIDENTIAL MESSAGE</span><h2>A little letter</h2>
      <div class="photo-placeholder"><p>To my favourite person,</p><p>Thank you for being part of my life. Ilysm. I will never leave you, and I hope that we make it through everything. I believe in us, and that we will never stop loving each other. I'll see you tomorrow, the day after, and the day after that, for 80 years, and the years after that. Until one of us is no longer in the world, and then we can be together for the rest of eternity when the other passes. Sarah, I will love you forever. </p><p>— Your favourite person</p></div>`
  };
  show("SarahOS • " + item, `<div class="panel center">${pages[item]}<button class="secondary back" id="back-desktop">← Back to desktop</button></div>`);
  document.getElementById("back-desktop").addEventListener("click", desktop);
}
