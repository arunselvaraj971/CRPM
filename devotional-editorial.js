(function () {
  const STORAGE_READ_KEY = "crpm_read_devotions_v1";
  const STORAGE_SLOT_KEY = "crpm_devotion_slot_v1";

  const DEVOTIONS = [
    {
      day: 1,
      slot: "morning",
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
      slot: "morning",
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
      slot: "morning",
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
      slot: "morning",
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
      slot: "morning",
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

  function injectStyles() {
    if (document.getElementById("crpm-editorial-devotion-style")) return;
    const style = document.createElement("style");
    style.id = "crpm-editorial-devotion-style";
    style.textContent = `
      #crpm-editorial-devotion { font-family: Georgia, "Times New Roman", serif; color: #1f2421; margin: 16px 0 24px; }
      #crpm-editorial-devotion .crpm-hero {
        position: relative; border-radius: 22px; overflow: hidden; min-height: 330px;
        background-size: cover; background-position: center; color: #fff;
        box-shadow: 0 12px 30px rgba(24, 24, 20, 0.14);
      }
      #crpm-editorial-devotion .crpm-hero::after {
        content: ""; position: inset: 0; position: absolute; inset: 0;
        background: linear-gradient(180deg, rgba(16,15,13,0.45) 0%, rgba(16,15,13,0.88) 100%);
      }
      #crpm-editorial-devotion .crpm-hero-inner { position: relative; z-index: 1; padding: 22px; display: flex; flex-direction: column; gap: 12px; }
      #crpm-editorial-devotion .crpm-badges { display: flex; flex-wrap: wrap; gap: 8px; font-family: system-ui, sans-serif; font-size: 11px; letter-spacing: 0.08em; text-transform: uppercase; }
      #crpm-editorial-devotion .crpm-badge { background: rgba(255,255,255,0.16); backdrop-filter: blur(6px); padding: 5px 10px; border-radius: 999px; }
      #crpm-editorial-devotion .crpm-hero h2 { margin: 0; font-size: 30px; line-height: 1.12; font-weight: 600; }
      #crpm-editorial-devotion .crpm-quote { margin: 0; font-style: italic; font-size: 16px; line-height: 1.5; color: #f5efe2; }
      #crpm-editorial-devotion .crpm-controls { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 6px; font-family: system-ui, sans-serif; }
      #crpm-editorial-devotion .crpm-btn {
        border: 1px solid rgba(255,255,255,0.28); background: rgba(255,255,255,0.14); color: #fff;
        padding: 8px 14px; border-radius: 999px; font-size: 13px; cursor: pointer;
      }
      #crpm-editorial-devotion .crpm-btn.is-active { background: #fff; color: #1b1d1b; font-weight: 600; }
      #crpm-editorial-devotion .crpm-sheet {
        margin-top: 14px; background: #fcfbf7; border: 1px solid #e7e2d6; border-radius: 22px;
        padding: 24px 22px; box-shadow: 0 6px 20px rgba(24, 24, 20, 0.05);
      }
      #crpm-editorial-devotion .crpm-kicker { font-family: system-ui, sans-serif; font-size: 11px; letter-spacing: 0.09em; text-transform: uppercase; color: #9a6b2f; font-weight: 700; }
      #crpm-editorial-devotion .crpm-sheet h3 { margin: 6px 0 12px; font-size: 26px; line-height: 1.2; font-weight: 600; }
      #crpm-editorial-devotion .crpm-section-title {
        display: flex; align-items: center; gap: 8px; margin: 20px 0 8px;
        font-size: 20px; font-weight: 600; color: #1f2421;
      }
      #crpm-editorial-devotion .crpm-section-title::before {
        content: ""; width: 4px; height: 20px; border-radius: 4px; background: #c58b38;
      }
      #crpm-editorial-devotion p { margin: 0 0 12px; font-size: 16px; line-height: 1.65; color: #2d322f; }
      #crpm-editorial-devotion .crpm-callout {
        background: #f4efe3; border-left: 4px solid #c58b38; border-radius: 12px; padding: 14px 16px; margin: 16px 0;
      }
      #crpm-editorial-devotion .crpm-prayer {
        background: #f7f6f2; border: 1px solid #e5e0d5; border-radius: 14px; padding: 16px; font-style: italic;
      }
      #crpm-editorial-devotion .crpm-author-box {
        margin-top: 14px; background: #f4efe3; border-radius: 18px; padding: 18px;
      }
    `;
    document.head.appendChild(style);
  }

  function getReadSet() {
    try {
      return new Set(JSON.parse(localStorage.getItem(STORAGE_READ_KEY) || "[]"));
    } catch {
      return new Set();
    }
  }

  function getActiveDevotion() {
    const savedSlot = localStorage.getItem(STORAGE_SLOT_KEY);
    const hour = new Date().getHours();
    const slot = savedSlot === "morning" || savedSlot === "evening" ? savedSlot : (hour < 17 ? "morning" : "evening");
    const now = new Date();
    const start = new Date(now.getFullYear(), 0, 0);
    const dayOfYear = Math.floor((now - start) / 86400000);
    const entry = DEVOTIONS[dayOfYear % DEVOTIONS.length];
    return { entry, slot, dayOfYear };
  }

  function hideLegacyDuplicateCard() {
    document.querySelectorAll("section, article, div").forEach((el) => {
      if (el.id === "crpm-editorial-devotion" || el.closest("#crpm-editorial-devotion")) return;
      const text = (el.textContent || "").trim();
      if (text.startsWith("Today's Reformed Devotion") && text.includes("Devotion Quiz:") && el.children.length <= 8) {
        el.style.display = "none";
      }
    });
  }

  function renderEditorialDevotion() {
    injectStyles();
    hideLegacyDuplicateCard();

    const host = document.getElementById("appMain") || document.querySelector("main") || document.body;
    if (!host) return;

    const { entry, slot, dayOfYear } = getActiveDevotion();
    const readSet = getReadSet();
    const readKey = `${dayOfYear}-${slot}`;
    const isRead = readSet.has(readKey);

    let container = document.getElementById("crpm-editorial-devotion");
    if (!container) {
      container = document.createElement("div");
      container.id = "crpm-editorial-devotion";
      host.prepend(container);
    }

    const expositionHtml = entry.exposition.map((para) => `<p>${para}</p>`).join("");

    container.innerHTML = `
      <div class="crpm-hero" style="background-image:url('${entry.heroImage}')">
        <div class="crpm-hero-inner">
          <div class="crpm-badges">
            <span class="crpm-badge">Day ${entry.day} • ${slot.toUpperCase()} Reading</span>
            <span class="crpm-badge">${entry.scholar}</span>
          </div>
          <h2>${entry.title}</h2>
          <p class="crpm-quote">“${entry.quote}” — ${entry.scriptureRef}</p>
          <div class="crpm-controls">
            <button type="button" class="crpm-btn ${slot === "morning" ? "is-active" : ""}" data-slot="morning">☀ Morning</button>
            <button type="button" class="crpm-btn ${slot === "evening" ? "is-active" : ""}" data-slot="evening">☾ Evening</button>
            <button type="button" class="crpm-btn" data-action="listen">🔊 Listen</button>
          </div>
        </div>
      </div>

      <article class="crpm-sheet">
        <div class="crpm-kicker">${entry.book}</div>
        <h3>${entry.scholar} on ${entry.scriptureRef}</h3>
        <button type="button" class="crpm-btn" data-action="mark-read" style="color:#1f2421;border-color:#d4cfc3;background:#fff;margin-bottom:8px;">
          ${isRead ? "✓ Read" : "○ Mark Read"}
        </button>

        <div class="crpm-section-title">Exposition of the Text</div>
        ${expositionHtml}

        <div class="crpm-section-title">Doctrinal Insight</div>
        <p>${entry.doctrine}</p>

        <div class="crpm-section-title">Pastoral Application</div>
        <p>${entry.application}</p>

        <div class="crpm-callout">
          <div class="crpm-kicker">Heart Reflection</div>
          <p style="margin:6px 0 0;">${entry.reflection}</p>
        </div>

        <div class="crpm-prayer">
          <div class="crpm-kicker">Guided Prayer</div>
          <p style="margin:6px 0 0;">“${entry.prayer}”</p>
        </div>
      </article>

      <aside class="crpm-author-box">
        <div class="crpm-kicker">About Today's Author</div>
        <h4 style="margin:6px 0 6px;font-size:20px;">${entry.scholar}</h4>
        <p style="margin:0;">${entry.authorBio}</p>
      </aside>
    `;

    container.querySelectorAll("[data-slot]").forEach((btn) => {
      btn.addEventListener("click", () => {
        localStorage.setItem(STORAGE_SLOT_KEY, btn.dataset.slot);
        renderEditorialDevotion();
      });
    });

    const markBtn = container.querySelector('[data-action="mark-read"]');
    if (markBtn) {
      markBtn.addEventListener("click", () => {
        const next = getReadSet();
        if (next.has(readKey)) next.delete(readKey);
        else next.add(readKey);
        localStorage.setItem(STORAGE_READ_KEY, JSON.stringify([...next]));
        renderEditorialDevotion();
      });
    }

    const listenBtn = container.querySelector('[data-action="listen"]');
    if (listenBtn && "speechSynthesis" in window) {
      listenBtn.addEventListener("click", () => {
        window.speechSynthesis.cancel();
        const utter = new SpeechSynthesisUtterance(
          `${entry.title} by ${entry.scholar}. ${entry.exposition.join(" ")} ${entry.prayer}`
        );
        window.speechSynthesis.speak(utter);
      });
    }
  }

  window.CRPM_RENDER_EDITORIAL_DEVOTION = renderEditorialDevotion;
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", renderEditorialDevotion);
  } else {
    renderEditorialDevotion();
  }
})();
