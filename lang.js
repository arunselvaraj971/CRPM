// CRPM All-in-One (v3): Single Top Nav, Isolated Sections, 20-Q Catechism, EN/HI Audio + Transcript, Gmail Gate + Admin Lock
(function () {
  if (window.__CRPM_LANG_V3_LOADED__) return;
  window.__CRPM_LANG_V3_LOADED__ = true;

  const ADMIN_PIN = "Jer29:11";
  const ADMIN_EMAIL = "admin@crpm.org";
  const ADMIN_PASSWORD = "";

  const ADMIN_KEY = "crpm_is_admin";
  const ADMIN_USER_KEY = "crpm_admin_user";
  const GMAIL_VERIFIED_KEY = "crpm_gmail_verified_v1";
  const LANG_KEY = "crpm_lang";
  const TAB_KEY = "crpm_active_tab_v1";
  const PRAYERS_KEY = "crpm_prayers_v1";

  const NAV_ORDER = [
    { id: "devotional", en: "Devotional", hi: "भक्ति-वचन", match: ["devotional", "भक्ति"] },
    { id: "prayer", en: "Prayer Request", hi: "प्रार्थना निवेदन", match: ["prayer", "crpm", "cpmr", "प्रार्थना"] },
    { id: "announcements", en: "Announcements", hi: "घोषणाएँ", match: ["announce", "घोषणा"] },
    { id: "calendar", en: "Calendar", hi: "कैलेंडर", match: ["calendar", "event", "कैलेंडर"] },
    { id: "photos", en: "Photos", hi: "फ़ोटो", match: ["photo", "gallery", "फ़ोटो"] },
    { id: "catechism", en: "Catechism", hi: "धर्मशिक्षा", match: ["catechism", "धर्मशिक्षा"] },
    { id: "quizzes", en: "Quizzes", hi: "क्विज़", match: ["quiz", "क्विज़"] }
  ];

  const CATECHISM_QA = [
    { q: 1, topicEn: "Chief End", topicHi: "मुख्य उद्देश्य", enQ: "What is humanity's primary purpose?", enA: "To glorify God and find lasting joy in Him forever.", hiQ: "मनुष्य का मुख्य उद्देश्य क्या है?", hiA: "परमेश्वर की महिमा करना और सदा उसी में आनन्दित रहना।" },
    { q: 2, topicEn: "Scripture", topicHi: "धर्मशास्त्र", enQ: "What rule guides faith and obedience?", enA: "The Scriptures of the Old and New Testaments as God's written word.", hiQ: "विश्वास और आज्ञाकारिता का नियम क्या है?", hiA: "पुराने और नए नियम के धर्मशास्त्र परमेश्वर का लिखित वचन हैं।" },
    { q: 3, topicEn: "Teaching of Bible", topicHi: "बाइबल की शिक्षा", enQ: "What do the Scriptures principally teach?", enA: "Who God is and what duties of faith and obedience He requires.", hiQ: "धर्मशास्त्र मुख्यतः क्या सिखाते हैं?", hiA: "परमेश्वर कौन हैं और वे हमसे कैसा विश्वास व आज्ञाकारिता चाहते हैं।" },
    { q: 4, topicEn: "God's Nature", topicHi: "परमेश्वर का स्वभाव", enQ: "What is God?", enA: "An infinite, eternal, and unchangeable Spirit in being, wisdom, holiness, justice, goodness, and truth.", hiQ: "परमेश्वर कौन हैं?", hiA: "वे अनन्त, सनातन और अपरिवर्तनीय आत्मा हैं—ज्ञान, पवित्रता, न्याय, भलाई और सत्य में पूर्ण।" },
    { q: 5, topicEn: "Unity of God", topicHi: "एक परमेश्वर", enQ: "Is there more than one God?", enA: "No; there is only one living and true God.", hiQ: "क्या एक से अधिक परमेश्वर हैं?", hiA: "नहीं; जीवित और सच्चा परमेश्वर केवल एक ही है।" },
    { q: 6, topicEn: "Trinity", topicHi: "त्रिएकत्व", enQ: "How many persons are in the Godhead?", enA: "Three co-equal, co-eternal persons: the Father, the Son, and the Holy Spirit.", hiQ: "परमेश्वर के स्वरूप में कितने व्यक्ति हैं?", hiA: "तीन समान और सनातन व्यक्ति: पिता, पुत्र और पवित्र आत्मा।" },
    { q: 7, topicEn: "Decrees", topicHi: "संकल्प", enQ: "What are God's decrees?", enA: "His eternal purpose according to His counsel, ordering all things for His glory.", hiQ: "परमेश्वर के संकल्प क्या हैं?", hiA: "अपनी महिमा के लिए सब बातों को ठहराने वाली उनकी सनातन योजना।" },
    { q: 8, topicEn: "Creation", topicHi: "सृष्टि", enQ: "How does God execute His decrees?", enA: "Through creation and providence, governing all things in wisdom and power.", hiQ: "परमेश्वर अपने संकल्प कैसे पूरे करते हैं?", hiA: "सृष्टि और ईश्वरीय व्यवस्था के द्वारा, ज्ञान और सामर्थ से सब कुछ संभालते हुए।" },
    { q: 13, topicEn: "The Fall", topicHi: "पतन", enQ: "How did humanity fall from estate of innocence?", enA: "By freely disobeying God's command regarding the forbidden tree.", hiQ: "मनुष्य निर्दोष अवस्था से कैसे गिरा?", hiA: "वर्जित वृक्ष के विषय में परमेश्वर की आज्ञा का उल्लंघन करके।" },
    { q: 14, topicEn: "Sin", topicHi: "पाप", enQ: "What is sin?", enA: "Any lack of conformity to, or transgression of, God's law.", hiQ: "पाप क्या है?", hiA: "परमेश्वर की व्यवस्था के अनुसार न चलना या उसका उल्लंघन करना।" },
    { q: 20, topicEn: "Covenant of Grace", topicHi: "अनुग्रह की वाचा", enQ: "Did God leave all humanity in sin and misery?", enA: "No; He entered a covenant of grace to deliver the elect through a Redeemer.", hiQ: "क्या परमेश्वर ने सब को पाप में छोड़ दिया?", hiA: "नहीं; उन्होंने एक उद्धारकर्ता के द्वारा छुड़ाने के लिए अनुग्रह की वाचा बाँधी।" },
    { q: 21, topicEn: "Redeemer", topicHi: "उद्धारकर्ता", enQ: "Who is the Redeemer of God's elect?", enA: "The Lord Jesus Christ, the eternal Son of God made man.", hiQ: "परमेश्वर के चुने हुओं का उद्धारकर्ता कौन है?", hiA: "प्रभु यीशु मसीह, जो परमेश्वर के सनातन पुत्र होकर मनुष्य बने।" },
    { q: 23, topicEn: "Offices of Christ", topicHi: "मसीह के पद", enQ: "What offices does Christ execute as Redeemer?", enA: "The offices of a prophet, a priest, and a king in humiliation and exaltation.", hiQ: "मसीह कौन से पद पूरे करते हैं?", hiA: "भविष्यद्वक्ता, महायाजक और राजा के पद।" },
    { q: 33, topicEn: "Justification", topicHi: "धार्मिक ठहराया जाना", enQ: "What is justification?", enA: "God's act of free grace pardoning all our sins and accepting us as righteous through Christ.", hiQ: "धार्मिक ठहराया जाना क्या है?", hiA: "मसीह के द्वारा हमारे पाप क्षमा कर हमें धर्मी ठहराने का अनुग्रहपूर्ण कार्य।" },
    { q: 35, topicEn: "Sanctification", topicHi: "पवित्रीकरण", enQ: "What is sanctification?", enA: "The Spirit's ongoing work renewing us in God's image and enabling holiness.", hiQ: "पवित्रीकरण क्या है?", hiA: "आत्मा का निरंतर कार्य जो हमें परमेश्वर के स्वरूप में नया बनाता है।" },
    { q: 38, topicEn: "Benefits at Death", topicHi: "मृत्यु के समय लाभ", enQ: "What benefits do believers receive from Christ at death?", enA: "Perfected souls entering glory while bodies rest in union with Christ.", hiQ: "मृत्यु पर विश्वासियों को क्या लाभ मिलते हैं?", hiA: "आत्माएँ सिद्ध होकर महिमा में जाती हैं और देह मसीह से जुड़ी रहती है।" },
    { q: 82, topicEn: "Keeping the Law", topicHi: "व्यवस्था का पालन", enQ: "Is anyone able to keep God's commandments perfectly?", enA: "No mere person since the fall can keep them perfectly, though grace aids obedience.", hiQ: "क्या कोई मनुष्य व्यवस्था का पूर्ण पालन कर सकता है?", hiA: "पतन के बाद कोई भी मनुष्य पूर्ण रूप से नहीं कर सकता, पर अनुग्रह सहायता देता है।" },
    { q: 85, topicEn: "Repentance", topicHi: "मन फिराव", enQ: "What does God require to escape wrath for sin?", enA: "Faith in Jesus Christ, repentance unto life, and diligent use of means of grace.", hiQ: "पाप के दंड से बचने के लिए क्या आवश्यक है?", hiA: "यीशु मसीह में विश्वास, जीवनदायी मन फिराव और अनुग्रह के साधनों का उपयोग।" },
    { q: 88, topicEn: "Means of Grace", topicHi: "अनुग्रह के साधन", enQ: "What are the outward means Christ uses to apply redemption?", enA: "The Word, sacraments, and prayer, made effective by the Spirit.", hiQ: "मसीह उद्धार लागू करने के लिए कौन से साधन उपयोग करते हैं?", hiA: "वचन, संस्कार और प्रार्थना—आत्मा के द्वारा प्रभावी।" },
    { q: 98, topicEn: "Lord's Prayer", topicHi: "प्रभु की प्रार्थना", enQ: "What is prayer?", enA: "Offering up desires to God for things agreeable to His will, in Christ's name.", hiQ: "प्रार्थना क्या है?", hiA: "मसीह के नाम में परमेश्वर की इच्छा के अनुसार अपनी इच्छाएँ निवेदन करना।" }
  ];

  const I18N = {
    en: {
      adminLogin: "Admin Login",
      adminOn: "Admin: ON (Logout)",
      langBtn: "EN -> हिंदी",
      catechismTitle: "Catechism Study",
      catechismSub: "Search or tap any question to reveal the answer.",
      showAnswer: "Show Answer",
      hideAnswer: "Hide Answer",
      searchPlaceholder: "Search topic or question...",
      prayerTitle: "Prayer Requests",
      prayerSub: "Submit a request for the congregation to lift up.",
      prayerName: "Your Name (optional)",
      prayerText: "Prayer request...",
      prayerSubmit: "Submit Prayer Request",
      announcementsTitle: "Announcements",
      calendarTitle: "Calendar & Upcoming Events",
      photosTitle: "Church Photo Gallery",
      quizzesTitle: "Devotional Quizzes",
      gmailGateTitle: "First-Time Gmail Verification",
      gmailGateDesc: "Verify your Gmail once to unlock CRPM on this device.",
      gmailContinue: "Verify & Continue",
      gmailInvalid: "Please enter a valid @gmail.com address.",
      adminModalTitle: "Admin Sign In",
      adminPassLabel: "Password or PIN",
      adminSubmit: "Sign In",
      adminCancel: "Cancel",
      adminInvalid: "Invalid email, password, or PIN."
    },
    hi: {
      adminLogin: "एडमिन लॉगिन",
      adminOn: "एडमिन: चालू (लॉगआउट)",
      langBtn: "हिंदी -> EN",
      catechismTitle: "धर्मशिक्षा अध्ययन",
      catechismSub: "उत्तर देखने के लिए प्रश्न खोजें या टैप करें।",
      showAnswer: "उत्तर देखें",
      hideAnswer: "उत्तर छिपाएँ",
      searchPlaceholder: "विषय या प्रश्न खोजें...",
      prayerTitle: "प्रार्थना निवेदन",
      prayerSub: "कलीसिया की प्रार्थना के लिए अपना निवेदन भेजें।",
      prayerName: "आपका नाम (वैकल्पिक)",
      prayerText: "प्रार्थना निवेदन लिखें...",
      prayerSubmit: "प्रार्थना निवेदन भेजें",
      announcementsTitle: "घोषणाएँ",
      calendarTitle: "कैलेंडर और आगामी कार्यक्रम",
      photosTitle: "कलीसिया फोटो गैलरी",
      quizzesTitle: "भक्ति क्विज़",
      gmailGateTitle: "पहली बार Gmail सत्यापन",
      gmailGateDesc: "इस डिवाइस पर CRPM खोलने के लिए एक बार अपना Gmail सत्यापित करें।",
      gmailContinue: "सत्यापित करें और आगे बढ़ें",
      gmailInvalid: "कृपया मान्य @gmail.com पता दर्ज करें।",
      adminModalTitle: "एडमिन साइन इन",
      adminPassLabel: "पासवर्ड या पिन",
      adminSubmit: "साइन इन",
      adminCancel: "रद्द करें",
      adminInvalid: "अमान्य ईमेल, पासवर्ड या पिन।"
    }
  };

  let syncing = false;
  let routing = false;
  let timer = null;
  let observer = null;
  let catechismFilter = "";
  let openCatechismIds = new Set([1]);

  const safeGet = (k, d = "") => { try { return localStorage.getItem(k) ?? d; } catch { return d; } };
  const safeSet = (k, v) => { try { localStorage.setItem(k, v); } catch {} };
  const safeDel = (k) => { try { localStorage.removeItem(k); } catch {} };

  const getLang = () => (safeGet(LANG_KEY, "hi") === "en" ? "en" : "hi");
  const t = (key) => (I18N[getLang()] && I18N[getLang()][key]) || I18N.en[key];
  const isAdmin = () => safeGet(ADMIN_KEY) === "true";
  const getActiveTab = () => {
    const v = safeGet(TAB_KEY, "devotional");
    return NAV_ORDER.some((n) => n.id === v) ? v : "devotional";
  };

  function ensureStyles() {
    if (document.getElementById("crpm-v3-style")) return;
    const style = document.createElement("style");
    style.id = "crpm-v3-style";
    style.textContent = `
      #btnOpenSolaRoom, #crpm-module-bar, #desktopNav, #mobileNav,
      [data-tab="crpm"], [data-tab="cpmr"], [data-tab="sola"],
      [data-nav="crpm"], [data-nav="cpmr"], [data-nav="sola"] {
        display: none !important;
      }
      #crpm-single-nav {
        position: sticky; top: 64px; z-index: 35;
        display: flex; flex-wrap: wrap; gap: 8px; align-items: center;
        padding: 10px 16px; margin: 0 auto 12px; max-width: 1280px;
        background: rgba(248,244,236,0.96); backdrop-filter: blur(8px);
        border-bottom: 1px solid rgba(20,29,43,0.12);
      }
      .crpm-nav-pill {
        border: 1px solid #d6cbb8; background: #fff; color: #141d2b;
        padding: 7px 14px; border-radius: 999px; font-size: 13px; font-weight: 600; cursor: pointer;
      }
      .crpm-nav-pill.active {
        background: #141d2b; color: #f2e2be; border-color: #141d2b;
      }
      .crpm-isolated-panel {
        background: #fcfbf7; border: 1px solid #e7e2d6; border-radius: 20px; padding: 20px; margin: 12px 0 24px;
      }
      .crpm-cat-head { display: flex; justify-content: space-between; align-items: center; gap: 12px; flex-wrap: wrap; margin-bottom: 14px; }
      .crpm-cat-search { padding: 9px 12px; border: 1px solid #cbd5e1; border-radius: 10px; min-width: 220px; font-size: 14px; }
      .crpm-cat-list { display: grid; gap: 10px; }
      .crpm-cat-card { background: #fff; border: 1px solid #e5e0d5; border-radius: 14px; padding: 14px 16px; }
      .crpm-cat-meta { font-size: 11px; font-weight: 700; color: #8f6a29; text-transform: uppercase; }
      .crpm-cat-card h4 { margin: 4px 0 8px; font-size: 16px; color: #141d2b; }
      .crpm-cat-btn { border: 1px solid #cbd5e1; background: #f8fafc; color: #141d2b; border-radius: 8px; padding: 5px 11px; font-size: 12px; font-weight: 600; cursor: pointer; }
      .crpm-cat-ans { margin: 10px 0 0; font-size: 14px; line-height: 1.6; color: #334155; }
    `;
    document.head.appendChild(style);
  }

  function triggerHostTab(tabId) {
    const def = NAV_ORDER.find((n) => n.id === tabId);
    if (!def) return false;
    const match = Array.from(document.querySelectorAll("button, a, [role='tab']")).find((el) => {
      if (el.closest("#crpm-single-nav, #crpm-fallback-router, header")) return false;
      const dt = (el.getAttribute("data-tab") || "").toLowerCase();
      if (dt && def.match.some((m) => dt.includes(m))) return true;
      const txt = (el.textContent || "").trim().toLowerCase();
      return txt && def.match.some((m) => txt === m || txt.startsWith(m + " "));
    });
    if (!match) return false;
    routing = true;
    try { match.click(); } finally { setTimeout(() => { routing = false; }, 60); }
    return true;
  }

  function setActiveTab(tabId) {
    if (!NAV_ORDER.some((n