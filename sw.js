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

    // Devotion Quiz handlers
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

    // Unlimited Bible Quiz handlers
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
