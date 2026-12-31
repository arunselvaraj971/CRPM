// English / Hindi Toggle for CRPM (Extended)
(function () {
  // 1. Load Noto Sans Devanagari font for Hindi
  if (!document.querySelector('link[href*="Noto+Sans+Devanagari"]')) {
    const font = document.createElement("link");
    font.rel = "stylesheet";
    font.href = "https://fonts.googleapis.com/css2?family=Noto+Sans+Devanagari:wght@400;500;600;700&display=swap";
    document.head.appendChild(font);
  }

  if (!document.getElementById("crpm-hi-style")) {
    const style = document.createElement("style");
    style.id = "crpm-hi-style";
    style.textContent = `html[lang="hi"] body { font-family: 'Noto Sans Devanagari', 'Inter', system-ui, sans-serif; }`;
    document.head.appendChild(style);
  }

  // 2. Main Navigation & Header dictionary
  const I18N = {
    en: {
      home: "Home",
      church: "Church",
      library: "Library",
      catechism: "Catechism",
      quiz: "Quizzes",
      install: "Install App",
      solaRoom: "Sola Room",
      settings: "Reader Settings",
      btnLabel: "EN → हिंदी"
    },
    hi: {
      home: "होम",
      church: "चर्च",
      library: "पुस्तकालय",
      catechism: "प्रश्नोत्तरी",
      quiz: "क्विज़",
      install: "ऐप इंस्टॉल करें",
      solaRoom: "सोला कक्ष",
      settings: "सेटिंग्स",
      btnLabel: "हिंदी → EN"
    }
  };

  // 3. Exact UI Phrase Dictionary (English -> Hindi)
  // Add any extra card descriptions or labels here as needed
  const PHRASES_EN_TO_HI = {
    // Header button visible labels
    "Install App": "ऐप इंस्टॉल करें",
    "Sola Room": "सोला कक्ष",
    "Five Solas Meditation Room": "पाँच सोला ध्यान कक्ष",
    "Toggle Candlelit Dark Mode": "डार्क मोड बदलें",
    "Reader Settings": "रीडर सेटिंग्स",
    "Reader & Church Settings": "रीडर और चर्च सेटिंग्स",

    // Church Life sub-tabs
    "CRPM Home": "CRPM होम",
    "Overview": "अवलोकन",
    "Announcements": "घोषणाएँ",
    "Calendar": "कैलेंडर",
    "Events": "कार्यक्रम",
    "Prayers": "प्रार्थनाएँ",
    "Prayer Requests": "प्रार्थना निवेदन",
    "Photos": "फ़ोटो",
    "Members": "सदस्य",
    "Ministries": "सेवकाइयाँ",

    // Announcements & Calendar card titles / common labels
    "Church Announcements": "चर्च घोषणाएँ",
    "Upcoming Events": "आगामी कार्यक्रम",
    "Events Calendar": "कार्यक्रम कैलेंडर",
    "No announcements yet": "अभी कोई घोषणा नहीं है",
    "No upcoming events": "कोई आगामी कार्यक्रम नहीं है",
    "Add Announcement": "घोषणा जोड़ें",
    "Add Event": "कार्यक्रम जोड़ें",
    "Add Prayer": "प्रार्थना जोड़ें",
    "All": "सभी",
    "Active": "सक्रिय",
    "Urgent": "अत्यावश्यक",
    "Answered": "उत्तरित",

    // Sola Room controls & breath phases
    "Be Still": "शांत रहें",
    "Receive Grace": "अनुग्रह प्राप्त करें",
    "Breathe Slowly": "धीरे श्वास लें",
    "Rest in Christ": "मसीह में विश्राम करें",
    "Start Timer": "टाइमर शुरू करें",
    "Pause": "रोकें",
    "Start Organ Pad": "ऑर्गन पैड शुरू करें",
    "Stop Organ Pad": "ऑर्गन पैड बंद करें",

    // Common buttons / footer / headings
    "Save": "सहेजें",
    "Close": "बंद करें",
    "Cancel": "रद्द करें",
    "Delete": "हटाएँ",
    "View All": "सभी देखें",
    "Reformed Library": "रिफॉर्म्ड पुस्तकालय",
    "Doctrine & Reformed Quizzes": "सिद्धांत और रिफॉर्म्ड क्विज़"
  };

  // Build reverse dictionary (Hindi -> English) for toggling back
  const PHRASES_HI_TO_EN = {};
  Object.keys(PHRASES_EN_TO_HI).forEach((en) => {
    PHRASES_HI_TO_EN[PHRASES_EN_TO_HI[en]] = en;
  });

  function getLang() {
    try {
      return (window.state && window.state.lang) || localStorage.getItem("crpm_lang") || "en";
    } catch (e) {
      return "en";
    }
  }

  function translateTextNodes(root, lang) {
    if (!root) return;
    const dict = lang === "hi" ? PHRASES_EN_TO_HI : PHRASES_HI_TO_EN;
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null);
    let node;
    while ((node = walker.nextNode())) {
      const parentTag = node.parentNode && node.parentNode.tagName;
      if (parentTag === "SCRIPT" || parentTag === "STYLE") continue;

      const raw = node.nodeValue;
      const trimmed = raw.trim();
      if (!trimmed) continue;

      if (dict[trimmed]) {
        node.nodeValue = raw.replace(trimmed, dict[trimmed]);
      }
    }
  }

  let isApplying = false;

  function applyLang() {
    if (isApplying) return;
    isApplying = true;

    try {
      const lang = getLang();
      const t = I18N[lang] || I18N.en;
      document.documentElement.lang = lang;

      const toggleBtn = document.getElementById("langToggle");
      if (toggleBtn) toggleBtn.textContent = t.btnLabel;

      // Update header button titles (tooltips) & visible text spans
      const headerMap = {
        btnInstallApp: t.install,
        btnOpenSolaRoom: t.solaRoom,
        btnSettings: t.settings
      };
      Object.keys(headerMap).forEach((id) => {
        const el = document.getElementById(id);
        if (!el) return;
        el.title = headerMap[id];
        const labelSpan = el.querySelector("span");
        if (labelSpan && labelSpan.textContent.trim()) {
          labelSpan.textContent = headerMap[id];
        }
      });

      // Update main navigation tabs
      const navMap = {
        home: t.home,
        church: t.church,
        library: t.library,
        catechism: t.catechism,
        quiz: t.quiz
      };
      document.querySelectorAll("#desktopNav button, #mobileNav button").forEach((btn) => {
        const key = btn.dataset.tab || btn.getAttribute("data-nav");
        if (key && navMap[key]) {
          const span = btn.querySelector("span");
          if (span) span.textContent = navMap[key];
          else btn.textContent = navMap[key];
        }
      });

      // Translate matching UI labels, sub-tabs, and card headings/descriptions
      translateTextNodes(document.body, lang);
    } finally {
      isApplying = false;
    }
  }

  function toggleLang() {
    const next = getLang() === "en" ? "hi" : "en";
    try {
      localStorage.setItem("crpm_lang", next);
      if (window.state) {
        window.state.lang = next;
        if (typeof window.saveState === "function") window.saveState();
      }
    } catch (e) {}

    if (typeof window.renderNav === "function") window.renderNav();
    if (typeof window.renderView === "function") window.renderView();
    applyLang();
  }

  function init() {
    const darkBtn = document.getElementById("darkToggle");
    if (darkBtn && !document.getElementById("langToggle")) {
      const btn = document.createElement("button");
      btn.id = "langToggle";
      btn.type = "button";
      btn.title = "Switch Language (English / हिंदी)";
      btn.className = "px-2.5 py-1.5 rounded-full bg-white dark:bg-[#162030] border border-navy-900/15 dark:border-white/15 hover:border-brass-600 text-xs font-semibold tracking-wide transition";
      btn.addEventListener("click", toggleLang);
      darkBtn.parentNode.insertBefore(btn, darkBtn);
    }

    // Re-apply translations whenever the app swaps views (e.g., switching tabs or opening modals)
    const appMain = document.getElementById("appMain");
    if (appMain) {
      const observer = new MutationObserver(() => {
        if (getLang() === "hi") applyLang();
      });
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
