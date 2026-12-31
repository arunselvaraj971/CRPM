// CRPM All-in-One: Admin Lock (Jer29:11), Prayer-Only Access, Hindi UI & Editorial Devotion
(function () {
  const ADMIN_PIN = "Jer29:11";
  const ADMIN_KEY = "crpm_is_admin";
  const READ_KEY = "crpm_read_devotions_v1";
  const SLOT_KEY = "crpm_devotion_slot_v1";

  const I18N = {
    en: {
      adminLogin: "Admin Login",
      adminOn: "Admin: ON (Logout)",
      pinPrompt: "Enter Admin PIN:",
      pinWrong: "Incorrect Admin PIN.",
      langBtn: "EN → हिंदी"
    },
    hi: {
      adminLogin: "एडमिन लॉगिन",
      adminOn: "एडमिन: चालू (लॉगआउट)",
      pinPrompt: "एडमिन पिन दर्ज करें:",
      pinWrong: "गलत एडमिन पिन।",
      langBtn: "हिंदी → EN"
    }
  };

  function getLang() {
    try {
      return localStorage.getItem("crpm_lang") === "hi" ? "hi" : "en";
    } catch {
      return "en";
    }
  }

  function t(key) {
    return (I18N[getLang()] && I18N[getLang()][key]) || I18N.en[key];
  }

  function isAdmin() {
    return localStorage.getItem(ADMIN_KEY) === "true";
  }

  function isPrayerScope(el) {
    if (!el) return false;
    const scope = el.closest("[data-tab], [data-subtab], section, article, form, [id*='prayer'], [class*='prayer']");
    const hay = [
      el.id,
      el.className,
      el.getAttribute("data-tab"),
      el.getAttribute("data-subtab"),
      el.getAttribute("aria-label"),
      scope?.id,
      scope?.getAttribute("data-tab"),
      scope?.getAttribute("data-subtab")
    ]
      .filter(Boolean)
      .join(" ")
      .toLowerCase();
    if (hay.includes("prayer")) return true;
    const txt = (el.textContent || "").toLowerCase();
    return txt.includes("prayer request") || txt.includes("submit prayer") || txt.includes("प्रार्थना");
  }

  function applyRolePermissions() {
    const admin = isAdmin();

    // Hide/disable admin-only inputs & actions (photos, calendar, announcements, deletes, edits)
    document
      .querySelectorAll(
        "[data-addslot], [data-delphoto], [data-delpr], [data-ans], [data-admin-only], input[type='file']"
      )
      .forEach((el) => {
        if (el.id === "crpm-admin-toggle" || el.closest("#crpm-admin-toggle")) return;
        if (isPrayerScope(el)) return;
        el.classList.toggle("hidden", !admin);
        if ("disabled" in el) el.disabled = !admin;
      });

    document.querySelectorAll("button, a, label, [role='button']").forEach((el) => {
      if (el.id === "crpm-admin-toggle" || el.id === "langToggle") return;
      if (el.closest("#crpm-editorial-devotion")) return;
      if (isPrayerScope(el)) {
        el.classList.remove("hidden");
        if ("disabled" in el) el.disabled = false;
        return;
      }
      const txt = (el.textContent || "").trim().toLowerCase();
      const restricted = [
        "add photo",
        "upload or paste link",
        "remove",
        "delete",
        "add devotion",
        "add upcoming event",
        "add event",
        "add announcement",
        "add calendar",
        "edit",
        "फ़ोटो जोड़ें",
        "घोषणा जोड़ें",
        "कैलेंडर जोड़ें"
      ].some((phrase) => txt === phrase || txt.includes(phrase));

      if (restricted) {
        el.classList.toggle("hidden", !admin);
        if ("disabled" in el) el.disabled = !admin;
      }
    });

    const adminBtn = document.getElementById("crpm-admin-toggle");
    if (adminBtn) adminBtn.textContent = admin ? t("adminOn") : t("adminLogin");
    const langBtn = document.getElementById("langToggle");
    if (langBtn) langBtn.textContent = t("langBtn");
  }

  function mountAdminToggle() {
    if (document.getElementById("crpm-admin-toggle")) return;

    const btn = document.createElement("button");
    btn.id = "crpm-admin-toggle";
    btn.type = "button";
    btn.className =
      "notranslate px-3 py-1.5 rounded-full text-xs font-semibold border border-amber-500/60 bg-slate-900 text-amber-300 shadow";
    btn.addEventListener("click", () => {
      if (isAdmin()) {
        localStorage.removeItem(ADMIN_KEY);
        runSync();
        return;
      }
      const pin = prompt(t("pinPrompt"));
      if (pin !== null && pin.trim() === ADMIN_PIN) {
        localStorage.setItem(ADMIN_KEY, "true");
        runSync();
      } else if (pin !== null) {
        alert(t("pinWrong"));
      }
    });

    const desktopNav = document.getElementById("desktopNav");
    const header = document.querySelector("header");
    if (desktopNav && desktopNav.offsetParent !== null) {
      desktopNav.appendChild(btn);
    } else if (header) {
      btn.style.marginLeft = "8px";
      header.appendChild(btn);
    } else {
      btn.style.cssText = "position:fixed;bottom:16px;right:16px;z-index:9999;";
      document.body.appendChild(btn);
    }
  }

  function ensureHindiFontAndCss() {
    if (!document.querySelector('link[href*="Noto+Sans+Devanagari"]')) {
      const link = document.createElement("link");
      link.rel = "stylesheet";
      link.href = "https://fonts.googleapis.com/css2?family=Noto+Sans+Devanagari:wght@400;500;600;700&display=swap";
      document.head.appendChild(link);
    }
    if (!document.getElementById("crpm-hi-style")) {
      const style = document.createElement("style");
      style.id = "crpm-hi-style";
      style.textContent = `
        html[lang="hi"] body { font-family: "Noto Sans Devanagari", system-ui, sans-serif; }
        .goog-te-banner-frame, .skiptranslate > iframe, #goog-gt-tt { display: none !important; }
        body { top: 0 !important; }
        #google_translate_element { display: none !important; }
      `;
      document.head.appendChild(style);
    }
  }

  function setGoogleTranslateCookie(lang) {
    const val = lang === "hi" ? "/en/hi" : "/en/en";
    document.cookie = "googtrans=" + val + ";path=/";
    if (location.hostname) {
      document.cookie = "googtrans=" + val + ";path=/;domain=" + location.hostname;
    }
  }

  function loadAndTriggerTranslate(lang) {
    ensureHindiFontAndCss();
    document.documentElement.lang = lang;
    setGoogleTranslateCookie(lang);

    if (!document.getElementById("google_translate_element")) {
      const host = document.createElement("div");
      host.id = "google_translate_element";
      document.body.appendChild(host);

      window.googleTranslateElementInit = function () {
        new google.translate.TranslateElement(
          { pageLanguage: "en", includedLanguages: "en,hi", autoDisplay: false },
          "google_translate_element"
        );
        const sel = document.querySelector(".goog-te-combo");
        if (sel && getLang() === "hi") {
          sel.value = "hi";
          sel.dispatchEvent(new Event("change"));
        }
      };

      const s = document.createElement("script");
      s.src = "https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit";
      s.async = true;
      document.head.appendChild(s);
    }

    const select = document.querySelector(".goog-te-combo");
    if (select && select.value !== lang) {
      select.value = lang;
      select.dispatchEvent(new Event("change"));
    }
  }

  function ensureLangToggle() {
    const darkBtn = document.getElementById("darkToggle");
    if (!darkBtn || document.getElementById("langToggle")) return;
    const btn = document.createElement("button");
    btn.id = "langToggle";
    btn.type = "button";
    btn.className =
      "notranslate px-2.5 py-1.5 rounded-full bg-white text-slate-900 border border-amber-500/40 text-xs font-semibold";
    btn.addEventListener("click", () => {
      const next = getLang() === "en" ? "hi" : "en";
      try {
        localStorage.setItem("crpm_lang", next);
      } catch {}
      loadAndTriggerTranslate(next);
      runSync();
    });
    darkBtn.parentNode.insertBefore(btn, darkBtn);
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
        el.textContent = getLang() === "hi" ? "बाइबल क्विज़" : "Bible Quiz";
      }
    });
  }

  const DEVOTIONS = [
    {
      day: 1,
      scholar: "Charles H. Spurgeon",
      book: "Faith's Checkbook",
      title: "Grace Sufficient for Every Day",
      scriptureRef: "2 CORINTHIANS 12:9",
      quote: "My grace is sufficient for you, for my power is made perfect in weakness.",
      exposition: "Christ's grace meets us where our strength ends, turning dependence into a channel for His power.",
      doctrine: "Sustaining grace belongs to Christ alone, not human self-sufficiency.",
      application: "Bring your hardest task today to Christ before trying to force it alone.",
      prayer: "Lord, let Your grace carry me faithfully today. Amen.",
      authorBio: "Charles H. Spurgeon (1834–1892), pastor of the Metropolitan Tabernacle."
    },
    {
      day: 2,
      scholar: "John Calvin",
      book: "Institutes of the Christian Religion",
      title: "Knowledge of God and Ourselves",
      scriptureRef: "PSALM 139:1-6",
      quote: "O Lord, you have searched me and known me.",
      exposition: "True wisdom unites reverence for God's holiness with honest self-examination under Scripture.",
      doctrine: "Sound doctrine anchors the conscience in God's covenant care.",
      application: "Start today with Scripture before letting noise shape your priorities.",
      prayer: "Search my heart, O God, and lead me in Your truth. Amen.",
      authorBio: "John Calvin (1509–1564), Reformer in Geneva."
    }
  ];

  function renderEditorialDevotion() {
    const host = document.getElementById("appMain") || document.querySelector("main");
    if (!host || document.getElementById("crpm-editorial-devotion")) return;

    const now = new Date();
    const dayOfYear = Math.floor((now - new Date(now.getFullYear(), 0, 0)) / 86400000);
    const entry = DEVOTIONS[dayOfYear % DEVOTIONS.length];
    const slot = localStorage.getItem(SLOT_KEY) || (now.getHours() < 17 ? "morning" : "evening");
    const readKey = `${dayOfYear}-${slot}`;
    const readSet = new Set(JSON.parse(localStorage.getItem(READ_KEY) || "[]"));

    const wrap = document.createElement("section");
    wrap.id = "crpm-editorial-devotion";
    wrap.className = "notranslate my-4 rounded-2xl border border-amber-500/30 bg-[#fcfbf7] text-slate-900 p-5 space-y-3";
    wrap.innerHTML = `
      <div class="text-xs uppercase tracking-wider text-amber-700 font-bold">Day ${entry.day} • ${slot.toUpperCase()} • ${entry.book}</div>
      <h2 class="text-2xl font-serif font-semibold">${entry.title}</h2>
      <p class="italic text-sm text-slate-700">“${entry.quote}” — ${entry.scriptureRef}</p>
      <div class="flex flex-wrap gap-2">
        <button type="button" data-slot="morning" class="px-3 py-1 rounded-full border text-xs">Morning</button>
        <button type="button" data-slot="evening" class="px-3 py-1 rounded-full border text-xs">Evening</button>
        <button type="button" data-read class="px-3 py-1 rounded-full border text-xs">${readSet.has(readKey) ? "✓ Read" : "○ Mark Read"}</button>
      </div>
      <p class="text-sm leading-relaxed">${entry.exposition}</p>
      <p class="text-sm"><strong>Doctrine:</strong> ${entry.doctrine}</p>
      <p class="text-sm"><strong>Application:</strong> ${entry.application}</p>
      <p class="text-sm italic"><strong>Prayer:</strong> ${entry.prayer}</p>
      <p class="text-xs text-slate-600"><strong>Author:</strong> ${entry.authorBio}</p>
    `;

    wrap.querySelectorAll("[data-slot]").forEach((b) =>
      b.addEventListener("click", () => {
        localStorage.setItem(SLOT_KEY, b.dataset.slot);
        wrap.remove();
        renderEditorialDevotion();
      })
    );
    wrap.querySelector("[data-read]")?.addEventListener("click", () => {
      if (readSet.has(readKey)) readSet.delete(readKey);
      else readSet.add(readKey);
      localStorage.setItem(READ_KEY, JSON.stringify([...readSet]));
      wrap.remove();
      renderEditorialDevotion();
    });

    host.prepend(wrap);
  }

  let syncing = false;
  let timer = null;

  function runSync() {
    if (syncing) return;
    syncing = true;
    try {
      ensureLangToggle();
      mountAdminToggle();
      removeSevenDayPlan();
      renameBibleQuiz();
      applyRolePermissions();
      renderEditorialDevotion();
    } finally {
      syncing = false;
    }
  }

  function scheduleSync() {
    if (timer) return;
    timer = setTimeout(() => {
      timer = null;
      runSync();
    }, 150);
  }

  const obs = new MutationObserver(scheduleSync);
  const boot = () => {
    loadAndTriggerTranslate(getLang());
    runSync();
    if (document.body) obs.observe(document.body, { childList: true, subtree: true });
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();
