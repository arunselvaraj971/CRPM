// CRPM All-in-One v5: Complete Clean Build
// Devotional (EN/HI + Audio + Transcript + Quizzes) | Gmail Gate (Passcode: 2027) | Admin Lock (admin@crpm.org / Jer29:11)
// Open-for-All Prayer Request | Dated Announcements / Calendar / Photos | Daily Rotating Did You Know?
// HD 1080x1080 WhatsApp Share Card | Daily Morning & Evening Notification Reminders
(function () {
  const ADMIN_PIN = "Jer29:11";
  const ADMIN_EMAIL = "admin@crpm.org";
  const ADMIN_PASSWORD = "";
  const REG_PASSCODE = "2027";

  const ADMIN_KEY = "crpm_is_admin";
  const ADMIN_USER_KEY = "crpm_admin_user";
  const GMAIL_VERIFIED_KEY = "crpm_gmail_verified_v1";
  const READ_KEY = "crpm_read_devotions_v1";
  const SLOT_KEY = "crpm_devotion_slot_v1";
  const LANG_KEY = "crpm_lang";
  const QUIZ_DIFF_KEY = "crpm_quiz_diff_v1";
  const PRAYERS_KEY = "crpm_open_prayers_v1";
  const ANNOUNCEMENTS_KEY = "crpm_announcements_v1";
  const EVENTS_KEY = "crpm_events_v1";
  const PHOTOS_KEY = "crpm_photos_v1";
  const FACTS_KEY = "crpm_did_you_know_v1";
  const REMINDER_KEY = "crpm_reminders_v1";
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
      shareWhatsApp: "Share HD Card",
      generatingCard: "Creating HD Card...",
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
      todayOnlyNote: "Today's locked devotion — changes automatically each day.",
      gmailGateTitle: "First-Time Gmail Verification",
      gmailGateDesc: "Verify your Gmail and enter the registration passcode once to unlock CRPM on this device.",
      gmailContinue: "Verify & Continue",
      gmailInvalid: "Please enter a valid @gmail.com address.",
      adminModalTitle: "Admin Sign In",
      adminEmailLabel: "Admin Gmail",
      adminPassLabel: "Password or PIN",
      adminSubmit: "Sign In",
      adminCancel: "Cancel",
      adminInvalid: "Invalid email, password, or PIN.",
      prayerRequest: "Prayer Request",
      prayerOpenNote: "Open for everyone — share your prayer request below.",
      prayerNamePh: "Your Name (or Anonymous)",
      prayerTextPh: "Write your prayer request...",
      prayerSubmit: "Post Prayer Request",
      prayedBtn: "Prayed",
      announcements: "Announcements",
      calendar: "Calendar",
      photos: "Photos",
      didYouKnow: "Did You Know?",
      quizTitle: "Devotional Quizzes",
      quizSubtitle: "Choose a quiz category and difficulty level.",
      easy: "Easy",
      medium: "Medium",
      hard: "Hard",
      checkAnswer: "Check Answer",
      nextQuestion: "Next Question",
      scoreLabel: "Score",
      correct: "Correct",
      incorrect: "Not quite",
      addFact: "Add Fact",
      factTitlePh: "Title (e.g., John Calvin & Geneva)",
      factCatPh: "Category (Reformer / Verse Meaning / Fact)",
      factBodyPh: "Write historical, verse meaning, or doctrinal fact...",
      saveFact: "Save Fact",
      reminders: "Reminders",
      remTitle: "Daily Reading Reminders",
      remMorning: "Morning Devotion (7:00 AM)",
      remEvening: "Evening Devotion (8:00 PM)",
      remSave: "Save Reminders",
      remSaved: "Reminders saved!",
      remDenied: "Browser notifications are blocked. Allow them in site settings to receive alerts.",
      remove: "Remove",
      addAnnouncement: "Add Announcement",
      addEvent: "Add Event",
      addPhoto: "Add Photo",
      shareBtn: "Share"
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
      shareWhatsApp: "HD कार्ड शेयर करें",
      generatingCard: "HD कार्ड बन रहा है...",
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
      todayOnlyNote: "आज का निर्धारित भक्ति-वचन — प्रतिदिन स्वतः बदलता है।",
      gmailGateTitle: "पहली बार Gmail सत्यापन",
      gmailGateDesc: "इस डिवाइस पर CRPM खोलने के लिए अपना Gmail और पंजीकरण पासकोड दर्ज करें।",
      gmailContinue: "सत्यापित करें और आगे बढ़ें",
      gmailInvalid: "कृपया मान्य @gmail.com पता दर्ज करें।",
      adminModalTitle: "एडमिन साइन इन",
      adminEmailLabel: "एडमिन Gmail",
      adminPassLabel: "पासवर्ड या पिन",
      adminSubmit: "साइन इन",
      adminCancel: "रद्द करें",
      adminInvalid: "अमान्य ईमेल, पासवर्ड या पिन।",
      prayerRequest: "प्रार्थना निवेदन",
      prayerOpenNote: "सभी के लिए खुला है — नीचे अपना प्रार्थना निवेदन साझा करें।",
      prayerNamePh: "आपका नाम (या गुमनाम)",
      prayerTextPh: "अपना प्रार्थना निवेदन लिखें...",
      prayerSubmit: "प्रार्थना निवेदन भेजें",
      prayedBtn: "प्रार्थना की",
      announcements: "घोषणाएँ",
      calendar: "कैलेंडर",
      photos: "फ़ोटो",
      didYouKnow: "क्या आप जानते हैं?",
      quizTitle: "भक्ति-वचन क्विज़",
      quizSubtitle: "क्विज़ श्रेणी और कठिनाई स्तर चुनें।",
      easy: "सरल",
      medium: "मध्यम",
      hard: "कठिन",
      checkAnswer: "उत्तर जाँचें",
      nextQuestion: "अगला प्रश्न",
      scoreLabel: "स्कोर",
      correct: "सही",
      incorrect: "सही नहीं",
      addFact: "तथ्य जोड़ें",
      factTitlePh: "शीर्षक (जैसे, जॉन कैल्विन)",
      factCatPh: "श्रेणी (सुधारक / वचन अर्थ / तथ्य)",
      factBodyPh: "ऐतिहासिक, वचन अर्थ या सिद्धांतिक तथ्य लिखें...",
      saveFact: "तथ्य सहेजें",
      reminders: "रिमाइंडर",
      remTitle: "दैनिक भक्ति-वचन रिमाइंडर",
      remMorning: "प्रातः भक्ति-वचन (सुबह 7:00)",
      remEvening: "संध्या भक्ति-वचन (रात 8:00)",
      remSave: "रिमाइंडर सहेजें",
      remSaved: "रिमाइंडर सहेजे गए!",
      remDenied: "ब्राउज़र सूचनाएँ बंद हैं। कृपया साइट सेटिंग्स में अनुमति दें।",
      remove: "हटाएँ",
      addAnnouncement: "घोषणा जोड़ें",
      addEvent: "कार्यक्रम जोड़ें",
      addPhoto: "फ़ोटो जोड़ें",
      shareBtn: "शेयर करें"
    }
  };

  const DEFAULT_PRAYERS = [
    {
      id: "pr-1",
      name: "Church Family",
      text: "Pray for our upcoming Lord's Day worship and for peace and strength for every household.",
      prayedCount: 12,
      at: Date.now() - 86400000
    }
  ];

  const DEFAULT_ANNOUNCEMENTS = [
    {
      id: "ann-1",
      title: "Lord's Day Worship Service",
      date: "Jan 3, 2027 • 10:00 AM",
      body: "Join us for corporate worship, Scripture reading, and the preaching of the Word. Fellowship tea follows the service."
    },
    {
      id: "ann-2",
      title: "Midweek Prayer & Bible Study",
      date: "Jan 6, 2027 • 7:00 PM",
      body: "Gathering together to study the Scriptures and lift up our congregation's prayer requests."
    },
    {
      id: "ann-3",
      title: "Catechism & Youth Fellowship",
      date: "Jan 9, 2027 • 5:30 PM",
      body: "Encouraging families and youth to grow in the Westminster Shorter Catechism together."
    }
  ];

  const DEFAULT_EVENTS = [
    {
      id: "ev-1",
      date: "Sun, Jan 3, 2027 • 10:00 AM",
      title: "Sunday Morning Worship",
      location: "Main Sanctuary"
    },
    {
      id: "ev-2",
      date: "Wed, Jan 6, 2027 • 7:00 PM",
      title: "Midweek Prayer Meeting",
      location: "Fellowship Hall / Online"
    },
    {
      id: "ev-3",
      date: "Sun, Jan 3, 2027 • 11:30 AM",
      title: "Lord's Supper & Fellowship Meal",
      location: "Church Premises"
    }
  ];

  const DEFAULT_PHOTOS = [
    {
      id: "ph-1",
      title: "Scripture & Study",
      date: "Jan 2, 2027",
      url: "https://images.unsplash.com/photo-1507842217343-583bb7270b66?auto=format&fit=crop&w=1000&q=80"
    },
    {
      id: "ph-2",
      title: "Evening Fellowship",
      date: "Dec 28, 2026",
      url: "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?auto=format&fit=crop&w=1000&q=80"
    },
    {
      id: "ph-3",
      title: "Sunday Gathering",
      date: "Dec 27, 2026",
      url: "https://images.unsplash.com/photo-1438232992991-995b7058bbb3?auto=format&fit=crop&w=1000&q=80"
    }
  ];

  const FULL_DEVOTIONS = [
    {
      day: 1,
      slot: "morning",
      scholar: { en: "Charles H. Spurgeon", hi: "चार्ल्स एच. स्पर्जन" },
      book: { en: "FAITH'S CHECKBOOK (1892, FULL EXPOSITION)", hi: "फेथ्स चेकबुक (1892, पूर्ण व्याख्या)" },
      title: { en: "Grace Sufficient for Every Day", hi: "हर दिन के लिए पर्याप्त अनुग्रह" },
      scriptureRef: { en: "2 CORINTHIANS 12:9", hi: "2 कुरिन्थियों 12:9" },
      quote: {
        en: "My grace is sufficient for you, for my power is made perfect in weakness.",
        hi: "मेरा अनुग्रह तेरे लिए बहुत है, क्योंकि मेरी सामर्थ निर्बलता में सिद्ध होती है।"
      },
      heroImage: "https://images.unsplash.com/photo-1507842217343-583bb7270b66?auto=format&fit=crop&w=1200&q=80",
      exposition: {
        en: [
          "Paul does not ask for the thorn to be explained away in abstract philosophy; he pleads for concrete deliverance three times. Yet the exalted Christ answers with something far deeper than immediate removal: the unfailing, active presence of enabling grace.",
          "When human stamina runs thin, believers often assume ministry, witness, or obedience must stall. Scripture turns that instinct upside down: our limitations strip away self-reliance so that the resurrection power of Christ stands unmistakably on display.",
          "Notice the present tense of the promise. Grace is not a lump sum stored in the past, nor a vague wish for eternity; it is renewed for the exact weight of today's assignment."
        ],
        hi: [
          "पौलुस काँटे की केवल सैद्धांतिक व्याख्या नहीं माँगता; वह तीन बार स्पष्ट छुटकारे के लिए विनती करता है। फिर भी महिमामय मसीह तुरंत हटा देने से कहीं अधिक गहरा उत्तर देते हैं: समर्थ बनाने वाले अनुग्रह की अटूट उपस्थिति।",
          "जब मानवीय शक्ति घटती है, तो विश्वासी अक्सर सोचते हैं कि सेवा, गवाही या आज्ञाकारिता रुक जानी चाहिए। धर्मशास्त्र इस धारणा को पलट देता है: हमारी सीमाएँ आत्मनिर्भरता को हटाती हैं ताकि मसीह की पुनरुत्थान सामर्थ स्पष्ट दिखाई दे।",
          "प्रतिज्ञा के वर्तमान काल पर ध्यान दें। अनुग्रह अतीत में जमा एकमुश्त पूँजी नहीं है, बल्कि आज के कार्य के बोझ के अनुसार प्रतिदिन नया किया जाता है।"
        ]
      },
      doctrine: {
        en: "Reformed theology insists on the monergistic character of saving and sustaining grace. Justification and sanctification are not co-authored by human merit; even endurance under trial is a covenant gift preserved by our High Priest.",
        hi: "रिफॉर्म्ड धर्मशास्त्र उद्धार और थामे रखने वाले अनुग्रह की संप्रभुता पर ज़ोर देता है। धार्मिकता और पवित्रीकरण मानव योग्यता से नहीं बनते; परीक्षा में धीरज भी हमारे महायाजक द्वारा सुरक्षित वाचा का उपहार है।"
      },
      application: {
        en: "Identify the single bottleneck, fatigue, or anxiety pressing on you before opening messages today. Name it honestly before Christ and receive sufficient grace for the next hour rather than demanding total certainty for the whole year.",
        hi: "आज संदेश खोलने से पहले उस एक बाधा, थकान या चिंता को पहचानें जो आप पर दबाव डाल रही है। मसीह के सामने ईमानदारी से रखें और पूरे वर्ष की निश्चितता के बजाय अगले घंटे के लिए पर्याप्त अनुग्रह लें।"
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
          "Evening exposes every unfinished task, strained conversation, and unresolved concern. David lays down both his achievements and his anxieties because sleep is an act of confession: God governs the world while we rest.",
          "True peace at night does not come from pretending today was spotless, but from trusting the Mediator whose mercy covers our shortcomings and keeps our household."
        ],
        hi: [
          "संध्या हर अधूरे कार्य, तनावपूर्ण बातचीत और अनसुलझी चिंता को सामने ले आती है। दाऊद अपनी उपलब्धियों और चिंताओं दोनों को छोड़ देता है क्योंकि विश्राम एक अंगीकार है: जब हम सोते हैं, परमेश्वर संसार को संभालते हैं।",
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
        en: "What unfinished burden from today can I
