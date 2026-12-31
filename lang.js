// CRPM All-in-One: Full Editorial Devotion, Full Hindi, Admin Lock (Jer29:11) & Prayer-Only Access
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
      langBtn: "EN → हिंदी",
      morning: "Morning",
      evening: "Evening",
      markRead: "Mark Read",
      read: "Read",
      exposition: "Exposition of the Text",
      doctrine: "Doctrinal Insight",
      application: "Pastoral Application",
      reflection: "Heart Reflection",
      prayer: "Guided Prayer",
      aboutAuthor: "About Today's Author",
      readingSuffix: "READING"
    },
    hi: {
      adminLogin: "एडमिन लॉगिन",
      adminOn: "एडमिन: चालू (लॉगआउट)",
      pinPrompt: "एडमिन पिन दर्ज करें:",
      pinWrong: "गलत एडमिन पिन।",
      langBtn: "हिंदी → EN",
      morning: "प्रातः",
      evening: "संध्या",
      markRead: "पढ़ा हुआ चिह्नित करें",
      read: "पढ़ा गया",
      exposition: "वचन की व्याख्या",
      doctrine: "सिद्धांतिक अंतर्दृष्टि",
      application: "आत्मिक प्रयोग",
      reflection: "हृदय का चिंतन",
      prayer: "निर्देशित प्रार्थना",
      aboutAuthor: "आज के लेखक के बारे में",
      readingSuffix: "पाठ"
    }
  };

  const DEVOTIONS = [
    {
      day: 1,
      scholar: { en: "Charles H. Spurgeon", hi: "चार्ल्स एच. स्पर्जन" },
      book: { en: "Faith's Checkbook (1892)", hi: "फेथ्स चेकबुक (1892)" },
      title: { en: "Grace Sufficient for Every Day", hi: "हर दिन के लिए पर्याप्त अनुग्रह" },
      scriptureRef: { en: "2 CORINTHIANS 12:9", hi: "2 कुरिन्थियों 12:9" },
      quote: {
        en: "My grace is sufficient for you, for my power is made perfect in weakness.",
        hi: "मेरा अनुग्रह तेरे लिए बहुत है, क्योंकि मेरी सामर्थ निर्बलता में सिद्ध होती है।"
      },
      heroImage: "https://images.unsplash.com/photo-1507842217343-583bb7270b66?auto=format&fit=crop&w=1200&q=80",
      exposition: {
        en: [
          "Paul does not ask for the thorn to be explained away in theory; Christ answers with the steady presence of enabling grace.",
          "When strength runs thin, human frailty exposes that sustaining power belongs to Christ alone."
        ],
        hi: [
          "पौलुस काँटे की केवल सैद्धांतिक व्याख्या नहीं माँगता; मसीह उसे समर्थ बनाने वाले अनुग्रह की निरंतर उपस्थिति देते हैं।",
          "जब हमारी शक्ति घटती है, तो हमारी निर्बलता यह प्रकट करती है कि थामे रखने वाली सामर्थ केवल मसीह की है।"
        ]
      },
      doctrine: {
        en: "Reformed theology guards the sovereignty of grace: even our endurance in trial is sustained by the ascended Savior.",
        hi: "रिफॉर्म्ड धर्मशास्त्र अनुग्रह की संप्रभुता की रक्षा करता है: परीक्षा में हमारा धीरज भी स्वर्गारोहित उद्धारकर्ता द्वारा सुरक्षित रहता है।"
      },
      application: {
        en: "Bring your heaviest task or worry to Christ before trying to carry it by sheer willpower.",
        hi: "केवल अपनी इच्छाशक्ति से बोझ उठाने के बजाय सबसे कठिन कार्य या चिंता को मसीह के सामने रखें।"
      },
      reflection: {
        en: "Where am I trying to prove my own strength instead of trusting Christ?",
        hi: "मसीह पर भरोसा करने के बजाय मैं कहाँ अपनी ही सामर्थ सिद्ध करने का प्रयास कर रहा हूँ?"
      },
      prayer: {
        en: "Lord Jesus, when my strength fails, let Your power rest upon me in quiet trust. Amen.",
        hi: "प्रभु यीशु, जब मेरी सामर्थ घट जाए, तो शांत भरोसे के साथ अपनी सामर्थ मुझ पर ठहराए रखें। आमीन।"
      },
      authorBio: {
        en: "Charles Haddon Spurgeon (1834–1892) pastored the Metropolitan Tabernacle in London.",
        hi: "चार्ल्स हैडन स्पर्जन (1834–1892) लंदन के मेट्रोपॉलिटन टैबरनेकल के पास्टर थे।"
      }
    },
    {
      day: 2,
      scholar: { en: "John Calvin", hi: "जॉन कैल्विन" },
      book: { en: "Institutes of the Christian Religion", hi: "ईसाई धर्म के सिद्धांत" },
      title: { en: "Knowledge of God and Ourselves", hi: "परमेश्वर का ज्ञान और स्वयं का ज्ञान" },
      scriptureRef: { en: "PSALM 139:1-6", hi: "भजन संहिता 139:1-6" },
      quote: {
        en: "O Lord, you have searched me and known me.",
        hi: "हे यहोवा, तू ने मुझे जाँच लिया और पहचाना है।"
      },
      heroImage: "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?auto=format&fit=crop&w=1200&q=80",
      exposition: {
        en: [
          "True wisdom unites reverence for God's holiness with honest self-examination under Scripture.",
          "David finds comfort—not terror—in being thoroughly known by the covenant Lord."
        ],
        hi: [
          "सच्चा ज्ञान परमेश्वर की पवित्रता के भय और वचन के अधीन ईमानदार आत्म-परीक्षण को जोड़ता है।",
          "दाऊद वाचा के परमेश्वर द्वारा पूरी तरह जाने जाने में भय नहीं, बल्कि शांति पाता है।"
        ]
      },
      doctrine: {
        en: "Sound doctrine anchors the conscience in God's fatherly care rather than empty speculation.",
        hi: "स्वस्थ शिक्षा अंतरात्मा को व्यर्थ कल्पना के बजाय परमेश्वर के पितृवत् संरक्षण में स्थिर करती है।"
      },
      application: {
        en: "Start today with Scripture before notifications or noise set your priorities.",
        hi: "सूचनाओं या शोर से प्राथमिकताएँ तय होने से पहले आज की शुरुआत वचन से करें।"
      },
      reflection: {
        en: "Does my view of God produce humility, reverence, and trust?",
        hi: "क्या परमेश्वर के प्रति मेरी समझ नम्रता, श्रद्धा और भरोसा उत्पन्न करती है?"
      },
      prayer: {
        en: "Search my heart, O God, and lead me in Your everlasting grace. Amen.",
        hi: "हे परमेश्वर, मेरे हृदय को जाँच और मुझे अपने सनातन अनुग्रह के मार्ग में चला। आमीन।"
      },
      authorBio: {
        en: "John Calvin (1509–1564) was a Reformer in Geneva whose Institutes shaped Reformed worship.",
        hi: "जॉन कैल्विन (1509–1564) जिनेवा के सुधारक थे जिनकी रचनाओं ने रिफॉर्म्ड आराधना को गढ़ा।"
      }
    }
  ];

  function getLang() {
    try {
      return localStorage.getItem("crpm_lang") === "hi" ? "hi" : "en";
    } catch {
      return "en";
    }
  }

  function t(key) {
    const lang = getLang();
    return (I18N[lang] && I18N[lang][key]) || I18N.en[key];
  }

  function pick(obj) {
    if (!obj) return "";
    const lang = getLang();
    return obj[lang] || obj.en || "";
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
      scope?.id,
      scope?.getAttribute("data-tab")
    ].filter(Boolean).join(" ").toLowerCase();
    if (hay.includes("prayer")) return true;
    const txt = (el.textContent || "").toLowerCase();
    return txt.includes("prayer request") || txt.includes("प्रार्थना");
  }

  function applyRolePermissions() {
    const admin = isAdmin();
    document.querySelectorAll("[data-addslot], [data-delphoto], [data-delpr], [data-ans], [data-admin-only], input[type='file']").forEach((el) => {
      if (el.id === "crpm-admin-toggle" || isPrayerScope(el)) return;
      el.classList.toggle("hidden", !admin);
      if ("disabled" in el) el.disabled = !admin;
    });

    document.querySelectorAll("button, a, label, [role='button']").forEach((el) => {
      if (el.id === "crpm-admin-toggle" || el.id === "langToggle" || el.closest("#crpm-editorial-devotion")) return;
      if (isPrayerScope(el)) {
        el.classList.remove("hidden");
        if ("disabled" in el) el.disabled = false;
        return;
      }
      const txt = (el.textContent || "").trim().toLowerCase();
      const restricted = [
        "add photo", "upload or paste link", "remove", "delete",
        "add devotion", "add upcoming event", "add event", "add announcement", "add calendar",
        "फ़ोटो जोड़ें", "घोषणा जोड़ें", "कैलेंडर जोड़ें"
      ].some((p) => txt === p || txt.includes(p));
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
    btn.className = "notranslate px-3 py-1.5 rounded-full text-xs font-semibold border border-amber-500/60 bg-slate-900 text-amber-300 shadow";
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
    if (!document.getElementById("crpm-editorial-style")) {
      const style = document.createElement("style");
      style.id = "crpm-editorial-style";
      style.textContent = `
        html[lang="hi"] body, html[lang="hi"] #crpm-editorial-devotion {
          font-family: "Noto Sans Devanagari", Georgia, serif;
        }
        .goog-te-banner-frame, .skiptranslate > iframe, #goog-gt-tt { display: none !important; }
        body { top: 0 !important; }
        #google_translate_element { display: none !important; }
        #crpm-editorial-devotion { margin: 16px 0 24px; color: #1f2421; }
        .crpm-hero {
          position: relative; border-radius: 22px; overflow: hidden; min-height: 310px;
          background-size: cover; background-position: center; color: #fff;
          box-shadow: 0 12px 30px rgba(24,24,20,0.16);
        }
        .crpm-hero::after {
          content: ""; position: absolute; inset: 0;
          background: linear-gradient(180deg, rgba(16,15,13,0.45) 0%, rgba(16,15,13,0.9) 100%);
        }
        .crpm-hero-inner { position: relative; z-index: 1; padding: 24px; display: flex; flex-direction: column; gap: 12px; }
        .crpm-pill-row { display: flex; flex-wrap: wrap; gap: 8px; }
        .crpm-pill { background: rgba(255,255,255,0.18); padding: 5px 11px; border-radius: 999px; font-size: 11px; letter-spacing: 0.06em; }
        .crpm-hero h2 { margin: 0; font-size: 32px; line-height: 1.15; font-weight: 600; }
        .crpm-quote { margin: 0; font-style: italic; font-size: 16px; color: #f6efe2; }
        .crpm-controls { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 4px; }
        .crpm-btn { border: 1px solid rgba(255,255,255,0.32); background: rgba(255,255,255,0.14); color: #fff; padding: 7px 14px; border-radius: 999px; font-size: 13px; cursor: pointer; }
        .crpm-btn.active { background: #fff; color: #1a1c19; font-weight: 600; }
        .crpm-sheet { margin-top: 14px; background: #fcfbf7; border: 1px solid #e7e2d6; border-radius: 22px; padding: 24px 22px; }
        .crpm-kicker { font-size: 11px; letter-spacing: 0.08em; text-transform: uppercase; color: #9a6b2f; font-weight: 700; }
        .crpm-sec { display: flex; align-items: center; gap: 8px; margin: 20px 0 8px; font-size: 20px; font-weight: 600; }
        .crpm-sec::before { content: ""; width: 4px; height: 20px; border-radius: 4px; background: #c58b38; }
        .crpm-sheet p { margin: 0 0 12px; font-size: 16px; line-height: 1.7; color: #2b302c; }
        .crpm-box { background: #f4efe3; border-left: 4px solid #c58b38; border-radius: 12px; padding: 14px 16px; margin: 14px 0; }
        .crpm-prayer { background: #f7f6f2; border: 1px solid #e5e0d5; border-radius: 14px; padding: 16px; font-style: italic; }
        .crpm-author { margin-top: 14px; background: #f4efe3; border-radius: 18px; padding: 18px; }
      `;
      document.head.appendChild(style);
    }
  }

  function setGoogleTranslateCookie(lang) {
    const val = lang === "hi" ? "/en/hi" : "/en/en";
    document.cookie = "googtrans=" + val + ";path=/";
    if (location.hostname) document.cookie = "googtrans=" + val + ";path=/;domain=" + location.hostname;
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
        new google.translate.TranslateElement({ pageLanguage: "en", includedLanguages: "en,hi", autoDisplay: false }, "google_translate_element");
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
    const sel = document.querySelector(".goog-te-combo");
    if (sel && sel.value !== lang) {
      sel.value = lang;
      sel.dispatchEvent(new Event("change"));
    }
  }

  function ensureLangToggle() {
    const darkBtn = document.getElementById("darkToggle");
    if (!darkBtn || document.getElementById("langToggle")) return;
    const btn = document.createElement("button");
    btn.id = "langToggle";
    btn.type = "button";
    btn.className = "notranslate px-2.5 py-1.5 rounded-full bg-white text-slate-900 border border-amber-500/40 text-xs font-semibold";
    btn.addEventListener("click", () => {
      const next = getLang() === "en" ? "hi" : "en";
      try { localStorage.setItem("crpm_lang", next); } catch {}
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

  function renderEditorialDevotion() {
    const host = document.getElementById("appMain") || document.querySelector("main");
    if (!host) return;

    const lang = getLang();
    const now = new Date();
    const dayOfYear = Math.floor((now - new Date(now.getFullYear(), 0, 0)) / 86400000);
    const entry = DEVOTIONS[dayOfYear % DEVOTIONS.length];
    const slot = localStorage.getItem(SLOT_KEY) || (now.getHours() < 17 ? "morning" : "evening");
    const readKey = `${dayOfYear}-${slot}`;
    const readSet = new Set(JSON.parse(localStorage.getItem(READ_KEY) || "[]"));

    let wrap = document.getElementById("crpm-editorial-devotion");
    if (!wrap) {
      wrap = document.createElement("section");
      wrap.id = "crpm-editorial-devotion";
      wrap.className = "notranslate";
      host.prepend(wrap);
    }

    const paras = (entry.exposition[lang] || entry.exposition.en).map((p) => `<p>${p}</p>`).join("");
    const slotLabel = slot === "morning" ? t("morning") : t("evening");

    wrap.innerHTML = `
      <div class="crpm-hero" style="background-image:url('${entry.heroImage}')">
        <div class="crpm-hero-inner">
          <div class="crpm-pill-row">
            <span class="crpm-pill">${lang === "hi" ? `दिन ${entry.day}` : `DAY ${entry.day}`} • ${slotLabel.toUpperCase()} ${t("readingSuffix")}</span>
            <span class="crpm-pill">${pick(entry.scholar)}</span>
          </div>
          <h2>${pick(entry.title)}</h2>
          <p class="crpm-quote">“${pick(entry.quote)}” — ${pick(entry.scriptureRef)}</p>
          <div class="crpm-controls">
            <button type="button" data-slot="morning" class="crpm-btn ${slot === "morning" ? "active" : ""}">☀ ${t("morning")}</button>
            <button type="button" data-slot="evening" class="crpm-btn ${slot === "evening" ? "active" : ""}">☾ ${t("evening")}</button>
          </div>
        </div>
      </div>

      <article class="crpm-sheet">
        <div class="crpm-kicker">${pick(entry.book)}</div>
        <h3 style="margin:6px 0 12px;font-size:26px;">${pick(entry.scholar)} — ${pick(entry.scriptureRef)}</h3>
        <button type="button" data-read class="crpm-btn" style="color:#1f2421;border-color:#d4cfc3;background:#fff;margin-bottom:8px;">
          ${readSet.has(readKey) ? `✓ ${t("read")}` : `○ ${t("markRead")}`}
        </button>

        <div class="crpm-sec">${t("exposition")}</div>
        ${paras}

        <div class="crpm-sec">${t("doctrine")}</div>
        <p>${pick(entry.doctrine)}</p>

        <div class="crpm-sec">${t("application")}</div>
        <p>${pick(entry.application)}</p>

        <div class="crpm-box">
          <div class="crpm-kicker">${t("reflection")}</div>
          <p style="margin:6px 0 0;">${pick(entry.reflection)}</p>
        </div>

        <div class="crpm-prayer">
          <div class="crpm-kicker">${t("prayer")}</div>
          <p style="margin:6px 0 0;">“${pick(entry.prayer)}”</p>
        </div>
      </article>

      <aside class="crpm-author">
        <div class="crpm-kicker">${t("aboutAuthor")}</div>
        <h4 style="margin:6px 0 6px;font-size:20px;">${pick(entry.scholar)}</h4>
        <p style="margin:0;">${pick(entry.authorBio)}</p>
      </aside>
    `;

    wrap.querySelectorAll("[data-slot]").forEach((b) =>
      b.addEventListener("click", () => {
        localStorage.setItem(SLOT_KEY, b.dataset.slot);
        renderEditorialDevotion();
      })
    );
    wrap.querySelector("[data-read]")?.addEventListener("click", () => {
      if (readSet.has(readKey)) readSet.delete(readKey);
      else readSet.add(readKey);
      localStorage.setItem(READ_KEY, JSON.stringify([...readSet]));
      renderEditorialDevotion();
    });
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
