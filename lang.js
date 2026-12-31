// English / Hindi Toggle for CRPM
(function () {
  // 1. Load Noto Sans Devanagari font for Hindi
  const font = document.createElement("link");
  font.rel = "stylesheet";
  font.href = "https://fonts.googleapis.com/css2?family=Noto+Sans+Devanagari:wght@400;500;600;700&display=swap";
  document.head.appendChild(font);

  const style = document.createElement("style");
  style.textContent = `html[lang="hi"] body { font-family: 'Noto Sans Devanagari', 'Inter', system-ui, sans-serif; }`;
  document.head.appendChild(style);

  // 2. Translation dictionary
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

  function getLang() {
    try {
      return (window.state && window.state.lang) || localStorage.getItem("crpm_lang") || "en";
    } catch (e) {
      return "en";
    }
  }

  function applyLang() {
    const lang = getLang();
    const t = I18N[lang] || I18N.en;
    document.documentElement.lang = lang;

    const toggleBtn = document.getElementById("langToggle");
    if (toggleBtn) toggleBtn.textContent = t.btnLabel;

    const map = {
      btnInstallApp: t.install,
      btnOpenSolaRoom: t.solaRoom,
      btnSettings: t.settings
    };
    Object.keys(map).forEach((id) => {
      const el = document.getElementById(id);
      if (el) el.title = map[id];
    });

    const navMap = { home: t.home, church: t.church, library: t.library, catechism: t.catechism, quiz: t.quiz };
    document.querySelectorAll("#desktopNav button, #mobileNav button").forEach((btn) => {
      const key = btn.dataset.tab || btn.getAttribute("data-nav");
      if (key && navMap[key]) {
        const span = btn.querySelector("span");
        if (span) span.textContent = navMap[key];
        else btn.textContent = navMap[key];
      }
    });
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

  // 3. Inject toggle button into header next to #darkToggle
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
    applyLang();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
