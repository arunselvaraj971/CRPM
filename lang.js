// CRPM All-in-One: Sticky Top Nav Router, Single Bar, Isolated Sections, 20-Q Catechism, EN/HI Audio + Transcript, Gmail Gate + Admin Lock
(function () {
  const ADMIN_PIN = "Jer29:11";
  const ADMIN_EMAIL = "admin@crpm.org";
  const ADMIN_PASSWORD = "";
  const GOOGLE_CLIENT_ID = "";

  const ADMIN_KEY = "crpm_is_admin";
  const ADMIN_USER_KEY = "crpm_admin_user";
  const GMAIL_VERIFIED_KEY = "crpm_gmail_verified_v1";
  const READ_KEY = "crpm_read_devotions_v1";
  const SLOT_KEY = "crpm_devotion_slot_v1";
  const LANG_KEY = "crpm_lang";
  const TAB_KEY = "crpm_active_tab_v1";
  const DEVOTIONS_JSON_URL = "./devotions-365.json";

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
  let timer = null;
  let obs = null;
  let catechismFilter = "";
  let openCatechismIds = new Set([1]);
  let routingClick = false;

  function getLang() {
    try {
      const v = localStorage.getItem(LANG_KEY);
      return v === "en" || v === "hi" ? v : "hi";
    } catch {
      return "hi";
    }
  }

  function t(key) {
    const lang = getLang();
    return (I18N[lang] && I18N[lang][key]) || I18N.en[key];
  }

  function getActiveTab() {
    try {
      const v = localStorage.getItem(TAB_KEY);
      return NAV_ORDER.some((n) => n.id === v) ? v : "devotional";
    } catch {
      return "devotional";
    }
  }

  function isAdmin() {
    return localStorage.getItem(ADMIN_KEY) === "true";
  }

  function triggerHostTab(tabId) {
    const def = NAV_ORDER.find((n) => n.id === tabId);
    if (!def) return false;
    const candidates = Array.from(document.querySelectorAll("button, a, [role='tab']"));
    const match = candidates.find((el) => {
      if (el.closest("#crpm-single-nav, #crpm-fallback-router")) return false;
      const dt = (el.getAttribute("data-tab") || "").toLowerCase();
      if (dt && def.match.some((m) => dt.includes(m))) return true;
      const txt = (el.textContent || "").trim().toLowerCase();
      return txt && def.match.some((m) => txt === m || txt.startsWith(m + " "));
    });
    if (match) {
      routingClick = true;
      try { match.click(); } finally { setTimeout(() => { routingClick = false; }, 50); }
      return true;
    }
    return false;
  }

  function setActiveTab(tabId) {
    if (!NAV_ORDER.some((n) => n.id === tabId)) return;
    try { localStorage.setItem(TAB_KEY, tabId); } catch {}
    triggerHostTab(tabId);
    runSync();
  }

  function ensureStyles() {
    if (document.getElementById("crpm-router-style")) return;
    const style = document.createElement("style");
    style.id = "crpm-router-style";
    style.textContent = `
      #crpm-single-nav {
        position: sticky; top: 0; z-index: 40;
        display: flex; flex-wrap: wrap; gap: 8px; align-items: center;
        padding: 10px 16px; margin: 0 auto 12px; max-width: 1120px;
        background: rgba(252,251,247,0.96); backdrop-filter: blur(8px);
        border-bottom: 1px solid #e5e0d5;
      }
      .crpm-nav-pill {
        border: 1px solid #d6cbb8; background: #fff; color: #1f2421;
        padding: 7px 14px; border-radius: 999px; font-size: 13px; font-weight: 600; cursor: pointer;
      }
      .crpm-nav-pill.active {
        background: #0f172a; color: #fbbf24; border-color: #0f172a;
      }
      .crpm-isolated-panel {
        background: #fcfbf7; border: 1px solid #e7e2d6; border-radius: 20px; padding: 20px; margin: 12px 0 24px;
      }
      .crpm-cat-head { display: flex; justify-content: space-between; align-items: center; gap: 12px; flex-wrap: wrap; margin-bottom: 14px; }
      .crpm-cat-search { padding: 9px 12px; border: 1px solid #cbd5e1; border-radius: 10px; min-width: 220px; font-size: 14px; }
      .crpm-cat-list { display: grid; gap: 10px; }
      .crpm-cat-card { background: #fff; border: 1px solid #e5e0d5; border-radius: 14px; padding: 14px 16px; }
      .crpm-cat-meta { font-size: 11px; font-weight: 700; color: #9a6b2f; text-transform: uppercase; }
      .crpm-cat-card h4 { margin: 4px 0 8px; font-size: 16px; color: #1f2421; }
      .crpm-cat-btn { border: 1px solid #cbd5e1; background: #f8fafc; color: #0f172a; border-radius: 8px; padding: 5px 11px; font-size: 12px; font-weight: 600; cursor: pointer; }
      .crpm-cat-ans { margin: 10px 0 0; font-size: 14px; line-height: 1.6; color: #334155; }
    `;
    document.head.appendChild(style);
  }

  function cleanLegacyBars() {
    document.querySelectorAll("#crpm-module-bar").forEach((el) => el.remove());
    // Hide the app's old duplicate nav row inside header/main so only #crpm-single-nav is visible
    document.querySelectorAll("header nav, #desktopNav").forEach((nav) => {
      if (nav.id === "crpm-single-nav") return;
      const txt = (nav.textContent || "").toLowerCase();
      if (txt.includes("reformed library") || txt.includes("members") || txt.includes("devotional")) {
        nav.style.display = "none";
      }
    });
    document.querySelectorAll("button, a").forEach((el) => {
      if (el.closest("#crpm-single-nav")) return;
      const txt = (el.textContent || "").trim().toLowerCase();
      if (txt === "reformed library" || txt === "members" || txt === "सदस्य" || txt === "रिफॉर्म्ड पुस्तकालय") {
        el.style.display = "none";
      }
    });
  }

  function renderTopNav() {
    cleanLegacyBars();
    const lang = getLang();
    const activeTab = getActiveTab();
    const header = document.querySelector("header");
    const main = document.getElementById("appMain") || document.querySelector("main");

    let bar = document.getElementById("crpm-single-nav");
    if (!bar) {
      bar = document.createElement("nav");
      bar.id = "crpm-single-nav";
      bar.className = "notranslate";
      bar.setAttribute("aria-label", "Primary Navigation");
    }

    if (header && header.parentNode) {
      if (bar.parentNode !== header.parentNode || bar.previousElementSibling !== header) {
        header.insertAdjacentElement("afterend", bar);
      }
    } else if (main && main.parentNode && bar.parentNode !== main.parentNode) {
      main.parentNode.insertBefore(bar, main);
    }

    bar.innerHTML = NAV_ORDER.map((item) => {
      const label = lang === "hi" ? item.hi : item.en;
      const active = item.id === activeTab ? "active" : "";
      return `<button type="button" data-crpm-tab="${item.id}" class="crpm-nav-pill ${active}">${label}</button>`;
    }).join("");

    bar.querySelectorAll("[data-crpm-tab]").forEach((btn) => {
      btn.addEventListener("click", () => setActiveTab(btn.dataset.crpm-tab));
    });
  }

  function renderFallbackPanel(tabId) {
    const host = document.getElementById("appMain") || document.querySelector("main");
    if (!host) return;
    let panel = document.getElementById("crpm-fallback-router");
    if (!panel) {
      panel = document.createElement("section");
      panel.id = "crpm-fallback-router";
      panel.className = "crpm-isolated-panel notranslate";
      host.appendChild(panel);
    }

    const lang = getLang();

    if (tabId === "catechism") {
      const qLower = catechismFilter.trim().toLowerCase();
      const items = CATECHISM_QA.filter((row) => {
        if (!qLower) return true;
        return [row.q, row.topicEn, row.topicHi, row.enQ, row.hiQ, row.enA, row.hiA]
          .some((v) => String(v).toLowerCase().includes(qLower));
      });
      panel.innerHTML = `
        <div class="crpm-cat-head">
          <div>
            <h3 style="margin:0;font-size:22px;">${t("catechismTitle")} (${items.length}/${CATECHISM_QA.length})</h3>
            <p style="margin:4px 0 0;font-size:14px;color:#475569;">${t("catechismSub")}</p>
          </div>
          <input id="crpm-cat-search" type="search" value="${catechismFilter.replace(/"/g, "&quot;")}" placeholder="${t("searchPlaceholder")}" class="crpm-cat-search" />
        </div>
        <div class="crpm-cat-list">
          ${items.map((row) => {
            const isOpen = openCatechismIds.has(row.q);
            return `
              <article class="crpm-cat-card">
                <div class="crpm-cat-meta">Q${row.q} • ${lang === "hi" ? row.topicHi : row.topicEn}</div>
                <h4>${lang === "hi" ? row.hiQ : row.enQ}</h4>
                <button type="button" data-cat-toggle="${row.q}" class="crpm-cat-btn">${isOpen ? t("hideAnswer") : t("showAnswer")}</button>
                ${isOpen ? `<p class="crpm-cat-ans">${lang === "hi" ? row.hiA : row.enA}</p>` : ""}
              </article>
            `;
          }).join("")}
        </div>
      `;
      panel.querySelector("#crpm-cat-search")?.addEventListener("input", (e) => {
        catechismFilter = e.target.value || "";
        renderFallbackPanel("catechism");
      });
      panel.querySelectorAll("[data-cat-toggle]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const q = Number(btn.dataset.catToggle);
          if (openCatechismIds.has(q)) openCatechismIds.delete(q);
          else openCatechismIds.add(q);
          renderFallbackPanel("catechism");
        });
      });
      return;
    }

    if (tabId === "prayer") {
      const saved = JSON.parse(localStorage.getItem("crpm_prayers_v1") || "[]");
      panel.innerHTML = `
        <h3 style="margin:0 0 6px;font-size:22px;">${t("prayerTitle")}</h3>
        <p style="margin:0 0 14px;color:#475569;">${t("prayerSub")}</p>
        <form id="crpm-prayer-form" style="display:grid;gap:10px;margin-bottom:16px;">
          <input id="crpm-pr-name" type="text" placeholder="${t("prayerName")}" style="padding:10px;border:1px solid #cbd5e1;border-radius:10px;" />
          <textarea id="crpm-pr-text" rows="3" required placeholder="${t("prayerText")}" style="padding:10px;border:1px solid #cbd5e1;border-radius:10px;"></textarea>
          <button type="submit" style="justify-self:start;padding:9px 16px;border:none;border-radius:10px;background:#0f172a;color:#fbbf24;font-weight:600;cursor:pointer;">${t("prayerSubmit")}</button>
        </form>
        <div style="display:grid;gap:10px;">
          ${saved.map((p) => `<div class="crpm-cat-card"><strong>${p.name || "Member"}</strong><p style="margin:6px 0 0;">${p.text}</p></div>`).join("")}
        </div>
      `;
      panel.querySelector("#crpm-prayer-form")?.addEventListener("submit", (e) => {
        e.preventDefault();
        const name = (panel.querySelector("#crpm-pr-name")?.value || "").trim();
        const text = (panel.querySelector("#crpm-pr-text")?.value || "").trim();
        if (!text) return;
        const next = [{ name, text, at: Date.now() }, ...saved];
        localStorage.setItem("crpm_prayers_v1", JSON.stringify(next));
        renderFallbackPanel("prayer");
      });
      return;
    }

    const titles = {
      announcements: t("announcementsTitle"),
      calendar: t("calendarTitle"),
      photos: t("photosTitle"),
      quizzes: t("quizzesTitle")
    };
    panel.innerHTML = `<h3 style="margin:0 0 8px;font-size:22px;">${titles[tabId] || tabId}</h3><p style="margin:0;color:#475569;">${lang === "hi" ? "यह अनुभाग अलग से दिखाया जा रहा है।" : "This section is isolated in its own view."}</p>`;
  }

  function isolateSections() {
    const activeTab = getActiveTab();
    const host = document.getElementById("appMain") || document.querySelector("main");
    const fallback = document.getElementById("crpm-fallback-router");
    if (!host) return;

    let visibleHostMatch = false;
    Array.from(host.children).forEach((child) => {
      if (child.id === "crpm-fallback-router" || child.id === "crpm-single-nav") return;
      const hay = `${child.id || ""} ${child.className || ""} ${child.getAttribute("data-tab") || ""} ${(child.textContent || "").slice(0, 140)}`.toLowerCase();
      const def = NAV_ORDER.find((n) => n.id === activeTab);
      const matchesActive = def ? def.match.some((m) => hay.includes(m)) : false;

      if (activeTab === "devotional") {
        const isOther = ["prayer", "announce", "calendar", "photo", "catechism", "quiz", "प्रार्थना", "घोषणा", "कैलेंडर", "फ़ोटो", "धर्मशिक्षा", "क्विज़"].some((k) => hay.includes(k));
        child.style.display = isOther ? "none" : "";
        if (!isOther) visibleHostMatch = true;
      } else {
        child.style.display = matchesActive ? "" : "none";
        if (matchesActive) visibleHostMatch = true;
      }
    });

    if (fallback) {
      if (activeTab === "devotional") {
        fallback.style.display = "none";
      } else if (activeTab === "catechism" || activeTab === "prayer" || !visibleHostMatch) {
        renderFallbackPanel(activeTab);
        fallback.style.display = "";
      } else {
        fallback.style.display = "none";
      }
    }
  }

  function ensureHeaderControls() {
    const header = document.querySelector("header");
    if (!header) return;

    let langBtn = document.getElementById("langToggle");
    if (!langBtn) {
      langBtn = document.createElement("button");
      langBtn.id = "langToggle";
      langBtn.type = "button";
      langBtn.className = "notranslate px-3 py-1.5 rounded-full bg-white text-slate-900 border border-amber-500/60 text-xs font-semibold shadow";
      langBtn.addEventListener("click", () => {
        const next = getLang() === "hi" ? "en" : "hi";
        try { localStorage.setItem(LANG_KEY, next); } catch {}
        document.documentElement.lang = next;
        runSync();
      });
    }
    if (langBtn.parentNode !== header) header.appendChild(langBtn);
    langBtn.textContent = t("langBtn");

    let admBtn = document.getElementById("crpm-admin-toggle");
    if (!admBtn) {
      admBtn = document.createElement("button");
      admBtn.id = "crpm-admin-toggle";
      admBtn.type = "button";
      admBtn.className = "notranslate px-3 py-1.5 rounded-full text-xs font-semibold border border-amber-500/60 bg-slate-900 text-amber-300 shadow";
      admBtn.addEventListener("click", () => {
        if (isAdmin()) {
          localStorage.removeItem(ADMIN_KEY);
          localStorage.removeItem(ADMIN_USER_KEY);
          runSync();
          return;
        }
        openAdminModal();
      });
    }
    if (admBtn.parentNode !== header) header.appendChild(admBtn);
    admBtn.textContent = isAdmin() ? t("adminOn") : t("adminLogin");
  }

  function openAdminModal() {
    if (document.getElementById("crpm-admin-modal")) return;
    const modal = document.createElement("div");
    modal.id = "crpm-admin-modal";
    modal.className = "notranslate";
    modal.style.cssText = "position:fixed;inset:0;z-index:100001;background:rgba(15,23,42,0.72);display:flex;align-items:center;justify-content:center;padding:16px;";
    modal.innerHTML = `
      <div style="background:#fcfbf7;color:#1f2421;max-width:380px;width:100%;border-radius:20px;padding:22px;">
        <h3 style="margin:0 0 12px;font-size:20px;">${t("adminModalTitle")}</h3>
        <input id="crpm-adm-email" type="email" value="${ADMIN_EMAIL}" style="width:100%;box-sizing:border-box;padding:10px;border:1px solid #cbd5e1;border-radius:10px;margin-bottom:10px;" />
        <input id="crpm-adm-pass" type="password" placeholder="${t("adminPassLabel")}" style="width:100%;box-sizing:border-box;padding:10px;border:1px solid #cbd5e1;border-radius:10px;margin-bottom:12px;" />
        <div style="display:flex;gap:8px;justify-content:flex-end;">
          <button id="crpm-adm-cancel" type="button" style="padding:8px 14px;border-radius:10px;border:1px solid #cbd5e1;background:#fff;">${t("adminCancel")}</button>
          <button id="crpm-adm-submit" type="button" style="padding:8px 14px;border-radius:10px;border:none;background:#0f172a;color:#fbbf24;font-weight:600;">${t("adminSubmit")}</button>
        </div>
        <div id="crpm-adm-err" style="color:#b91c1c;font-size:13px;margin-top:8px;"></div>
      </div>
    `;
    document.body.appendChild(modal);
    modal.querySelector("#crpm-adm-cancel")?.addEventListener("click", () => modal.remove());
    modal.querySelector("#crpm-adm-submit")?.addEventListener("click", async () => {
      const email = (modal.querySelector("#crpm-adm-email")?.value || "").trim().toLowerCase();
      const secret = (modal.querySelector("#crpm-adm-pass")?.value || "").trim();
      const ok = typeof window.CRPM_AUTH_VERIFY === "function"
        ? Boolean(await window.CRPM_AUTH_VERIFY({ email, password: secret }))
        : (email === ADMIN_EMAIL.toLowerCase() && ((ADMIN_PASSWORD && secret === ADMIN_PASSWORD) || secret === ADMIN_PIN));
      if (!ok) {
        const err = modal.querySelector("#crpm-adm-err");
        if (err) err.textContent = t("adminInvalid");
        return;
      }
      localStorage.setItem(ADMIN_KEY, "true");
      localStorage.setItem(ADMIN_USER_KEY, email);
      modal.remove();
      runSync();
    });
  }

  function mountGmailGateOnce() {
    try { if (localStorage.getItem(GMAIL_VERIFIED_KEY)) return; } catch { return; }
    if (document.getElementById("crpm-gmail-gate")) return;
    const overlay = document.createElement("div");
    overlay.id = "crpm-gmail-gate";
    overlay.className = "notranslate";
    overlay.style.cssText = "position:fixed;inset:0;z-index:100000;background:rgba(15,23,42,0.82);display:flex;align-items:center;justify-content:center;padding:16px;";
    overlay.innerHTML = `
      <div style="background:#fcfbf7;color:#1f2421;max-width:400px;width:100%;border-radius:20px;padding:24px;">
        <h3 style="margin:0 0 8px;">${t("gmailGateTitle")}</h3>
        <p style="margin:0 0 12px;font-size:14px;">${t("gmailGateDesc")}</p>
        <input id="crpm-gmail-input" type="email" placeholder="name@gmail.com" style="width:100%;box-sizing:border-box;padding:10px;border:1px solid #cbd5e1;border-radius:10px;margin-bottom:10px;" />
        <button id="crpm-gmail-submit" type="button" style="width:100%;padding:10px;border:none;border-radius:10px;background:#0f172a;color:#fbbf24;font-weight:600;">${t("gmailContinue")}</button>
        <div id="crpm-gmail-err" style="color:#b91c1c;font-size:13px;margin-top:8px;"></div>
      </div>
    `;
    document.body.appendChild(overlay);
    overlay.querySelector("#crpm-gmail-submit")?.addEventListener("click", () => {
      const email = (overlay.querySelector("#crpm-gmail-input")?.value || "").trim().toLowerCase();
      if (!email.endsWith("@gmail.com") || email.length < 11) {
        const err = overlay.querySelector("#crpm-gmail-err");
        if (err) err.textContent = t("gmailInvalid");
        return;
      }
      localStorage.setItem(GMAIL_VERIFIED_KEY, JSON.stringify({ email, at: Date.now() }));
      overlay.remove();
    });
    void GOOGLE_CLIENT_ID;
    void DEVOTIONS_JSON_URL;
    void READ_KEY;
    void SLOT_KEY;
  }

  function runSync() {
    if (syncing || routingClick) return;
    syncing = true;
    if (obs) obs.disconnect();
    try {
      ensureStyles();
      mountGmailGateOnce();
      ensureHeaderControls();
      renderTopNav();
      isolateSections();
    } finally {
      syncing = false;
      if (obs && document.body) {
        obs.observe(document.body, { childList: true, subtree: true });
      }
    }
  }

  obs = new MutationObserver((mutations) => {
    if (routingClick) return;
    const onlyOwn = mutations.every((m) => {
      const n = m.target && m.target.nodeType === 1 ? m.target : m.target?.parentElement;
      return n && Boolean(n.closest("#crpm-single-nav, #crpm-fallback-router, #crpm-gmail-gate, #crpm-admin-modal"));
    });
    if (!onlyOwn) {
      clearTimeout(timer);
      timer = setTimeout(runSync, 200);
    }
  });

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", runSync);
  } else {
    runSync();
  }
})();