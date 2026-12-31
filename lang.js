// CRPM All-in-One Update: Full-App Hindi (Option A), Hide Sections, Daily Reformed Devotion & Unlimited Bible Quiz
(function () {
  // 1. Load Noto Sans Devanagari font for crisp Hindi rendering
  if (!document.querySelector('link[href*="Noto+Sans+Devanagari"]')) {
    const font = document.createElement("link");
    font.rel = "stylesheet";
    font.href = "https://fonts.googleapis.com/css2?family=Noto+Sans+Devanagari:wght@400;500;600;700&display=swap";
    document.head.appendChild(font);
  }

  // 2. Styles (Hindi typography, hide Google Translate banner, modal/card styling)
  if (!document.getElementById("crpm-custom-style")) {
    const style = document.createElement("style");
    style.id = "crpm-custom-style";
    style.textContent = `
      html[lang="hi"] body { font-family: 'Noto Sans Devanagari', 'Inter', system-ui, sans-serif; }
      .goog-te-banner-frame, .skiptranslate > iframe, #goog-gt-tt { display: none !important; }
      body { top: 0px !important; }
      #google_translate_element { display: none !important; }
      .crpm-panel {
        max-width: 960px; margin: 1.5rem auto; padding: 1.25rem;
        border-radius: 1rem; border: 1px solid rgba(180, 140, 70, 0.35);
        background: rgba(255, 255, 255, 0.92); color: #141d2b;
        box-shadow: 0 8px 24px rgba(0, 0, 0, 0.06);
      }
      .dark .crpm-panel {
        background: rgba(22, 32, 48, 0.95); color: #f3efe6;
        border-color: rgba(212, 175, 55, 0.35);
      }
      .crpm-btn {
        padding: 0.45rem 0.9rem; border-radius: 9999px; font-size: 0.85rem;
        font-weight: 600; cursor: pointer; transition: 0.15s ease;
        border: 1px solid rgba(180, 140, 70, 0.45); background: #fff; color: #141d2b;
      }
      .dark .crpm-btn { background: #1c283b; color: #f3efe6; }
      .crpm-btn:hover { background: #b48c46; color: #fff; }
      .crpm-btn-primary { background: #141d2b; color: #fff; border-color: #141d2b; }
      .dark .crpm-btn-primary { background: #d4af37; color: #141d2b; border-color: #d4af37; }
      .crpm-opt {
        display: block; width: 100%; text-align: left; padding: 0.6rem 0.85rem;
        margin-top: 0.45rem; border-radius: 0.6rem; border: 1px solid rgba(120,120,120,0.3);
        cursor: pointer; background: transparent; color: inherit;
      }
      .crpm-opt:hover { border-color: #b48c46; background: rgba(180,140,70,0.08); }
      .crpm-opt.correct { background: rgba(34,197,94,0.18); border-color: #16a34a; font-weight: 600; }
      .crpm-opt.wrong { background: rgba(239,68,68,0.18); border-color: #dc2626; }
    `;
    document.head.appendChild(style);
  }

  // 3. Language helpers & Google Translate integration (Option A)
  function getLang() {
    try {
      return localStorage.getItem("crpm_lang") || "en";
    } catch (e) {
      return "en";
    }
  }

  function setGoogleTranslateCookie(lang) {
    const val = lang === "hi" ? "/en/hi" : "/en/en";
    document.cookie = "googtrans=" + val + ";path=/";
    document.cookie = "googtrans=" + val + ";path=/;domain=" + location.hostname;
  }

  function loadGoogleTranslate() {
    if (document.getElementById("google_translate_element")) return;
    const div = document.createElement("div");
    div.id = "google_translate_element";
    document.body.appendChild(div);

    window.googleTranslateElementInit = function () {
      new google.translate.TranslateElement(
        { pageLanguage: "en", includedLanguages: "en,hi", autoDisplay: false },
        "google_translate_element"
      );
      if (getLang() === "hi") triggerGoogleTranslate("hi");
    };

    const s = document.createElement("script");
    s.src = "https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit";
    s.async = true;
    document.head.appendChild(s);
  }

  function triggerGoogleTranslate(lang) {
    setGoogleTranslateCookie(lang);
    const select = document.querySelector(".goog-te-combo");
    if (select) {
      select.value = lang;
      select.dispatchEvent(new Event("change"));
    }
  }

  // 4. Hide Members, Teacher, and Ministry everywhere
  const HIDE_WORDS = [
    "members", "member", "teacher", "teachers", "ministry", "ministries",
    "सदस्य", "शिक्षक", "सेवकाई", "सेवकाइयाँ"
  ];

  function hideRemovedSections() {
    document.querySelectorAll("button, a, [data-subtab], [data-tab]").forEach((el) => {
      if (el.closest("#crpm-daily-hub") || el.closest("#crpm-editorial-devotion")) return;
      const txt = (el.textContent || "").trim().toLowerCase();
      const sub = (el.dataset.subtab || el.dataset.tab || "").toLowerCase();
      if (
        HIDE_WORDS.includes(txt) ||
        HIDE_WORDS.some((w) => sub.includes(w))
      ) {
        el.style.display = "none";
      }
    });
  }

  // 5. Rotating Daily Reformed Book Devotions (+ Matching Quiz)
  const DAILY_DEVOTIONS = [
    {
      book: "Institutes of the Christian Religion — John Calvin",
      bookHi: "ईसाई धर्म के सिद्धांत — जॉन कैल्विन",
      title: "Knowing God and Knowing Ourselves",
      titleHi: "परमेश्वर को जानना और स्वयं को जानना",
      verse: "Psalm 139:23-24 — Search me, O God, and know my heart.",
      verseHi: "भजन संहिता 139:23-24 — हे परमेश्वर, मुझे जाँच और मेरा हृदय जान ले।",
      body: "True wisdom consists in two parts: the knowledge of God and of ourselves. We never truly understand our weakness and need for grace until we first lift our eyes to the holiness and majesty of God.",
      bodyHi: "सच्चा ज्ञान दो भागों में है: परमेश्वर का ज्ञान और स्वयं का ज्ञान। जब तक हम अपनी दृष्टि परमेश्वर की पवित्रता और महिमा की ओर नहीं उठाते, तब तक हम अपनी निर्बलता और अनुग्रह की आवश्यकता को नहीं समझ पाते।",
      quiz: {
        q: "According to Calvin, what are the two parts of true wisdom?",
        qHi: "कैल्विन के अनुसार, सच्चे ज्ञान के दो भाग कौन से हैं?",
        options: ["Knowledge of God and knowledge of ourselves", "Wealth and worldly honor", "Rituals and traditions", "Strength and independence"],
        optionsHi: ["परमेश्वर का ज्ञान और स्वयं का ज्ञान", "धन और सांसारिक सम्मान", "रीति-रिवाज और परंपराएँ", "शक्ति और स्वतंत्रता"],
        answer: 0
      }
    },
    {
      book: "Knowing God — J.I. Packer",
      bookHi: "परमेश्वर को जानना — जे.आई. पैकर",
      title: "Known by God",
      titleHi: "परमेश्वर द्वारा जाना जाना",
      verse: "Galatians 4:9 — But now that you know God, or rather are known by God.",
      verseHi: "गलातियों 4:9 — परन्तु अब जब कि तुम परमेश्वर को जान गए हो, वरन् परमेश्वर ने तुम्हें जाना है।",
      body: "What matters supremely is not merely that I know God, but the larger fact which underlies it—that He knows me, loves me, and holds me in Christ forever.",
      bodyHi: "सबसे महत्वपूर्ण बात केवल यह नहीं है कि मैं परमेश्वर को जानता हूँ, बल्कि इससे भी बड़ी सच्चाई यह है कि वह मुझे जानता है, मुझसे प्रेम करता है, और मुझे मसीह में सदा के लिए थामे हुए है।",
      quiz: {
        q: "Which New Testament verse emphasizes being 'known by God'?",
        qHi: "नए नियम का कौन सा वचन 'परमेश्वर द्वारा जाने जाने' पर ज़ोर देता है?",
        options: ["Galatians 4:9", "Genesis 1:1", "Psalm 23:1", "Proverbs 3:5"],
        optionsHi: ["गलातियों 4:9", "उत्पत्ति 1:1", "भजन संहिता 23:1", "नीतिवचन 3:5"],
        answer: 0
      }
    },
    {
      book: "The Pilgrim's Progress — John Bunyan",
      bookHi: "तीर्थयात्री की यात्रा — जॉन बनियन",
      title: "At the Foot of the Cross",
      titleHi: "क्रूस की तले",
      verse: "Matthew 11:28 — Come to me, all who labor and are heavy laden, and I will give you rest.",
      verseHi: "मत्ती 11:28 — हे सब परिश्रम करनेवालों और बोझ से दबे लोगों, मेरे पास आओ; मैं तुम्हें विश्राम दूँगा।",
      body: "Christian carried a heavy burden until he looked up at the cross. At that moment the burden fell from his shoulders and rolled into the empty tomb—never to be seen again.",
      bodyHi: "क्रिश्चियन तब तक भारी बोझ उठाए रहा जब तक उसने क्रूस की ओर नहीं देखा। उसी क्षण वह बोझ उसके कंधों से गिरकर खाली कब्र में लुढ़क गया।",
      quiz: {
        q: "In Pilgrim's Progress, what happens to Christian's burden at the cross?",
        qHi: "पिलग्रिम्स प्रोग्रेस में क्रूस पर क्रिश्चियन के बोझ का क्या होता है?",
        options: ["It falls off and rolls into the tomb", "It gets heavier", "He hides it under a tree", "He gives it to a neighbor"],
        optionsHi: ["वह गिरकर कब्र में लुढ़क जाता है", "वह और भारी हो जाता है", "वह उसे पेड़ के नीचे छिपा देता है", "वह उसे पड़ोसी को दे देता है"],
        answer: 0
      }
    }
  ];

  // 6. Unlimited General Bible Quiz Bank
  const BIBLE_QUIZ_BANK = [
    { q: "Who led the Israelites out of Egypt?", qHi: "इस्राएलियों को मिस्र से बाहर कौन लाया?", options: ["Moses", "Joshua", "David", "Aaron"], optionsHi: ["मूसा", "यहोशू", "दाऊद", "हारून"], answer: 0 },
    { q: "In which city was Jesus born?", qHi: "यीशु का जन्म किस नगर में हुआ था?", options: ["Nazareth", "Bethlehem", "Jerusalem", "Capernaum"], optionsHi: ["नासरत", "बेथलेहेम", "यरूशलेम", "कफरनहूम"], answer: 1 },
    { q: "How many books are in the Protestant Bible?", qHi: "प्रोटेस्टेंट बाइबल में कुल कितनी पुस्तकें हैं?", options: ["66", "73", "39", "27"], optionsHi: ["66", "73", "39", "27"], answer: 0 },
    { q: "Who was swallowed by a great fish?", qHi: "एक बड़ी मछली ने किसे निगल लिया था?", options: ["Jonah", "Daniel", "Elijah", "Samuel"], optionsHi: ["योना", "दानिय्येल", "एलिय्याह", "शमूएल"], answer: 0 },
    { q: "What is the shortest verse in the Bible (John 11:35)?", qHi: "बाइबल का सबसे छोटा वचन कौन सा है (यूहन्ना 11:35)?", options: ["Jesus wept.", "God is love.", "Pray always.", "Be still."], optionsHi: ["यीशु रोया।", "परमेश्वर प्रेम है।", "सदा प्रार्थना करो।", "शांत रहो।"], answer: 0 },
    { q: "Who wrote most of the Psalms?", qHi: "अधिकांश भजन संहिता किसने लिखी?", options: ["David", "Solomon", "Moses", "Asaph"], optionsHi: ["दाऊद", "सुलैमान", "मूसा", "आसाप"], answer: 0 },
    { q: "Who denied Jesus three times before the rooster crowed?", qHi: "मुर्गे के बाँग देने से पहले किसने यीशु को तीन बार अस्वीकार किया?", options: ["Peter", "Judas", "John", "Thomas"], optionsHi: ["पतरस", "यहूदा", "यूहन्ना", "थोमा"], answer: 0 },
    { q: "Who survived the lions' den?", qHi: "शेरों की मांद से कौन जीवित बच निकला?", options: ["Daniel", "Joseph", "Nehemiah", "Job"], optionsHi: ["दानिय्येल", "यूसुफ", "नहेम्याह", "अय्यूब"], answer: 0 },
    { q: "Who built the ark before the great flood?", qHi: "महाप्रलय से पहले जहाज किसने बनाया?", options: ["Noah", "Abraham", "Isaac", "Jacob"], optionsHi: ["नूह", "अब्राहम", "इसहाक", "याकूब"], answer: 0 },
    { q: "What is the last book of the Bible?", qHi: "बाइबल की अंतिम पुस्तक कौन सी है?", options: ["Revelation", "Malachi", "Jude", "Acts"], optionsHi: ["प्रकाशितवाक्य", "मलाकी", "यहूदा", "प्रेरितों के काम"], answer: 0 }
  ];

  // 7. Render Daily Devotion Quiz + Unlimited Bible Quiz Hub
  let bibleScore = 0;
  let bibleTotal = 0;
  let currentBibleIdx = Math.floor(Math.random() * BIBLE_QUIZ_BANK.length);

  function renderDailyHub() {
    let hub = document.getElementById("crpm-daily-hub");
    if (!hub) {
      hub = document.createElement("section");
      hub.id = "crpm-daily-hub";
      hub.className = "px-4";
      const main = document.getElementById("appMain") || document.body;
      if (main && main.parentNode) {
        main.parentNode.insertBefore(hub, main.nextSibling);
      }
    }

    const isHi = getLang() === "hi";
    const dayOfYear = Math.floor((new Date() - new Date(new Date().getFullYear(), 0, 0)) / 86400000);
    const dev = DAILY_DEVOTIONS[dayOfYear % DAILY_DEVOTIONS.length];
    const bq = BIBLE_QUIZ_BANK[currentBibleIdx];

    hub.innerHTML = `
      <div class="crpm-panel notranslate">
        <strong>${isHi ? "भक्ति-वचन क्विज़:" : "Devotion Quiz:"}</strong>
        <p style="margin:0.35rem 0;">${isHi ? dev.quiz.qHi : dev.quiz.q}</p>
        <div id="crpm-dev-opts">
          ${(isHi ? dev.quiz.optionsHi : dev.quiz.options).map((opt, i) => `
            <button type="button" class="crpm-opt" data-devopt="${i}">${opt}</button>
          `).join("")}
        </div>
        <p id="crpm-dev-msg" style="font-size:0.85rem;margin-top:0.4rem;font-weight:600;"></p>
      </div>

      <div class="crpm-panel notranslate">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:0.5rem;">
          <h2 style="font-size:1.25rem;font-weight:700;margin:0;">
            ${isHi ? "असीमित बाइबल क्विज़" : "Unlimited Bible Quiz"}
          </h2>
          <span style="font-size:0.85rem;font-weight:600;">
            ${isHi ? "स्कोर" : "Score"}: ${bibleScore} / ${bibleTotal}
          </span>
        </div>
        <p style="margin:0.6rem 0;font-weight:500;">${isHi ? bq.qHi : bq.q}</p>
        <div id="crpm-bq-opts">
          ${(isHi ? bq.optionsHi : bq.options).map((opt, i) => `
            <button type="button" class="crpm-opt" data-bqopt="${i}">${opt}</button>
          `).join("")}
        </div>
        <div style="display:flex;justify-content:space-between;align-items:center;margin-top:0.75rem;gap:0.5rem;flex-wrap:wrap;">
          <span id="crpm-bq-msg" style="font-size:0.85rem;font-weight:600;"></span>
          <button type="button" id="crpm-bq-next" class="crpm-btn crpm-btn-primary">
            ${isHi ? "अगला प्रश्न →" : "Next Question →"}
          </button>
        </div>
      </div>
    `;

    hub.querySelectorAll("[data-devopt]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const idx = Number(btn.dataset.devopt);
        const msg = document.getElementById("crpm-dev-msg");
        hub.querySelectorAll("[data-devopt]").forEach((b) => (b.disabled = true));
        if (idx === dev.quiz.answer) {
          btn.classList.add("correct");
          msg.textContent = isHi ? "सही उत्तर! शाबाश।" : "Correct! Well done.";
        } else {
          btn.classList.add("wrong");
          hub.querySelector(`[data-devopt="${dev.quiz.answer}"]`)?.classList.add("correct");
          msg.textContent = isHi ? "सही उत्तर हरे रंग में दिखाया गया है।" : "The correct answer is highlighted in green.";
        }
      });
    });

    hub.querySelectorAll("[data-bqopt]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const idx = Number(btn.dataset.bqopt);
        const msg = document.getElementById("crpm-bq-msg");
        bibleTotal += 1;
        hub.querySelectorAll("[data-bqopt]").forEach((b) => (b.disabled = true));
        if (idx === bq.answer) {
          bibleScore += 1;
          btn.classList.add("correct");
          msg.textContent = isHi ? "सही उत्तर!" : "Correct!";
        } else {
          btn.classList.add("wrong");
          hub.querySelector(`[data-bqopt="${bq.answer}"]`)?.classList.add("correct");
          msg.textContent = isHi ? "गलत — सही उत्तर हरे रंग में है।" : "Not quite — correct answer highlighted.";
        }
      });
    });

    document.getElementById("crpm-bq-next")?.addEventListener("click", () => {
      let next = Math.floor(Math.random() * BIBLE_QUIZ_BANK.length);
      if (next === currentBibleIdx && BIBLE_QUIZ_BANK.length > 1) {
        next = (next + 1) % BIBLE_QUIZ_BANK.length;
      }
      currentBibleIdx = next;
      renderDailyHub();
    });
  }

  // 8. Apply language & Toggle handler
  function applyLang() {
    const lang = getLang();
    document.documentElement.lang = lang;

    const btn = document.getElementById("langToggle");
    if (btn) btn.textContent = lang === "hi" ? "हिंदी → EN" : "EN → हिंदी";

    hideRemovedSections();
    renderDailyHub();
  }

  function toggleLang() {
    const next = getLang() === "en" ? "hi" : "en";
    try {
      localStorage.setItem("crpm_lang", next);
    } catch (e) {}
    document.documentElement.lang = next;
    triggerGoogleTranslate(next);
    applyLang();
  }

  function init() {
    loadGoogleTranslate();

    const darkBtn = document.getElementById("darkToggle");
    if (darkBtn && !document.getElementById("langToggle")) {
      const btn = document.createElement("button");
      btn.id = "langToggle";
      btn.type = "button";
      btn.title = "Switch Language (English / हिंदी)";
      btn.className = "notranslate px-2.5 py-1.5 rounded-full bg-white dark:bg-[#162030] border border-navy-900/15 dark:border-white/15 hover:border-brass-600 text-xs font-semibold tracking-wide transition";
      btn.addEventListener("click", toggleLang);
      darkBtn.parentNode.insertBefore(btn, darkBtn);
    }

    const appMain = document.getElementById("appMain");
    if (appMain) {
      const observer = new MutationObserver(() => hideRemovedSections());
      observer.observe(appMain, { childList: true, subtree: true });
    }

    applyLang();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();

// CRPM 1-Time Registration, Security PIN Gate & Notifications
(function () {
  const CHURCH_PIN = "2027";
  const AUTH_KEY = "crpm_registered_user";
  const NOTIF_DATE_KEY = "crpm_last_notif_date";

  function getUser() {
    try {
      return JSON.parse(localStorage.getItem(AUTH_KEY) || "null");
    } catch (e) {
      return null;
    }
  }

  function showNotification(title, body) {
    if (!("Notification" in window) || Notification.permission !== "granted") return;
    try {
      if (navigator.serviceWorker && navigator.serviceWorker.ready) {
        navigator.serviceWorker.ready.then((reg) => {
          reg.showNotification(title, {
            body,
            icon: "./icon-192.png",
            badge: "./icon-192.png",
          });
        });
      } else {
        new Notification(title, { body, icon: "./icon-192.png" });
      }
    } catch (e) {
      new Notification(title, { body });
    }
  }

  function checkDailyDevotionReminder() {
    if (!("Notification" in window) || Notification.permission !== "granted") return;
    const today = new Date().toISOString().slice(0, 10);
    if (localStorage.getItem(NOTIF_DATE_KEY) === today) return;

    localStorage.setItem(NOTIF_DATE_KEY, today);
    const isHi = document.documentElement.lang === "hi";
    showNotification(
      isHi ? "CRPM दैनिक भक्ति-वचन" : "CRPM Daily Devotion",
      isHi
        ? "आज का रिफॉर्म्ड भक्ति-वचन और बाइबल क्विज़ तैयार है।"
        : "Today's Reformed devotion and Bible quiz are ready."
    );
  }

  function buildGate() {
    if (getUser()) {
      checkDailyDevotionReminder();
      return;
    }

    const isHi = (localStorage.getItem("crpm_lang") || "en") === "hi";
    const overlay = document.createElement("div");
    overlay.id = "crpm-auth-gate";
    overlay.style.cssText = `
      position: fixed; inset: 0; z-index: 99999;
      background: rgba(12, 18, 28, 0.94); backdrop-filter: blur(8px);
      display: flex; align-items: center; justify-content: center; padding: 1rem;
      font-family: 'Noto Sans Devanagari', 'Inter', system-ui, sans-serif;
    `;

    overlay.innerHTML = `
      <div style="width:100%;max-width:380px;background:#fff;color:#141d2b;border-radius:1rem;padding:1.5rem;border:1px solid rgba(180,140,70,0.45);box-shadow:0 20px 50px rgba(0,0,0,0.35);">
        <h2 style="margin:0 0 0.25rem;font-size:1.3rem;font-weight:700;">
          ${isHi ? "CRPM प्रवेश पंजीकरण" : "CRPM Access Registration"}
        </h2>
        <p style="margin:0 0 1rem;font-size:0.88rem;opacity:0.75;">
          ${isHi
            ? "ऐप खोलने के लिए अपना नाम और सुरक्षा पिन एक बार दर्ज करें।"
            : "Enter your name and the security PIN once to unlock the app."}
        </p>

        <label style="display:block;font-size:0.8rem;font-weight:600;margin-bottom:0.25rem;">
          ${isHi ? "पूरा नाम" : "Full Name"}
        </label>
        <input id="crpm-reg-name" type="text" placeholder="${isHi ? "आपका नाम" : "Your name"}"
          style="width:100%;box-sizing:border-box;padding:0.6rem 0.75rem;margin-bottom:0.85rem;border-radius:0.5rem;border:1px solid #cbd5e1;font-size:0.95rem;" />

        <label style="display:block;font-size:0.8rem;font-weight:600;margin-bottom:0.25rem;">
          ${isHi ? "सुरक्षा पिन" : "Security PIN"}
        </label>
        <input id="crpm-reg-pin" type="password" inputmode="numeric" placeholder="••••"
          style="width:100%;box-sizing:border-box;padding:0.6rem 0.75rem;margin-bottom:0.85rem;border-radius:0.5rem;border:1px solid #cbd5e1;font-size:0.95rem;letter-spacing:0.2em;" />

        <label style="display:flex;align-items:center;gap:0.5rem;font-size:0.85rem;margin-bottom:1rem;cursor:pointer;">
          <input id="crpm-reg-notif" type="checkbox" checked />
          ${isHi ? "दैनिक भक्ति-वचन और सूचनाएँ प्राप्त करें" : "Receive daily devotion & announcement notifications"}
        </label>

        <p id="crpm-reg-err" style="color:#dc2626;font-size:0.82rem;margin:0 0 0.75rem;min-height:1rem;"></p>

        <button id="crpm-reg-submit" type="button"
          style="width:100%;padding:0.7rem;border:none;border-radius:0.6rem;background:#141d2b;color:#fff;font-weight:600;font-size:0.95rem;cursor:pointer;">
          ${isHi ? "पंजीकरण करें और खोलें" : "Register & Unlock"}
        </button>
      </div>
    `;

    document.body.appendChild(overlay);
    document.body.style.overflow = "hidden";

    document.getElementById("crpm-reg-submit").addEventListener("click", async () => {
      const name = (document.getElementById("crpm-reg-name").value || "").trim();
      const pin = (document.getElementById("crpm-reg-pin").value || "").trim();
      const wantNotif = document.getElementById("crpm-reg-notif").checked;
      const err = document.getElementById("crpm-reg-err");

      if (!name) {
        err.textContent = isHi ? "कृपया अपना नाम दर्ज करें।" : "Please enter your name.";
        return;
      }
      if (pin !== CHURCH_PIN) {
        err.textContent = isHi ? "गलत सुरक्षा पिन। कृपया पुनः प्रयास करें।" : "Incorrect security PIN. Please try again.";
        return;
      }

      localStorage.setItem(
        AUTH_KEY,
        JSON.stringify({ name, registeredAt: new Date().toISOString() })
      );

      if (wantNotif && "Notification" in window && Notification.permission === "default") {
        try {
          const perm = await Notification.requestPermission();
          if (perm === "granted") {
            showNotification(
              isHi ? `स्वागत है, ${name}!` : `Welcome, ${name}!`,
              isHi ? "CRPM सूचनाएँ चालू कर दी गई हैं।" : "CRPM notifications are now enabled."
            );
          }
        } catch (e) {}
      }

      overlay.remove();
      document.body.style.overflow = "";
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", buildGate);
  } else {
    buildGate();
  }
})();

// CRPM Admin Toggle, Role Permissions, 7-Day Plan Removal, Quiz Rename & Editorial Devotion
(function () {
  const ADMIN_PIN = "Jer29:11";
  const ADMIN_KEY = "crpm_is_admin";
  const READ_KEY = "crpm_read_devotions_v1";
  const SLOT_KEY = "crpm_devotion_slot_v1";

  const REFORMED_DEVOTIONS = [
    {
      day: 1,
      scholar: "Charles H. Spurgeon",
      book: "Faith's Checkbook (1892)",
      title: "Grace Sufficient for Every Day",
      scriptureRef: "2 CORINTHIANS 12:9",
      quote: "My grace is sufficient for you, for my power is made perfect in weakness.",
      heroImage: "https://images.unsplash.com/photo-1507842217343-583bb7270b66?auto=format&fit=crop&w=1200&q=80",
      exposition: [
        "Paul does not ask for the thorn to be explained away in theory; he asks for it to be removed. Yet Christ answers with something far richer than immediate relief: the steady presence of enabling grace.",
        "When strength runs thin, believers often assume ministry or obedience must pause. Scripture reverses that logic—human frailty exposes that the sustaining power belongs to Christ alone."
      ],
      doctrine: "Reformed theology insists on the monarchic character of grace: justification and sanctification are not co-authored by human merit. Even our capacity to endure affliction is a gift preserved by the ascended Savior.",
      application: "Name the exact bottleneck or anxiety pressing on you before opening messages today. Bring that limitation explicitly to Christ instead of pretending you are self-sufficient.",
      reflection: "Where am I trying to prove my own strength instead of leaning on Christ's sufficiency?",
      prayer: "Lord Jesus, when my strength fails, let Your power rest upon me in quiet trust and steady obedience. Amen.",
      authorBio: "Charles Haddon Spurgeon (1834–1892) pastored the Metropolitan Tabernacle in London and authored hundreds of sermons and daily devotional readings rooted in historic Reformed piety."
    },
    {
      day: 2,
      scholar: "John Calvin",
      book: "Institutes of the Christian Religion",
      title: "Knowledge of God and Ourselves",
      scriptureRef: "PSALM 139:1-6",
      quote: "O Lord, you have searched me and known me.",
      heroImage: "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?auto=format&fit=crop&w=1200&q=80",
      exposition: [
        "True wisdom begins in a double awareness: looking up to God's majesty and looking inward at our own dependence. Apart from Scripture, self-examination either spirals into despair or hardens into pride.",
        "David finds comfort—not terror—in being thoroughly known by the covenant Lord who hems us in before and behind."
      ],
      doctrine: "Calvin taught that 'piety' is reverence joined with love. Sound doctrine is never merely academic; it anchors the conscience in God's fatherly care.",
      application: "Read one psalm slowly before your first task and let God's Word diagnose your motives before social media or work sets your tone.",
      reflection: "Do I treat God primarily as a distant judge, an examiner to impress, or my covenant Father?",
      prayer: "Search my heart, O God, and lead me in the everlasting way of Your grace. Amen.",
      authorBio: "John Calvin (1509–1564) was a Reformer in Geneva whose Institutes, commentaries, and catechisms shaped Reformed worship and church order."
    },
    {
      day: 3,
      scholar: "John Owen",
      book: "Of Temptation & Communion with God",
      title: "Mortification by the Spirit",
      scriptureRef: "ROMANS 8:13",
      quote: "If by the Spirit you put to death the deeds of the body, you will live.",
      heroImage: "https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?auto=format&fit=crop&w=1200&q=80",
      exposition: [
        "Sin is never passive; it constantly presses for a hearing. Yet willpower alone cannot starve deeply rooted habits—it only rearranges their surface.",
        "Paul directs the believer to the indwelling Spirit, who applies Christ's cross so that old desires lose their rightful claim."
      ],
      doctrine: "Puritan and Reformed soteriology distinguishes sharply between legalistic self-reformation and Spirit-wrought mortification flowing out of union with Christ.",
      application: "Identify one recurring trigger today and prepare a concrete Scripture verse and exit habit before the temptation arrives.",
      reflection: "What habitual compromise am I tolerating because it feels convenient right now?",
      prayer: "Holy Spirit, apply the power of Christ's cross to my heart and renew my desires in truth. Amen.",
      authorBio: "John Owen (1616–1683) was an English Reformed theologian and Vice-Chancellor of Oxford renowned for his writings on union with Christ and holiness."
    },
    {
      day: 4,
      scholar: "Jonathan Edwards",
      book: "Religious Affections (1746)",
      title: "True Affections for Christ",
      scriptureRef: "1 PETER 1:8",
      quote: "Though you have not seen him, you love him... you rejoice with joy that is inexpressible.",
      heroImage: "https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&w=1200&q=80",
      exposition: [
        "Peter writes to scattered believers enduring social hardship and fiery trials. Though none of them had walked beside Jesus in Galilee, their faith produced genuine love for an unseen Savior and steady joy.",
        "Authentic Christian devotion is neither lifeless formalism nor fleeting excitement; it is an enduring inclination of the soul toward God."
      ],
      doctrine: "Edwards warned against both dry intellectualism and shallow emotionalism, arguing that gracious affections are anchored in spiritual illumination and evidenced by Christlike fruit.",
      application: "Linger over one attribute of Christ—His patience, cross, or intercession—so obedience flows from delight rather than cold duty.",
      reflection: "What truth about Christ's beauty or mercy can you meditate on until duty turns into sincere delight today?",
      prayer: "Lord of Glory, guard my soul from both cold routine and fleeting emotion. Kindle steady, enduring love for You within my heart. Amen.",
      authorBio: "Jonathan Edwards (1703–1758) was a New England theologian, revival preacher, and philosopher best known for Religious Affections and Sinners in the Hands of an Angry God."
    },
    {
      day: 5,
      scholar: "John Bunyan",
      book: "The Pilgrim's Progress",
      title: "At the Foot of the Cross",
      scriptureRef: "MATTHEW 11:28",
      quote: "Come to me, all who labor and are heavy laden, and I will give you rest.",
      heroImage: "https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?auto=format&fit=crop&w=1200&q=80",
      exposition: [
        "Christian carried a crushing load until he stood before the cross, where the burden fell away and rolled out of sight. Guilt is not lifted by promises of future improvement, but by substitutionary atonement.",
        "Rest begins at the cross and continues as pilgrims walk together without losing sight of the City."
      ],
      doctrine: "Justification is a finished verdict in Christ, freeing believers from condemning guilt so they can serve out of gratitude.",
      application: "Stop rehearsing forgiven failures as if they still condemn you; bring fresh confession straight to Christ's finished work.",
      reflection: "Am I still carrying burdens of guilt that Christ has already borne?",
      prayer: "Savior, keep my eyes fixed on Your cross and grant true rest to my weary conscience. Amen.",
      authorBio: "John Bunyan (1628–1688) wrote The Pilgrim's Progress while imprisoned for preaching, creating one of the most enduring Reformed allegories in history."
    }
  ];

  function isAdmin() {
    return localStorage.getItem(ADMIN_KEY) === "true";
  }

  function applyRolePermissions() {
    const admin = isAdmin();
    document.querySelectorAll("[data-addslot], [data-delphoto], [data-delpr], [data-ans]").forEach((el) => {
      el.classList.toggle("hidden", !admin);
    });
    document.querySelectorAll("button, a, label").forEach((el) => {
      const t = (el.textContent || "").trim().toLowerCase();
      if (t.includes("add photo") || t.includes("add devotion") || t.includes("add upcoming event")) {
        el.classList.toggle("hidden", !admin);
      }
    });
    const btn = document.getElementById("crpm-admin-toggle");
    if (btn) {
      btn.textContent = admin ? "Admin: ON (Logout)" : "Admin Login";
    }
  }

  function removeSevenDayPlan() {
    document.querySelectorAll("h1, h2, h3, h4, section, div").forEach((el) => {
      if (el.closest("#crpm-editorial-devotion")) return;
      if (el.children.length <= 4 && /7-day morning & evening plan/i.test(el.textContent || "")) {
        const card = el.closest("section") || el.parentElement;
        if (card && card.id !== "appMain") card.remove();
      }
    });
  }

  function renameBibleQuiz() {
    document.querySelectorAll("h1, h2, h3, h4, button, span, a").forEach((el) => {
      if (el.children.length === 0 && /unlimited bible quiz/i.test(el.textContent || "")) {
        el.textContent = "Bible Quiz";
      }
    });
  }

  function mountAdminToggle() {
    if (document.getElementById("crpm-admin-toggle")) return;

    const btn = document.createElement("button");
    btn.id = "crpm-admin-toggle";
    btn.type = "button";
    btn.className = "notranslate px-3 py-1.5 rounded-full text-xs font-semibold border border-amber-500/60 bg-slate-900 text-amber-300 shadow-lg";
    btn.addEventListener("click", () => {
      if (isAdmin()) {
        localStorage.removeItem(ADMIN_KEY);
        applyRolePermissions();
        return;
      }
      const pin = prompt("Enter Admin PIN:");
      if (pin !== null && pin.trim().toLowerCase() === ADMIN_PIN.toLowerCase()) {
        localStorage.setItem(ADMIN_KEY, "true");
        applyRolePermissions();
      } else if (pin !== null) {
        alert("Incorrect Admin PIN.");
      }
    });

    const header = document.querySelector("header");
    const desktopNav = document.getElementById("desktopNav");
    const isDesktopNavVisible = desktopNav && desktopNav.offsetParent !== null;

    if (isDesktopNavVisible) {
      desktopNav.appendChild(btn);
    } else if (header) {
      btn.style.marginLeft = "8px";
      header.appendChild(btn);
    } else {
      btn.style.cssText =
