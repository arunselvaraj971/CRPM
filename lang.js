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
      if (el.closest("#crpm-daily-hub")) return;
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
        options: [
          "Knowledge of God and knowledge of ourselves",
          "Wealth and worldly honor",
          "Rituals and traditions",
          "Strength and independence"
        ],
        optionsHi: [
          "परमेश्वर का ज्ञान और स्वयं का ज्ञान",
          "धन और सांसारिक सम्मान",
          "रीति-रिवाज और परंपराएँ",
          "शक्ति और स्वतंत्रता"
        ],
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
      body: "Christian carried a heavy burden until he looked up at the cross. At that moment the burden fell from his shoulders and rolled into the empty tomb—never to be seen again. That is the freedom of justification by faith.",
      bodyHi: "क्रिश्चियन तब तक भारी बोझ उठाए रहा जब तक उसने क्रूस की ओर नहीं देखा। उसी क्षण वह बोझ उसके कंधों से गिरकर खाली कब्र में लुढ़क गया। विश्वास से धर्मी ठहराए जाने की यही सच्ची स्वतंत्रता है।",
      quiz: {
        q: "In Pilgrim's Progress, what happens to Christian's burden at the cross?",
        qHi: "पिलग्रिम्स प्रोग्रेस में क्रूस पर क्रिश्चियन के बोझ का क्या होता है?",
        options: [
          "It falls off and rolls into the tomb",
          "It gets heavier",
          "He hides it under a tree",
          "He gives it to a neighbor"
        ],
        optionsHi: [
          "वह गिरकर कब्र में लुढ़क जाता है",
          "वह और भारी हो जाता है",
          "वह उसे पेड़ के नीचे छिपा देता है",
          "वह उसे पड़ोसी को दे देता है"
        ],
        answer: 0
      }
    },
    {
      book: "The Marrow of Modern Divinity — Edward Fisher",
      bookHi: "आधुनिक धर्मशास्त्र का सार — एडवर्ड फिशर",
      title: "Grace Before Obedience",
      titleHi: "आज्ञाकारिता से पहले अनुग्रह",
      verse: "Ephesians 2:8-9 — For by grace you have been saved through faith.",
      verseHi: "इफिसियों 2:8-9 — क्योंकि विश्वास के द्वारा अनुग्रह ही से तुम्हारा उद्धार हुआ है।",
      body: "The Gospel does not say 'Do this and live'—it declares 'It is finished! Live in Christ, and out of gratitude obey Him.' Obedience is the fruit of salvation, never its price.",
      bodyHi: "सुसमाचार यह नहीं कहता 'यह करो और जीवित रहो'—वह घोषणा करता है 'पूरा हुआ! मसीह में जियो और कृतज्ञता से उसकी आज्ञा मानो।' आज्ञाकारिता उद्धार का फल है, उसकी कीमत नहीं।",
      quiz: {
        q: "According to Ephesians 2:8-9, obedience is:",
        qHi: "इफिसियों 2:8-9 के अनुसार, आज्ञाकारिता क्या है?",
        options: [
          "The fruit of salvation, not its price",
          "The price we pay for forgiveness",
          "Optional for believers",
          "Only for Old Testament saints"
        ],
        optionsHi: [
          "उद्धार का फल, उसकी कीमत नहीं",
          "क्षमा के लिए चुकाई गई कीमत",
          "विश्वासियों के लिए वैकल्पिक",
          "केवल पुराने नियम के संतों के लिए"
        ],
        answer: 0
      }
    },
    {
      book: "Holiness — J.C. Ryle",
      bookHi: "पवित्रता — जे.सी. राइल",
      title: "Walking With Christ Daily",
      titleHi: "प्रतिदिन मसीह के साथ चलना",
      verse: "Hebrews 12:14 — Strive for peace with everyone, and for the holiness without which no one will see the Lord.",
      verseHi: "इब्रानियों 12:14 — सबसे मेल-मिलाप रखो, और उस पवित्रता के खोजी हो जिसके बिना कोई प्रभु को कदापि न देखेगा।",
      body: "True holiness is not a gloomy withdrawal from the world, but a heart that hates sin, loves righteousness, and longs to reflect the likeness of Christ in everyday life.",
      bodyHi: "सच्ची पवित्रता संसार से उदास होकर दूर जाना नहीं है, बल्कि ऐसा हृदय है जो पाप से घृणा करता है, धार्मिकता से प्रेम करता है, और दैनिक जीवन में मसीह के स्वरूप को दर्शाने की लालसा रखता है।",
      quiz: {
        q: "What does true holiness produce in a believer?",
        qHi: "सच्ची पवित्रता एक विश्वासी में क्या उत्पन्न करती है?",
        options: [
          "Hatred for sin and love for righteousness",
          "Pride over others",
          "Withdrawal from all people",
          "Fear of Scripture"
        ],
        optionsHi: [
          "पाप से घृणा और धार्मिकता से प्रेम",
          "दूसरों के प्रति घमंड",
          "सभी लोगों से दूरी",
          "पवित्रशास्त्र का डर"
        ],
        answer: 0
      }
    }
  ];

  // 6. Unlimited General Bible Quiz Bank (Old & New Testament)
  const BIBLE_QUIZ_BANK = [
    { q: "Who led the Israelites out of Egypt?", qHi: "इस्राएलियों को मिस्र से बाहर कौन लाया?", options: ["Moses", "Joshua", "David", "Aaron"], optionsHi: ["मूसा", "यहोशू", "दाऊद", "हारून"], answer: 0 },
    { q: "In which city was Jesus born?", qHi: "यीशु का जन्म किस नगर में हुआ था?", options: ["Nazareth", "Bethlehem", "Jerusalem", "Capernaum"], optionsHi: ["नासरत", "बेथलेहेम", "यरूशलेम", "कफरनहूम"], answer: 1 },
    { q: "How many books are in the Protestant Bible?", qHi: "प्रोटेस्टेंट बाइबल में कुल कितनी पुस्तकें हैं?", options: ["66", "73", "39", "27"], optionsHi: ["66", "73", "39", "27"], answer: 0 },
    { q: "Who was swallowed by a great fish?", qHi: "एक बड़ी मछली ने किसे निगल लिया था?", options: ["Jonah", "Daniel", "Elijah", "Samuel"], optionsHi: ["योना", "दानिय्येल", "एलिय्याह", "शमूएल"], answer: 0 },
    { q: "What is the shortest verse in the Bible (John 11:35)?", qHi: "बाइबल का सबसे छोटा वचन कौन सा है (यूहन्ना 11:35)?", options: ["Jesus wept.", "God is love.", "Pray always.", "Be still."], optionsHi: ["यीशु रोया।", "परमेश्वर प्रेम है।", "सदा प्रार्थना करो।", "शांत रहो।"], answer: 0 },
    { q: "Who wrote most of the Psalms?", qHi: "अधिकांश भजन संहिता किसने लिखी?", options: ["David", "Solomon", "Moses", "Asaph"], optionsHi: ["दाऊद", "सुलैमान", "मूसा", "आसाप"], answer: 0 },
    { q: "Who denied Jesus three times before the rooster crowed?", qHi: "मुर्गे के बाँग देने से पहले किसने यीशु को तीन बार अस्वीकार किया?", options: ["Peter", "Judas", "John", "Thomas"], optionsHi: ["पतरस", "यहूदा", "यूहन्ना", "थोमा"], answer: 0 },
    { q: "Which disciple was known as a tax collector?", qHi: "कौन सा चेला कर वसूलने वाला (चूंगी लेने वाला) था?", options: ["Matthew", "Luke", "Andrew", "Philip"], optionsHi: ["मत्ती", "लूका", "अन्द्रियास", "फिलिप्पुस"], answer: 0 },
    { q: "Who survived the lions' den?", qHi: "शेरों की मांद से कौन जीवित बच निकला?", options: ["Daniel", "Joseph", "Nehemiah", "Job"], optionsHi: ["दानिय्येल", "यूसुफ", "नहेम्याह", "अय्यूब"], answer: 0 },
    { q: "Which apostle wrote the letter to the Romans?", qHi: "रोमियों की पत्री किस प्रेरित ने लिखी?", options: ["Paul", "Peter", "James", "John"], optionsHi: ["पौलुस", "पतरस", "याकूब", "यूहन्ना"], answer: 0 },
    { q: "What was Jesus' first recorded miracle?", qHi: "यीशु का पहला चमत्कार क्या था?", options: ["Turning water into wine at Cana", "Walking on water", "Feeding 5,000", "Raising Lazarus"], optionsHi: ["काना में पानी को दाखरस बनाना", "पानी पर चलना", "5,000 को खिलाना", "लाज़र को जिलाना"], answer: 0 },
    { q: "Who built the ark before the great flood?", qHi: "महाप्रलय से पहले जहाज (नौका) किसने बनाया?", options: ["Noah", "Abraham", "Isaac", "Jacob"], optionsHi: ["नूह", "अब्राहम", "इसहाक", "याकूब"], answer: 0 },
    { q: "What is the last book of the Bible?", qHi: "बाइबल की अंतिम पुस्तक कौन सी है?", options: ["Revelation", "Malachi", "Jude", "Acts"], optionsHi: ["प्रकाशितवाक्य", "मलाकी", "यहूदा", "प्रेरितों के काम"], answer: 0 },
    { q: "Who defeated Goliath with a sling and a stone?", qHi: "गोलीयत को गोफन और पत्थर से किसने हराया?", options: ["David", "Saul", "Jonathan", "Samson"], optionsHi: ["दाऊद", "शाऊल", "योनातान", "शिमशोन"], answer: 0 },
    { q: "On which day did God rest after creation?", qHi: "सृष्टि की रचना के बाद परमेश्वर ने किस दिन विश्राम किया?", options: ["Seventh day", "Sixth day", "Fifth day", "Eighth day"], optionsHi: ["सातवें दिन", "छठे दिन", "पाँचवें दिन", "आठवें दिन"], answer: 0 }
  ];

  // 7. Render Daily Devotion + Devotion Quiz + Unlimited Bible Quiz Hub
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
      main.parentNode.insertBefore(hub, main.nextSibling);
    }

    const isHi = getLang() === "hi";
    const dayOfYear = Math.floor((new Date() - new Date(new Date().getFullYear(), 0, 0)) / 86400000);
    const dev = DAILY_DEVOTIONS[dayOfYear % DAILY_DEVOTIONS.length];
    const bq = BIBLE_QUIZ_BANK[currentBibleIdx];

    hub.innerHTML = `
      <div class="crpm-panel notranslate">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:0.5rem;">
          <h2 style="font-size:1.25rem;font-weight:700;margin:0;">
            ${isHi ? "आज का रिफॉर्म्ड भक्ति-वचन" : "Today's Reformed Devotion"}
          </h2>
          <span style="font-size:0.8rem;opacity:0.75;">${new Date().toLocaleDateString(isHi ? "hi-IN" : "en-US", { dateStyle: "medium" })}</span>
        </div>
        <p style="font-size:0.85rem;color:#b48c46;font-weight:600;margin-top:0.35rem;">
          ${isHi ? dev.bookHi : dev.book}
        </p>
        <h3 style="font-size:1.05rem;font-weight:600;margin-top:0.5rem;">
          ${isHi ? dev.titleHi : dev.title}
        </h3>
        <blockquote style="border-left:3px solid #b48c46;padding-left:0.75rem;margin:0.6rem 0;font-style:italic;opacity:0.9;">
          ${isHi ? dev.verseHi : dev.verse}
        </blockquote>
        <p style="line-height:1.65;margin-top:0.4rem;">
          ${isHi ? dev.bodyHi : dev.body}
        </p>

        <div style="margin-top:1rem;padding-top:0.85rem;border-top:1px solid rgba(180,140,70,0.25);">
          <strong>${isHi ? "भक्ति-वचन क्विज़:" : "Devotion Quiz:"}</strong>
          <p style="margin:0.35rem 0;">${isHi ? dev.quiz.qHi : dev.quiz.q}</p>
          <div id="crpm-dev-opts">
            ${(isHi ? dev.quiz.optionsHi : dev.quiz.options).map((opt, i) => `
              <button type="button" class="crpm-opt" data-devopt="${i}">${opt}</button>
            `).join("")}
          </div>
          <p id="crpm-dev-msg" style="font-size:0.85rem;margin-top:0.4rem;font-weight:600;"></p>
        </div>
      </div>

      <div class="crpm-panel notranslate">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:0.5rem;">
          <h2 style="font-size:1.25rem;font-weight:700;margin:0;">
            ${isHi ? "असीमित बाइबल क्विज़" : "Unlimited Bible Quiz"}
          </h2>
          <span style="font-size:0.85rem;font-weight:600;">
            ${isHi ? "स्कोर" : "Score"}: ${bibleScore} /${bibleTotal}
          </span>
        </div>
        <p style="margin:0.6rem 0;font-weight:500;">${isHi ? bq.qHi : b
