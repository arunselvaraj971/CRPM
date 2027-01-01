// CRPM All-in-One: Safe Mount (No Loop), Full-Length Devotions, EN/HI Transcript + Audio, Whole-Page Hindi, Gmail 1st-Time Gate + Admin Email/Password Lock
(function () {
  const ADMIN_PIN = "Jer29:11";
  const ADMIN_EMAIL = "admin@crpm.org"; // Replace with your admin Gmail
  const ADMIN_PASSWORD = ""; // Optional local fallback; prefer window.CRPM_AUTH_VERIFY (Firebase)
  const GOOGLE_CLIENT_ID = ""; // Optional: Google OAuth Client ID for GIS sign-in

  const ADMIN_KEY = "crpm_is_admin";
  const ADMIN_USER_KEY = "crpm_admin_user";
  const GMAIL_VERIFIED_KEY = "crpm_gmail_verified_v1";
  const READ_KEY = "crpm_read_devotions_v1";
  const SLOT_KEY = "crpm_devotion_slot_v1";
  const LANG_KEY = "crpm_lang";
  const DEVOTIONS_JSON_URL = "./devotions-365.json";

  const I18N = {
    en: {
      adminLogin: "Admin Login",
      adminOn: "Admin: ON (Logout)",
      langBtn: "EN -> हिंदी",
      morning: "Morning",
      evening: "Evening",
      listen: "Listen",
      stopListen: "Stop",
      transcript: "Full Transcript",
      hideTranscript: "Hide Transcript",
      copyTranscript: "Copy Transcript",
      copied: "Copied",
      practiceCatechism: "Practice Catechism",
      markRead: "Mark Read",
      read: "Read",
      exposition: "Exposition of the Text",
      doctrine: "Doctrinal Insight",
      application: "Pastoral Application",
      reflection: "Heart Reflection",
      prayer: "Guided Prayer",
      aboutAuthor: "About Today's Author",
      readingSuffix: "READING",
      onWord: "on",
      gmailGateTitle: "First-Time Gmail Verification",
      gmailGateDesc: "Verify your Gmail once to unlock CRPM on this device.",
      gmailContinue: "Verify & Continue",
      gmailInvalid: "Please enter a valid @gmail.com address.",
      adminModalTitle: "Admin Sign In",
      adminEmailLabel: "Admin Gmail",
      adminPassLabel: "Password or PIN",
      adminSubmit: "Sign In",
      adminCancel: "Cancel",
      adminInvalid: "Invalid email, password, or PIN."
    },
    hi: {
      adminLogin: "एडमिन लॉगिन",
      adminOn: "एडमिन: चालू (लॉगआउट)",
      langBtn: "हिंदी -> EN",
      morning: "प्रातः",
      evening: "संध्या",
      listen: "सुनें",
      stopListen: "रोकें",
      transcript: "पूरा transcript (पाठ)",
      hideTranscript: "पाठ छिपाएँ",
      copyTranscript: "पाठ कॉपी करें",
      copied: "कॉपी हो गया",
      practiceCatechism: "धर्मशिक्षा अभ्यास",
      markRead: "पढ़ा हुआ चिह्नित करें",
      read: "पढ़ा गया",
      exposition: "वचन की व्याख्या",
      doctrine: "सिद्धांतिक अंतर्दृष्टि",
      application: "आत्मिक प्रयोग",
      reflection: "हृदय का चिंतन",
      prayer: "निर्देशित प्रार्थना",
      aboutAuthor: "आज के लेखक के बारे में",
      readingSuffix: "पाठ",
      onWord: "पर",
      gmailGateTitle: "पहली बार Gmail सत्यापन",
      gmailGateDesc: "इस डिवाइस पर CRPM खोलने के लिए एक बार अपना Gmail सत्यापित करें।",
      gmailContinue: "सत्यापित करें और आगे बढ़ें",
      gmailInvalid: "कृपया मान्य @gmail.com पता दर्ज करें।",
      adminModalTitle: "एडमिन साइन इन",
      adminEmailLabel: "एडमिन Gmail",
      adminPassLabel: "पासवर्ड या पिन",
      adminSubmit: "साइन इन",
      adminCancel: "रद्द करें",
      adminInvalid: "अमान्य ईमेल, पासवर्ड या पिन।"
    }
  };

  const UI_HI_MAP = {
    "Devotional": "भक्ति-वचन",
    "CPMR": "सीपीएमआर",
    "CRPM": "सीआरपीएम",
    "Reformed Library": "रिफॉर्म्ड पुस्तकालय",
    "Catechism": "धर्मशिक्षा",
    "Quizzes": "क्विज़",
    "Install App": "ऐप इंस्टॉल करें",
    "Sola Room": "सोला रूम",
    "Announcements": "घोषणाएँ",
    "Calendar": "कैलेंडर",
    "Upcoming Church Events": "आगामी कलीसिया कार्यक्रम",
    "Prayers": "प्रार्थनाएँ",
    "Prayer Requests": "प्रार्थना निवेदन",
    "Submit Prayer": "प्रार्थना भेजें",
    "Submit Prayer Request": "प्रार्थना निवेदन भेजें",
    "Church Photo Gallery": "कलीसिया फोटो गैलरी",
    "Add Photo": "फ़ोटो जोड़ें",
    "Upload or Paste Link": "अपलोड करें या लिंक पेस्ट करें",
    "Remove": "हटाएँ",
    "Delete": "मिटाएँ",
    "Edit": "संपादित करें",
    "Save": "सहेजें",
    "Cancel": "रद्द करें",
    "Add Announcement": "घोषणा जोड़ें",
    "Add Event": "कार्यक्रम जोड़ें",
    "Add Upcoming Event": "आगामी कार्यक्रम जोड़ें",
    "Add Calendar": "कैलेंडर जोड़ें",
    "Add Devotion": "भक्ति-वचन जोड़ें",
    "Bible Quiz": "बाइबल क्विज़",
    "Unlimited Bible Quiz": "बाइबल क्विज़",
    "Score": "स्कोर",
    "Next Question": "अगला प्रश्न",
    "Submit": "जमा करें",
    "Search": "खोजें",
    "Home": "होम",
    "Close": "बंद करें",
    "Morning": "प्रातः",
    "Evening": "संध्या",
    "Listen": "सुनें",
    "Practice Catechism": "धर्मशिक्षा अभ्यास",
    "Mark Read": "पढ़ा हुआ चिह्नित करें",
    "Read": "पढ़ा गया",
    "Exposition of the Text": "वचन की व्याख्या",
    "Doctrinal Insight": "सिद्धांतिक अंतर्दृष्टि",
    "Pastoral Application": "आत्मिक प्रयोग",
    "Heart Reflection": "हृदय का चिंतन",
    "Guided Prayer": "निर्देशित प्रार्थना",
    "About Today's Author": "आज के लेखक के बारे में",
    "Features historic public-domain Reformed classics. Notes & church schedules save locally in your browser.":
      "ऐतिहासिक सार्वजनिक-डोमेन रिफॉर्म्ड ग्रंथों की विशेषताएँ। नोट्स और कलीसिया कार्यक्रम आपके ब्राउज़र में स्थानीय रूप से सहेजे जाते हैं।"
  };

  const UI_EN_MAP = Object.fromEntries(Object.entries(UI_HI_MAP).map(([en, hi]) => [hi, en]));

  const FULL_DEVOTIONS = [
    {
      day: 4,
      slot: "morning",
      scholar: { en: "Jonathan Edwards", hi: "जोनाथन एडवर्ड्स" },
      book: {
        en: "RELIGIOUS AFFECTIONS (1746, THEMATIC EXPOSITION)",
        hi: "रिलीजियस अफेक्शन्स (1746, विषयगत व्याख्या)"
      },
      title: { en: "True Affections for Christ", hi: "मसीह के प्रति सच्चे आत्मिक भाव" },
      scriptureRef: { en: "1 PETER 1:8", hi: "1 पतरस 1:8" },
      quote: {
        en: "Though you have not seen him, you love him... you rejoice with joy that is inexpressible.",
        hi: "यद्यपि तुम ने उसका दर्शन नहीं किया, तौभी उससे प्रेम रखते हो... और अवर्णनीय और महिमा से भरा आनन्द मनाते हो।"
      },
      heroImage: "https://images.unsplash.com/photo-1507842217343-583bb7270b66?auto=format&fit=crop&w=1200&q=80",
      exposition: {
        en: [
          "Peter writes to scattered believers enduring social hardship and fiery trials. Though none of them had walked beside Jesus in Galilee or touched His risen hands, their faith produced two unmistakable fruits: genuine love for an unseen Savior and a steady, glowing joy that circumstances could neither fabricate nor destroy.",
          "Notice that Scripture does not treat Christian devotion as a fragile memory of past sight. Rather, the Spirit unites believers to the exalted Christ so deeply that His beauty captivates the mind, steadies the conscience, and keeps hope alive under opposition."
        ],
        hi: [
          "पतरस उन तितर-बितर विश्वासियों को लिखता है जो सामाजिक कठिनाइयों और अग्निमय परीक्षाओं को सह रहे हैं। यद्यपि उनमें से किसी ने गलील में यीशु के साथ नहीं चला था या उनके पुनरुत्थित हाथों को नहीं छुआ था, फिर भी उनके विश्वास ने दो स्पष्ट फल उत्पन्न किए: एक अनदेखे उद्धारकर्ता के प्रति सच्चा प्रेम और एक स्थिर, चमकता हुआ आनन्द जिसे परिस्थितियाँ न तो बना सकती हैं और न ही नष्ट कर सकती हैं।",
          "ध्यान दें कि धर्मशास्त्र मसीही भक्ति को अतीत के दर्शन की केवल एक नाज़ुक स्मृति नहीं मानता। इसके बजाय, आत्मा विश्वासियों को महिमामय मसीह से इतनी गहराई से जोड़ता है कि उनकी सुंदरता मन को बाँध लेती है, अंतरात्मा को स्थिर करती है, और विरोध के बीच भी आशा को जीवित रखती है।"
        ]
      },
      doctrine: {
        en: "During the First Great Awakening, Jonathan Edwards warned against two opposite errors: dry intellectualism that knows doctrines without loving Christ, and shallow emotionalism that chases excitement without lasting fruit. Edwards argued that true religion consists largely in 'holy affections'—mind and heart united in admiring, trusting, and cherishing the supreme beauty of God's holiness and grace.",
        hi: "प्रथम महान जागृति के दौरान, जोनाथन एडवर्ड्स ने दो विपरीत भूलों के प्रति चेतावनी दी: सूखी बौद्धिकता जो मसीह से प्रेम किए बिना सिद्धांतों को जानती है, और उथली भावुकता जो स्थायी फल के बिना उत्तेजना के पीछे भागती है। एडवर्ड्स ने तर्क दिया कि सच्चा धर्म मुख्य रूप से 'पवित्र आत्मिक भावों' में निहित है—परमेश्वर की पवित्रता और अनुग्रह की सर्वोच्च सुंदरता की प्रशंसा, उस पर भरोसा और उसे संजोने में मन और हृदय का एक होना।"
      },
      application: {
        en: "Before rushing into notifications and errands this morning, linger over a single attribute of Jesus—His patience, His courage on the cross, His faithful intercession. Ask God to warm your heart with fresh gratitude so that today's obedience flows from delight rather than cold duty.",
        hi: "आज सुबह सूचनाओं और कामों में दौड़ने से पहले, यीशु के एक ही गुण पर ठहरें—उनका धीरज, क्रूस पर उनका साहस, उनकी विश्वासयोग्य मध्यस्थता। परमेश्वर से प्रार्थना करें कि वह आपके हृदय को नए धन्यवाद से भर दे ताकि आज की आज्ञाकारिता रूखे कर्तव्य के बजाय आनन्द से निकले।"
      },
      reflection: {
        en: "What truth about Christ's beauty or mercy can you meditate on until duty turns into sincere delight today?",
        hi: "मसीह की सुंदरता या दया के किस सत्य पर आप आज मनन कर सकते हैं जब तक कि कर्तव्य सच्चे आनन्द में न बदल जाए?"
      },
      prayer: {
        en: "Lord of Glory, guard my soul from both cold routine and fleeting emotion. Kindle steady, enduring love for You within my heart. Amen.",
        hi: "हे महिमा के प्रभु, मेरे प्राण को रूखी दिनचर्या और क्षणिक भावना दोनों से बचाए रख। मेरे हृदय में तेरे प्रति स्थिर और स्थायी प्रेम प्रज्वलित कर। आमीन।"
      },
      authorBio: {
        en: "Jonathan Edwards (1703–1758) was a Reformed pastor, theologian, and leader of the First Great Awakening, best known for Religious Affections (1746).",
        hi: "जोनाथन एडवर्ड्स (1703–1758) एक रिफॉर्म्ड पास्टर, धर्मशास्त्री और प्रथम महान जागृति के अगुआ थे, जो 'रिलीजियस अफेक्शन्स' (1746) के लिए प्रसिद्ध हैं।"
      }
    },
    {
      day: 1,
      slot: "morning",
      scholar: { en: "Charles H. Spurgeon", hi: "चार्ल्स एच. स्पर्जन" },
      book: { en: "FAITH'S CHECKBOOK (1892)", hi: "फेथ्स चेकबुक (1892)" },
      title: { en: "Grace Sufficient for Every Day", hi: "हर दिन के लिए पर्याप्त अनुग्रह" },
      scriptureRef: { en: "2 CORINTHIANS 12:9", hi: "2 कुरिन्थियों 12:9" },
      quote: {
        en: "My grace is sufficient for you, for my power is made perfect in weakness.",
        hi: "मेरा अनुग्रह तेरे लिए बहुत है, क्योंकि मेरी सामर्थ निर्बलता में सिद्ध होती है।"
      },
      heroImage: "https://images.unsplash.com/photo-1507842217343-583bb7270b66?auto=format&fit=crop&w=1200&q=80",
      exposition: {
        en: [
          "Paul does not ask for the thorn to be explained away in theory; he asks for it to be removed. Yet Christ answers with something far richer than immediate relief: the steady presence of enabling grace.",
          "When strength runs thin, believers often assume ministry or obedience must pause. Scripture reverses that logic—human frailty exposes that sustaining power belongs to Christ alone."
        ],
        hi: [
          "पौलुस काँटे की केवल सैद्धांतिक व्याख्या नहीं माँगता; मसीह उसे समर्थ बनाने वाले अनुग्रह की निरंतर उपस्थिति देते हैं।",
          "जब हमारी शक्ति घटती है, तो विश्वासी अक्सर सोचते हैं कि सेवा या आज्ञाकारिता रुक जानी चाहिए। शास्त्र इस तर्क को पलट देता है—मानव निर्बलता यह दिखाती है कि थामे रखने वाली सामर्थ केवल मसीह की है।"
        ]
      },
      doctrine: {
        en: "Reformed theology insists on the monarchic character of grace: justification and sanctification are not co-authored by human merit. Even our capacity to endure affliction is a gift preserved by the ascended Savior.",
        hi: "रिफॉर्म्ड धर्मशास्त्र अनुग्रह की संप्रभुता पर ज़ोर देता है: धार्मिकता और पवित्रीकरण मानव योग्यता से नहीं बनते। क्लेश सहने की हमारी क्षमता भी स्वर्गारोहित उद्धारकर्ता द्वारा सुरक्षित एक उपहार है।"
      },
      application: {
        en: "Name the exact bottleneck or anxiety pressing on you before opening messages today. Bring that limitation explicitly to Christ instead of pretending you are self-sufficient.",
        hi: "आज संदेश खोलने से पहले उस बाधा या चिंता का स्पष्ट नाम लें जो आप पर दबाव डाल रही है। आत्मनिर्भर होने का दिखावा करने के बजाय उस सीमा को मसीह के सामने रखें।"
      },
      reflection: {
        en: "Where am I trying to prove my own strength instead of leaning on Christ's sufficiency?",
        hi: "मसीह की पर्याप्तता पर टिकने के बजाय मैं कहाँ अपनी ही सामर्थ सिद्ध करने का प्रयास कर रहा हूँ?"
      },
      prayer: {
        en: "Lord Jesus, when my strength fails, let Your power rest upon me in quiet trust and steady obedience. Amen.",
        hi: "प्रभु यीशु, जब मेरी सामर्थ घट जाए, तो शांत भरोसे और स्थिर आज्ञाकारिता के साथ अपनी सामर्थ मुझ पर ठहराए रखें। आमीन।"
      },
      authorBio: {
        en: "Charles Haddon Spurgeon (1834–1892) pastored the Metropolitan Tabernacle in London and authored Faith's Checkbook.",
        hi: "चार्ल्स हैडन स्पर्जन (1834–1892) लंदन के मेट्रोपॉलिटन टैबरनेकल के पास्टर थे और 'फेथ्स चेकबुक' के लेखक हैं।"
      }
    },
    {
      day: 1,
      slot: "evening",
      scholar: { en: "John Calvin", hi: "जॉन कैल्विन" },
      book: { en: "INSTITUTES OF THE CHRISTIAN RELIGION", hi: "ईसाई धर्म के सिद्धांत" },
      title: { en: "Resting in Covenant Care", hi: "वाचा की देखभाल में विश्राम" },
      scriptureRef: { en: "PSALM 4:8", hi: "भजन संहिता 4:8" },
      quote: {
        en: "In peace I will both lie down and sleep, for you alone, O Lord, make me dwell in safety.",
        hi: "मैं शान्ति से लेटूँगा और सो जाऊँगा, क्योंकि हे यहोवा, केवल तू ही मुझे एकान्त में सुरक्षित रखता है।"
      },
      heroImage: "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?auto=format&fit=crop&w=1200&q=80",
      exposition: {
        en: [
          "Evening exposes every unfinished task and unresolved concern. David lays down both his achievements and his anxieties because sleep is an act of confession: God governs the world while we rest.",
          "True peace at night does not come from pretending today was spotless, but from trusting the Mediator whose mercy covers our shortcomings."
        ],
        hi: [
          "संध्या हर अधूरे कार्य और अनसुलझी चिंता को सामने ले आती है। दाऊद अपनी उपलब्धियों और चिंताओं दोनों को छोड़ देता है क्योंकि विश्राम एक अंगीकार है: जब हम सोते हैं, परमेश्वर संसार को संभालते हैं।",
          "रात की सच्ची शांति इस दिखावे से नहीं आती कि आज सब त्रुटिहीन था, बल्कि उस मध्यस्थ पर भरोसे से आती है जिसकी दया हमारी कमियों को ढँकती है।"
        ]
      },
      doctrine: {
        en: "Providence in Reformed confession is not passive foreknowledge, but the active, wise, and fatherly preservation of God over His church and creation.",
        hi: "रिफॉर्म्ड विश्वास में परमेश्वर की व्यवस्था केवल निष्क्रिय पूर्वज्ञान नहीं, बल्कि अपनी कलीसिया और सृष्टि पर परमेश्वर का सक्रिय और पितृवत् संरक्षण है।"
      },
      application: {
        en: "Close your day with three specific thanksgivings and one honest confession of grace before turning out the light.",
        hi: "बत्ती बुझाने से पहले तीन विशेष धन्यवादों और अनुग्रह के एक ईमानदार अंगीकार के साथ अपना दिन समाप्त करें।"
      },
      reflection: {
        en: "What unfinished burden from today can I place into God's hands tonight?",
        hi: "आज के किस अधूरे बोझ को मैं आज रात परमेश्वर के हाथों में सौंप सकता हूँ?"
      },
      prayer: {
        en: "Father, guard my household and quiet my mind in Your covenant peace through this night. Amen.",
        hi: "पिता, इस रात मेरे परिवार की रक्षा करें और मेरे मन को अपनी वाचा की शांति में स्थिर करें। आमीन।"
      },
      authorBio: {
        en: "John Calvin (1509–1564) was a Reformer in Geneva whose Institutes shaped Reformed worship and doctrine.",
        hi: "जॉन कैल्विन (1509–1564) जिनेवा के सुधारक थे जिनकी रचनाओं ने रिफॉर्म्ड आराधना और सिद्धांत को गढ़ा।"
      }
    }
  ];

  let devotionsCache = null;
  let devotionsFetchStarted = false;
  let transcriptOpen = false;
  let speaking = false;
  let syncing = false;
  let timer = null;
  let obs = null;

  function getDayOfYear(date = new Date()) {
    const start = new Date(date.getFullYear(), 0, 0);
    return Math.min(365, Math.max(1, Math.floor((date - start) / 86400000)));
  }

  function getDefaultSlot(date = new Date()) {
    return date.getHours() < 17 ? "morning" : "evening";
  }

  function getLang() {
    try {
      const saved = localStorage.getItem(LANG_KEY);
      return saved === "en" || saved === "hi" ? saved : "hi";
    } catch {
      return "hi";
    }
  }

  function t(key) {
    const lang = getLang();
    return (I18N[lang] && I18N[lang][key]) || I18N.en[key];
  }

  function pick(obj, forceLang) {
    if (!obj) return "";
    if (typeof obj === "string") return obj;
    const lang = forceLang || getLang();
    return obj[lang] || obj.en || obj.hi || "";
  }

  function isAdmin() {
    return localStorage.getItem(ADMIN_KEY) === "true";
  }

  function isGmailVerified() {
    try {
      return Boolean(localStorage.getItem(GMAIL_VERIFIED_KEY));
    } catch {
      return true;
    }
  }

  function mountGmailFirstTimeGate() {
    if (isGmailVerified() || document.getElementById("crpm-gmail-gate")) return;

    const overlay = document.createElement("div");
    overlay.id = "crpm-gmail-gate";
    overlay.className = "notranslate";
    overlay.style.cssText =
      "position:fixed;inset:0;z-index:100000;background:rgba(15,23,42,0.82);display:flex;align-items:center;justify-content:center;padding:16px;";

    overlay.innerHTML = `
      <div style="background:#fcfbf7;color:#1f2421;max-width:400px;width:100%;border-radius:20px;padding:24px;box-shadow:0 20px 45px rgba(0,0,0,0.35);">
        <h3 style="margin:0 0 8px;font-size:20px;">${t("gmailGateTitle")}</h3>
        <p style="margin:0 0 14px;font-size:14px;line-height:1.5;">${t("gmailGateDesc")}</p>
        <div id="crpm-gis-btn" style="margin-bottom:12px;"></div>
        <input id="crpm-gmail-input" type="email" placeholder="name@gmail.com"
          style="width:100%;box-sizing:border-box;padding:10px 12px;border:1px solid #cbd5e1;border-radius:10px;margin-bottom:10px;font-size:14px;" />
        <button id="crpm-gmail-submit" type="button"
          style="width:100%;padding:10px 14px;border:none;border-radius:10px;background:#0f172a;color:#fbbf24;font-weight:600;cursor:pointer;">
          ${t("gmailContinue")}
        </button>
        <div id="crpm-gmail-err" style="color:#b91c1c;font-size:13px;margin-top:8px;"></div>
      </div>
    `;

    document.body.appendChild(overlay);

    if (GOOGLE_CLIENT_ID && !document.getElementById("crpm-gis-script")) {
      const s = document.createElement("script");
      s.id = "crpm-gis-script";
      s.src = "https://accounts.google.com/gsi/client";
      s.async = true;
      s.onload = () => {
        if (window.google?.accounts?.id) {
          window.google.accounts.id.initialize({
            client_id: GOOGLE_CLIENT_ID,
            callback: (resp) => {
              if (resp?.credential) {
                localStorage.setItem(GMAIL_VERIFIED_KEY, JSON.stringify({ method: "gis", at: Date.now() }));
                overlay.remove();
              }
            }
          });
          window.google.accounts.id.renderButton(document.getElementById("crpm-gis-btn"), {
            theme: "outline",
            size: "large",
            width: 350
          });
        }
      };
      document.head.appendChild(s);
    }

    overlay.querySelector("#crpm-gmail-submit")?.addEventListener("click", () => {
      const email = (overlay.querySelector("#crpm-gmail-input")?.value || "").trim().toLowerCase();
      const errEl = overlay.querySelector("#crpm-gmail-err");
      if (!email.endsWith("@gmail.com") || email.length < 11) {
        if (errEl) errEl.textContent = t("gmailInvalid");
        return;
      }
      localStorage.setItem(GMAIL_VERIFIED_KEY, JSON.stringify({ email, at: Date.now() }));
      overlay.remove();
    });
  }

  function openAdminEmailPasswordModal() {
    if (document.getElementById("crpm-admin-modal")) return;

    const modal = document.createElement("div");
    modal.id = "crpm-admin-modal";
    modal.className = "notranslate";
    modal.style.cssText =
      "position:fixed;inset:0;z-index:100001;background:rgba(15,23,42,0.72);display:flex;align-items:center;justify-content:center;padding:16px;";

    modal.innerHTML = `
      <div style="background:#fcfbf7;color:#1f2421;max-width:380px;width:100%;border-radius:20px;padding:22px;box-shadow:0 20px 45px rgba(0,0,0,0.35);">
        <h3 style="margin:0 0 12px;font-size:20px;">${t("adminModalTitle")}</h3>
        <label style="display:block;font-size:13px;margin-bottom:4px;">${t("adminEmailLabel")}</label>
        <input id="crpm-adm-email" type="email" autocomplete="username" placeholder="${ADMIN_EMAIL}"
          style="width:100%;box-sizing:border-box;padding:10px 12px;border:1px solid #cbd5e1;border-radius:10px;margin-bottom:10px;font-size:14px;" />
        <label style="display:block;font-size:13px;margin-bottom:4px;">${t("adminPassLabel")}</label>
        <input id="crpm-adm-pass" type="password" autocomplete="current-password" placeholder="Password or PIN"
          style="width:100%;box-sizing:border-box;padding:10px 12px;border:1px solid #cbd5e1;border-radius:10px;margin-bottom:12px;font-size:14px;" />
        <div style="display:flex;gap:8px;justify-content:flex-end;">
          <button id="crpm-adm-cancel" type="button" style="padding:9px 14px;border-radius:10px;border:1px solid #cbd5e1;background:#fff;cursor:pointer;">${t("adminCancel")}</button>
          <button id="crpm-adm-submit" type="button" style="padding:9px 14px;border-radius:10px;border:none;background:#0f172a;color:#fbbf24;font-weight:600;cursor:pointer;">${t("adminSubmit")}</button>
        </div>
        <div id="crpm-adm-err" style="color:#b91c1c;font-size:13px;margin-top:8px;"></div>
      </div>
    `;

    document.body.appendChild(modal);
    modal.querySelector("#crpm-adm-cancel")?.addEventListener("click", () => modal.remove());

    modal.querySelector("#crpm-adm-submit")?.addEventListener("click", async () => {
      const email = (modal.querySelector("#crpm-adm-email")?.value || "").trim().toLowerCase();
      const secret = (modal.querySelector("#crpm-adm-pass")?.value || "").trim();
      const errEl = modal.querySelector("#crpm-adm-err");

      let ok = false;
      if (typeof window.CRPM_AUTH_VERIFY === "function") {
        ok = Boolean(await window.CRPM_AUTH_VERIFY({ email, password: secret }));
      } else {
        const emailMatch = email === ADMIN_EMAIL.toLowerCase();
        const passMatch = (ADMIN_PASSWORD && secret === ADMIN_PASSWORD) || secret === ADMIN_PIN;
        ok = emailMatch && passMatch;
      }

      if (!ok) {
        if (errEl) errEl.textContent = t("adminInvalid");
        return;
      }

      localStorage.setItem(ADMIN_KEY, "true");
      localStorage.setItem(ADMIN_USER_KEY, email);
      modal.remove();
      runSync();
    });
  }

  function ensureDock() {
    let dock = document.getElementById("crpm-controls-dock");
    if (dock) return dock;
    dock = document.createElement("div");
    dock.id = "crpm-controls-dock";
    dock.className = "notranslate";
    dock.style.cssText =
      "position:fixed;bottom:14px;right:14px;z-index:99999;display:flex;gap:8px;align-items:center;flex-wrap:wrap;";
    document.body.appendChild(dock);
    return dock;
  }

  function ensureLangToggle() {
    let btn = document.getElementById("langToggle");
    if (!btn) {
      btn = document.createElement("button");
      btn.id = "langToggle";
      btn.type = "button";
      btn.className =
        "notranslate px-3 py-1.5 rounded-full bg-white text-slate-900 border border-amber-500/60 text-xs font-semibold shadow";
      btn.addEventListener("click", () => {
        const next = getLang() === "hi" ? "en" : "hi";
        try { localStorage.setItem(LANG_KEY, next); } catch {}
        loadAndTriggerTranslate(next);
        runSync();
      });
    }
    const darkBtn = document.getElementById("darkToggle");
    if (darkBtn && darkBtn.parentNode) {
      if (btn.parentNode !== darkBtn.parentNode) {
        darkBtn.parentNode.insertBefore(btn, darkBtn);
      }
    } else {
      const dock = ensureDock();
      if (btn.parentNode !== dock) dock.prepend(btn);
    }
    btn.textContent = t("langBtn");
  }

  function mountAdminToggle() {
    let btn = document.getElementById("crpm-admin-toggle");
    if (!btn) {
      btn = document.createElement("button");
      btn.id = "crpm-admin-toggle";
      btn.type = "button";
      btn.className =
        "notranslate px-3 py-1.5 rounded-full text-xs font-semibold border border-amber-500/60 bg-slate-900 text-amber-300 shadow";
      btn.addEventListener("click", () => {
        if (isAdmin()) {
          localStorage.removeItem(ADMIN_KEY);
          localStorage.removeItem(ADMIN_USER_KEY);
          runSync();
          return;
        }
        openAdminEmailPasswordModal();
      });
    }

    const desktopNav = document.getElementById("desktopNav");
    const header = document.querySelector("header");
    if (desktopNav && desktopNav.offsetParent !== null) {
      if (btn.parentNode !== desktopNav) desktopNav.appendChild(btn);
    } else if (header) {
      if (btn.parentNode !== header) {
        btn.style.marginLeft = "8px";
        header.appendChild(btn);
      }
    } else {
      const dock = ensureDock();
      if (btn.parentNode !== dock) dock.appendChild(btn);
    }
    btn.textContent = isAdmin() ? t("adminOn") : t("adminLogin");
  }

  async function ensureDevotions365() {
    if (devotionsCache || devotionsFetchStarted) return devotionsCache;
    devotionsFetchStarted = true;
    try {
      const res = await fetch(DEVOTIONS_JSON_URL, { cache: "no-cache" });
      if (res.ok) {
        const data = await res.json();
        if (Array.isArray(data) && data.length > 0) {
          devotionsCache = data;
          renderEditorialDevotion();
        }
      }
    } catch {
      // Keep fallback entries active
    }
    return devotionsCache;
  }

  function getEntryForDayAndSlot(dayOfYear, slot) {
    if (Array.isArray(devotionsCache) && devotionsCache.length > 0) {
      const record =
        devotionsCache.find((item) => Number(item.day) === dayOfYear) ||
        devotionsCache[(dayOfYear - 1) % devotionsCache.length];
      const slotEntry = record && (record[slot] || record.morning || record.evening);
      if (slotEntry) {
        return { day: Number(record.day) || dayOfYear, slot, ...slotEntry };
      }
    }
    const exact = FULL_DEVOTIONS.find((d) => d.day === dayOfYear && d.slot === slot);
    if (exact) return exact;
    if (dayOfYear === 4 && slot === "morning") return FULL_DEVOTIONS[0];
    return slot === "evening" ? FULL_DEVOTIONS[2] : FULL_DEVOTIONS[1];
  }

  function buildTranscriptText(entry, lang) {
    const expo = entry.exposition?.[lang] || entry.exposition?.en || entry.exposition || [];
    const expoList = Array.isArray(expo) ? expo : [expo];
    return [
      `${pick(entry.title, lang)} — ${pick(entry.scriptureRef, lang)} (${pick(entry.scholar, lang)})`,
      `"${pick(entry.quote, lang)}"`,
      "",
      `${I18N[lang].exposition}:`,
      ...expoList,
      "",
      `${I18N[lang].doctrine}:`,
      pick(entry.doctrine, lang),
      "",
      `${I18N[lang].application}:`,
      pick(entry.application, lang),
      "",
      `${I18N[lang].reflection}:`,
      pick(entry.reflection, lang),
      "",
      `${I18N[lang].prayer}:`,
      pick(entry.prayer, lang)
    ].join("\n");
  }

  function applyWholePageTranslation() {
    const lang = getLang();
    const map = lang === "hi" ? UI_HI_MAP : UI_EN_MAP;

    document.querySelectorAll("button, a, h1, h2, h3, h4, label, span, p, li, option").forEach((el) => {
      if (el.id === "crpm-admin-toggle" || el.id === "langToggle") return;
      if (el.closest("#crpm-editorial-devotion, #crpm-controls-dock, #crpm-gmail-gate, #crpm-admin-modal")) return;
      if (el.children.length > 0) return;
      const raw = (el.textContent || "").trim();
      if (raw && map[raw] && el.textContent !== map[raw]) {
        el.textContent = map[raw];
      }
    });

    document.querySelectorAll("input, textarea, select, button, a").forEach((el) => {
      if (el.closest("#crpm-gmail-gate, #crpm-admin-modal")) return;
      ["placeholder", "title", "aria-label"].forEach((attr) => {
        const val = el.getAttribute(attr);
        if (val && map[val.trim()] && val !== map[val.trim()]) {
          el.setAttribute(attr, map[val.trim()]);
        }
      });
    });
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
      if (el.id === "crpm-admin-toggle" || el.id === "langToggle" || el.closest("#crpm-editorial-devotion, #crpm-controls-dock, #crpm-gmail-gate, #crpm-admin-modal")) return;
      if (isPrayerScope(el)) {
        el.classList.remove("hidden");
        if ("disabled" in el) el.disabled = false;
        return;
      }
      const txt = (el.textContent || "").trim().toLowerCase();
      const restricted = [
        "add photo", "upload or paste link", "remove", "delete",
        "add devotion", "add upcoming event", "add event", "add announcement", "add calendar",
        "फ़ोटो जोड़ें", "अपलोड करें या लिंक पेस्ट करें", "हटाएँ", "मिटाएँ",
        "घोषणा जोड़ें", "कैलेंडर जोड़ें", "कार्यक्रम जोड़ें", "भक्ति-वचन जोड़ें"
      ].some((p) => txt === p || txt.includes(p));
      if (restricted) {
        el.classList.toggle("hidden", !admin);
        if ("disabled" in el) el.disabled = !admin;
      }
    });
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
          position: relative; border-radius: 22px; overflow: hidden; min-height: 330px;
          background-size: cover; background-position: center; color: #fff;
          box-shadow: 0 12px 30px rgba(24,24,20,0.16);
        }
        .crpm-hero::after {
          content: ""; position: absolute; inset: 0;
          background: linear-gradient(180deg, rgba(16,15,13,0.45) 0%, rgba(16,15,13,0.92) 100%);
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
        .crpm-sheet p { margin: 0 0 12px; font-size: 16px; line-height: 1.72; color: #2b302c; }
        .crpm-box { background: #f4efe3; border-left: 4px solid #c58b38; border-radius: 12px; padding: 14px 16px; margin: 14px 0; }
        .crpm-prayer { background: #f7f6f2; border: 1px solid #e5e0d5; border-radius: 14px; padding: 16px; font-style: italic; }
        .crpm-transcript { margin-top: 16px; background: #fffdf9; border: 1px solid #dfd8c8; border-radius: 16px; padding: 16px; }
        .crpm-transcript-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); gap: 14px; margin-top: 10px; }
        .crpm-transcript pre { white-space: pre-wrap; margin: 0; font-family: inherit; font-size: 14px; line-height: 1.65; color: #2b302c; }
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

  function applyGoogleTranslate(lang, tries = 0) {
    const sel = document.querySelector(".goog-te-combo");
    if (sel) {
      if (sel.value !== lang) {
        sel.value = lang;
        sel.dispatchEvent(new Event("change"));
      }
      return;
    }
    if (tries < 12) setTimeout(() => applyGoogleTranslate(lang, tries + 1), 350);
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
        applyGoogleTranslate(getLang());
      };
      const s = document.createElement("script");
      s.src = "https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit";
      s.async = true;
      document.head.appendChild(s);
    }
    applyGoogleTranslate(lang);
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

  function openCatechismTab() {
    const target = Array.from(document.querySelectorAll("button, a")).find((el) =>
      /catechism|धर्मशिक्षा/i.test(el.textContent || "")
    );
    if (target) target.click();
  }

  function renderEditorialDevotion() {
    ensureDevotions365();
    const host = document.getElementById("appMain") || document.querySelector("main");
    if (!host) return;

    const lang = getLang();
    const now = new Date();
    const dayOfYear = getDayOfYear(now);
    const savedSlot = localStorage.getItem(SLOT_KEY);
    const slot = savedSlot === "morning" || savedSlot === "evening" ? savedSlot : getDefaultSlot(now);
    const entry = getEntryForDayAndSlot(dayOfYear, slot);
    const readKey = `day-${dayOfYear}-${slot}`;
    const readSet = new Set(JSON.parse(localStorage.getItem(READ_KEY) || "[]"));

    let wrap = document.getElementById("crpm-editorial-devotion");
    if (!wrap) {
      wrap = document.createElement("section");
      wrap.id = "crpm-editorial-devotion";
      host.prepend(wrap);
    }

    const rawExpo = entry.exposition?.[lang] || entry.exposition?.en || entry.exposition || [];
    const expoList = Array.isArray(rawExpo) ? rawExpo : [rawExpo];
    const paras = expoList.map((p) => `<p>${p}</p>`).join("");
    const slotLabel = slot === "morning" ? t("morning") : t("evening");
    const transcriptEn = buildTranscriptText(entry, "en");
    const transcriptHi = buildTranscriptText(entry, "hi");

    wrap.innerHTML = `
      <div class="crpm-hero" style="background-image:url('${entry.heroImage || "https://images.unsplash.com/photo-1507842217343-583bb7270b66?auto=format&fit=crop&w=1200&q=80"}')">
        <div class="crpm-hero-inner">
          <div class="crpm-pill-row">
            <span class="crpm-pill">${lang === "hi" ? `दिन ${dayOfYear}` : `DAY ${dayOfYear}`} • ${slotLabel.toUpperCase()} ${t("readingSuffix")}</span>
            <span class="crpm-pill">${pick(entry.scholar)}</span>
          </div>
          <h2>${pick(entry.title)}</h2>
          <p class="crpm-quote">“${pick(entry.quote)}” — ${pick(entry.scriptureRef)}</p>
          <div class="crpm-controls">
            <button type="button" data-slot="morning" class="crpm-btn ${slot === "morning" ? "active" : ""}">☀ ${t("morning")}</button>
            <button type="button" data-slot="evening" class="crpm-btn ${slot === "evening" ? "active" : ""}">☾ ${t("evening")}</button>
            <button type="button" data-listen class="crpm-btn">${speaking ? `⏹ ${t("stopListen")}` : `🔊 ${t("listen")}`}</button>
            <button type="button" data-transcript class="crpm-btn ${transcriptOpen ? "active" : ""}">📜 ${transcriptOpen ? t("hideTranscript") : t("transcript")}</button>
            <button type="button" data-catechism class="crpm-btn">${t("practiceCatechism")}</button>
          </div>
        </div>
      </div>

      <article class="crpm-sheet">
        <div class="crpm-kicker">${pick(entry.book)}</div>
        <h3 style="margin:6px 0 12px;font-size:26px;">${pick(entry.scholar)} ${t("onWord")} ${pick(entry.scriptureRef)}</h3>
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

        ${transcriptOpen ? `
          <div class="crpm-transcript">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">
              <div class="crpm-kicker">${t("transcript")} (EN / हिंदी)</div>
              <button type="button" data-copy-transcript class="crpm-btn" style="color:#1f2421;border-color:#d4cfc3;background:#fff;">📋 ${t("copyTranscript")}</button>
            </div>
            <div class="crpm-transcript-grid">
              <div class="crpm-box" style="margin:0;">
                <div class="crpm-kicker">English</div>
                <pre>${transcriptEn}</pre>
              </div>
              <div class="crpm-box" style="margin:0;">
                <div class="crpm-kicker">हिन्दी</div>
                <pre>${transcriptHi}</pre>
              </div>
            </div>
          </div>
        ` : ""}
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

    wrap.querySelector("[data-listen]")?.addEventListener("click", () => {
      if (!("speechSynthesis" in window)) return;
      if (speaking) {
        window.speechSynthesis.cancel();
        speaking = false;
        renderEditorialDevotion();
        return;
      }
      window.speechSynthesis.cancel();
      const utter = new SpeechSynthesisUtterance(buildTranscriptText(entry, lang));
      utter.lang = lang === "hi" ? "hi-IN" : "en-US";
      utter.onend = utter.onerror = () => {
        speaking = false;
        renderEditorialDevotion();
      };
      speaking = true;
      renderEditorialDevotion();
      window.speechSynthesis.speak(utter);
    });

    wrap.querySelector("[data-transcript]")?.addEventListener("click", () => {
      transcriptOpen = !transcriptOpen;
      renderEditorialDevotion();
    });

    wrap.querySelector("[data-copy-transcript]")?.addEventListener("click", async (e) => {
      const btn = e.currentTarget;
      const combined = `ENGLISH\n${transcriptEn}\n\nहिन्दी\n${transcriptHi}`;
      try { await navigator.clipboard.writeText(combined); } catch {}
      btn.textContent = `✓ ${t("copied")}`;
    });

    wrap.querySelector("[data-catechism]")?.addEventListener("click", openCatechismTab);

    wrap.querySelector("[data-read]")?.addEventListener("click", () => {
      if (readSet.has(readKey)) readSet.delete(readKey);
      else readSet.add(readKey);
      localStorage.setItem(READ_KEY, JSON.stringify([...readSet]));
      renderEditorialDevotion();
    });
  }

  function runSync() {
    if (syncing) return;
    syncing = true;
    if (obs) obs.disconnect();
    try {
      mountGmailFirstTimeGate();
      ensureLangToggle();
      mountAdminToggle();
      removeSevenDayPlan();
      renameBibleQuiz();
      renderEditorialDevotion();
      applyWholePageTranslation();
      applyRolePermissions();
    } finally {
      syncing = false;
      if (obs && document.body) {
        obs.observe(document.body, { childList: true, subtree: true });
      }
    }
  }

  function scheduleSync() {
    if (timer) return;
    timer = setTimeout(() => {
      timer = null;
      runSync();
    }, 250);
  }

  obs = new MutationObserver((mutations) => {
    const onlyOwn = mutations.every((m) => {
      const tNode = m.target && m.target.nodeType === 1 ? m.target : m.target?.parentElement;
      if (!tNode) return false;
      return (
        tNode.id === "crpm-editorial-devotion" ||
        tNode.id === "crpm-controls-dock" ||
        tNode.closest("#crpm-editorial-devotion, #crpm-controls-dock, #crpm-gmail-gate, #crpm-admin-modal, #google_translate_element")
      );
    });
    if (!onlyOwn) scheduleSync();
  });

  const boot = () => {
    const lang = getLang();
    try { localStorage.setItem(LANG_KEY, lang); } catch {}
    loadAndTriggerTranslate(lang);
    runSync();
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();