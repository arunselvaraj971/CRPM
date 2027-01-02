// CRPM All-in-One v4: Safe Mount (No Loop), Single-Day Devotion Lock, Full Length EN/HI + Audio/Transcript,
// Whole-Page Hindi, Gmail 1st-Time Gate (Passcode: 2027) + Admin Lock (admin@crpm.org / Jer29:11),
// Open-for-All Prayer Request, Self-Contained Announcements / Calendar / Photos (Never Blank),
// Daily Rotating Did You Know?, HD 1080x1080 WhatsApp Share Card Generator, Daily Morning/Evening Reminders
(function () {
  const ADMIN_PIN = "Jer29:11";
  const ADMIN_EMAIL = "admin@crpm.org";
  const ADMIN_PASSWORD = ""; // Optional local fallback; prefer window.CRPM_AUTH_VERIFY (Firebase)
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
      date: "Every Sunday • 10:00 AM",
      body: "Join us for corporate worship, Scripture reading, and the preaching of the Word. Fellowship tea follows the service."
    },
    {
      id: "ann-2",
      title: "Midweek Prayer & Bible Study",
      date: "Every Wednesday • 7:00 PM",
      body: "Gathering together to study the Scriptures and lift up our congregation's prayer requests."
    },
    {
      id: "ann-3",
      title: "Catechism & Youth Fellowship",
      date: "Saturday • 5:30 PM",
      body: "Encouraging families and youth to grow in the Westminster Shorter Catechism together."
    }
  ];

  const DEFAULT_EVENTS = [
    {
      id: "ev-1",
      date: "Sunday • 10:00 AM",
      title: "Sunday Morning Worship",
      location: "Main Sanctuary"
    },
    {
      id: "ev-2",
      date: "Wednesday • 7:00 PM",
      title: "Midweek Prayer Meeting",
      location: "Fellowship Hall / Online"
    },
    {
      id: "ev-3",
      date: "1st Sunday of Month",
      title: "Lord's Supper & Fellowship Meal",
      location: "Church Premises"
    }
  ];

  const DEFAULT_PHOTOS = [
    {
      id: "ph-1",
      title: "Scripture & Study",
      url: "https://images.unsplash.com/photo-1507842217343-583bb7270b66?auto=format&fit=crop&w=1000&q=80"
    },
    {
      id: "ph-2",
      title: "Evening Fellowship",
      url: "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?auto=format&fit=crop&w=1000&q=80"
    },
    {
      id: "ph-3",
      title: "Sunday Gathering",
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

  const DEFAULT_FACTS = [
    {
      id: "fact-1",
      category: { en: "Reformer", hi: "सुधारक" },
      title: { en: "John Calvin & Geneva's Catechism", hi: "जॉन कैल्विन और जिनेवा की धर्मशिक्षा" },
      body: {
        en: "John Calvin wrote the Geneva Catechism (1542) primarily to teach congregations why worship belongs to God alone and how Scripture shapes everyday household life.",
        hi: "जॉन कैल्विन ने जिनेवा धर्मशिक्षा (1542) इसलिए लिखी ताकि कलीसिया समझ सके कि आराधना केवल परमेश्वर की है और शास्त्र दैनिक जीवन को गढ़ता है।"
      }
    },
    {
      id: "fact-2",
      category: { en: "Verse Meaning", hi: "वचन का अर्थ" },
      title: { en: "What 'Soli Deo Gloria' Means in Romans 11:36", hi: "रोमियों 11:36 में 'सोलि डीओ ग्लोरिया' का अर्थ" },
      body: {
        en: "In Greek, 'ex autou, di autou, eis auton' means from Him (source), through Him (sustainer), and to Him (goal)—leaving no room for human boasting.",
        hi: "यूनानी में 'एक्स औतू, दि औतू, ईस औतोन' का अर्थ है उसी से, उसी के द्वारा और उसी के लिए—जिससे मानवीय घमंड का कोई स्थान नहीं रहता।"
      }
    },
    {
      id: "fact-3",
      category: { en: "Fact", hi: "तथ्य" },
      title: { en: "Why Psalms Were Sung in Reformed Churches", hi: "रिफॉर्म्ड कलीसियाओं में भजन संहिता क्यों गाई जाती थी" },
      body: {
        en: "Early Reformers encouraged congregational psalm singing so believers could memorize theology, lament honestly, and praise God together without a choir barrier.",
        hi: "प्रारंभिक सुधारकों ने सामूहिक भजन गायन को प्रोत्साहन दिया ताकि विश्वासी सरलता से धर्मशास्त्र याद रख सकें और साथ मिलकर स्तुति कर सकें।"
      }
    }
  ];

  const QUIZ_BANKS = {
    scripture: {
      label: { en: "Scripture & Exposition", hi: "धर्मशास्त्र और व्याख्या" },
      easy: [
        {
          q: { en: "In 2 Corinthians 12:9, what does Christ say is sufficient?", hi: "2 कुरिन्थियों 12:9 में मसीह क्या पर्याप्त बताते हैं?" },
          options: { en: ["His grace", "Human wealth", "Earthly peace", "Good luck"], hi: ["उनका अनुग्रह", "मानवीय धन", "सांसारिक शांति", "सौभाग्य"] },
          answer: 0
        },
        {
          q: { en: "Psalm 4:8 teaches believers to lie down and sleep in what?", hi: "भजन संहिता 4:8 विश्वासियों को किसमें लेटने और सोने की शिक्षा देता है?" },
          options: { en: ["Peace & safety", "Silence only", "Anxiety", "Fast music"], hi: ["शांति और सुरक्षा", "केवल मौन", "चिंता", "तेज़ संगीत"] },
          answer: 0
        }
      ],
      medium: [
        {
          q: { en: "Why did Paul keep his 'thorn in the flesh' according to 2 Corinthians 12?", hi: "2 कुरिन्थियों 12 के अनुसार पौलुस का 'काँटा' क्यों रखा गया था?" },
          options: {
            en: ["So Christ's power would be perfected in weakness", "To punish his past ministry", "Because prayer cannot change trials", "To earn apostleship"],
            hi: ["ताकि निर्बलता में मसीह की सामर्थ सिद्ध हो", "पिछली सेवा के दंड के लिए", "प्रार्थना की सीमा दिखाने के लिए", "प्रेरितत्व कमाने के लिए"]
          },
          answer: 0
        }
      ],
      hard: [
        {
          q: { en: "In Reformed covenant theology, how does providence differ from mere foreknowledge?", hi: "रिफॉर्म्ड वाचा धर्मशास्त्र में ईश्वरीय व्यवस्था केवल पूर्वज्ञान से कैसे भिन्न है?" },
          options: {
            en: ["It is active, wise preservation and rule over all things", "It only predicts future choices", "It pauses during suffering", "It leaves creation to chance"],
            hi: ["यह सब बातों पर सक्रिय, बुद्धिमान शासन और संरक्षण है", "यह केवल भविष्यवाणी करती है", "दुःख में रुक जाती है", "सृष्टि को संयोग पर छोड़ती है"]
          },
          answer: 0
        }
      ]
    },
    reformed: {
      label: { en: "Reformed Heritage", hi: "रिफॉर्म्ड विरासत" },
      easy: [
        {
          q: { en: "Who authored Faith's Checkbook?", hi: "'फेथ्स चेकबुक' के लेखक कौन हैं?" },
          options: { en: ["Charles H. Spurgeon", "Martin Luther", "John Wesley", "Augustine"], hi: ["चार्ल्स एच. स्पर्जन", "मार्टिन लूथर", "जॉन वेस्ली", "अगस्तीन"] },
          answer: 0
        }
      ],
      medium: [
        {
          q: { en: "What central warning did Jonathan Edwards give in Religious Affections?", hi: "रिलीजियस अफेक्शन्स में जोनाथन एडवर्ड्स ने क्या चेतावनी दी?" },
          options: {
            en: ["Avoid both dead intellectualism and shallow emotionalism", "Reject all emotion in worship", "Replace Scripture with feelings", "Ignore doctrine"],
            hi: ["सूखी बौद्धिकता और उथली भावुकता दोनों से बचें", "आराधना में भावना त्याग दें", "शास्त्र की जगह भावना रखें", "सिद्धांत छोड़ दें"]
          },
          answer: 0
        }
      ],
      hard: [
        {
          q: { en: "What does 'monergistic grace' affirm about salvation?", hi: "'मोनर्जिस्टिक अनुग्रह' उद्धार के बारे में क्या कहता है?" },
          options: {
            en: ["God alone initiates and secures regeneration and salvation", "Faith is a human work before grace", "Grace cooperates equally with merit", "Only sacraments save"],
            hi: ["परमेश्वर अकेले पुनर्जन्म और उद्धार आरंभ व सुरक्षित करते हैं", "विश्वास अनुग्रह से पहले का कर्म है", "अनुग्रह योग्यता के साथ बराबर जुड़ता है", "केवल संस्कार बचाते हैं"]
          },
          answer: 0
        }
      ]
    }
  };

  let devotionsCache = null;
  let devotionsFetchStarted = false;
  let transcriptOpen = false;
  let speaking = false;
  let syncing = false;
  let timer = null;
  let obs = null;
  let activeModule = "devotional";
  let quizCategory = "scripture";
  let quizIndex = 0;
  let quizScore = 0;
  let quizFeedback = "";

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

  function loadList(key, fallback) {
    try {
      const saved = JSON.parse(localStorage.getItem(key) || "null");
      if (Array.isArray(saved) && saved.length > 0) return saved;
    } catch {}
    return fallback;
  }

  function saveList(key, list) {
    try { localStorage.setItem(key, JSON.stringify(list)); } catch {}
  }

  function getReminders() {
    try {
      return JSON.parse(localStorage.getItem(REMINDER_KEY) || '{"morning":false,"evening":false,"lastM":"","lastE":""}');
    } catch {
      return { morning: false, evening: false, lastM: "", lastE: "" };
    }
  }

  function saveReminders(cfg) {
    try { localStorage.setItem(REMINDER_KEY, JSON.stringify(cfg)); } catch {}
  }

  function checkAndFireReminders() {
    const cfg = getReminders();
    if (!cfg.morning && !cfg.evening) return;
    if (!("Notification" in window) || Notification.permission !== "granted") return;

    const now = new Date();
    const today = now.toISOString().slice(0, 10);
    const hr = now.getHours();

    if (cfg.morning && hr >= 7 && hr < 12 && cfg.lastM !== today) {
      cfg.lastM = today;
      saveReminders(cfg);
      new Notification("CRPM Morning Devotion", { body: "Today's morning devotion is ready to read." });
    }
    if (cfg.evening && hr >= 20 && hr <= 23 && cfg.lastE !== today) {
      cfg.lastE = today;
      saveReminders(cfg);
      new Notification("CRPM Evening Devotion", { body: "End your day with today's evening devotion." });
    }
  }

  function shareToWhatsAppText(text) {
    window.open("https://wa.me/?text=" + encodeURIComponent(text), "_blank", "noopener,noreferrer");
  }

  // HD 1080x1080 Canvas Poster Generator for WhatsApp
  function wrapCanvasText(ctx, text, x, y, maxWidth, lineHeight, maxLines) {
    const words = String(text || "").split(/\s+/);
    let line = "";
    let lines = [];
    for (let i = 0; i < words.length; i++) {
      const testLine = line + words[i] + " ";
      if (ctx.measureText(testLine).width > maxWidth && i > 0) {
        lines.push(line.trim());
        line = words[i] + " ";
      } else {
        line = testLine;
      }
    }
    if (line.trim()) lines.push(line.trim());
    if (maxLines && lines.length > maxLines) {
      lines = lines.slice(0, maxLines);
      lines[maxLines - 1] = lines[maxLines - 1].replace(/[.,;:\s]*$/, "") + "…";
    }
    let curY = y;
    lines.forEach((l) => {
      ctx.fillText(l, x, curY);
      curY += lineHeight;
    });
    return curY;
  }

  async function shareDevotionCardHD(entry, dayOfYear, slotLabel, btnEl) {
    const origText = btnEl ? btnEl.textContent : "";
    if (btnEl) {
      btnEl.disabled = true;
      btnEl.textContent = `✨ ${t("generatingCard")}`; }  try { const canvas = document.createElement("canvas"); canvas.width = 1080; canvas.height = 1080; const ctx = canvas.getContext("2d");  // Deep editorial navy-slate gradient background const bg = ctx.createLinearGradient(0, 0, 1080, 1080); bg.addColorStop(0, "#0b1120"); bg.addColorStop(0.5, "#152036"); bg.addColorStop(1, "#0a0f1c"); ctx.fillStyle = bg; ctx.fillRect(0, 0, 1080, 1080);  // Subtle warm gold radial glow const glow = ctx.createRadialGradient(540, 260, 40, 540, 320, 620); glow.addColorStop(0, "rgba(217, 165, 76, 0.22)"); glow.addColorStop(1, "rgba(217, 165, 76, 0)"); ctx.fillStyle = glow; ctx.fillRect(0, 0, 1080, 1080);  // Double gold frame ctx.strokeStyle = "rgba(217, 165, 76, 0.55)"; ctx.lineWidth = 4; ctx.strokeRect(48, 48, 984, 984); ctx.strokeStyle = "rgba(217, 165, 76, 0.22)"; ctx.lineWidth = 1.5; ctx.strokeRect(64, 64, 952, 952);  // Top kicker ctx.textAlign = "center"; ctx.fillStyle = "#e8c070"; ctx.font = "700 24px Georgia, serif"; ctx.fillText(`CRPM • ${slotLabel.toUpperCase()} DEVOTION • DAY ${dayOfYear}`, 540, 142);  // Divider line ctx.strokeStyle = "rgba(232, 192, 112, 0.5)"; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(410, 174); ctx.lineTo(670, 174); ctx.stroke();  // Title ctx.fillStyle = "#fcfbf7"; ctx.font = "700 58px Georgia, serif"; let nextY = wrapCanvasText(ctx, pick(entry.title), 540, 270, 840, 72, 2);  // Quote mark ctx.fillStyle = "rgba(232, 192, 112, 0.35)"; ctx.font = "700 120px Georgia, serif"; ctx.fillText("“", 540, nextY + 95);  // Scripture quote ctx.fillStyle = "#f4efe3"; ctx.font = "italic 40px Georgia, serif"; nextY = wrapCanvasText(ctx, pick(entry.quote), 540, nextY + 150, 820, 56, 5);  // Scripture reference pill const refText = pick(entry.scriptureRef); ctx.font = "700 28px Georgia, serif"; const refW = Math.max(260, ctx.measureText(refText).width + 64); const pillY = Math.min(820, nextY + 40); ctx.fillStyle = "rgba(217, 165, 76, 0.16)"; ctx.strokeStyle = "rgba(217, 165, 76, 0.65)"; ctx.lineWidth = 2; ctx.beginPath(); ctx.roundRect(540 - refW / 2, pillY, refW, 58, 29); ctx.fill(); ctx.stroke();  ctx.fillStyle = "#f3d085"; ctx.fillText(refText, 540, pillY + 38);  // Author & footer ctx.fillStyle = "#cbd5e1"; ctx.font = "500 26px Georgia, serif"; ctx.fillText(`— ${pick(entry.scholar)}`, 540, 912);

      ctx.fillStyle = "rgba(232, 192, 112, 0.85)";
      ctx.font = "600 20px Georgia, serif";
      ctx.fillText("Covenant Reformed Presbyterian Mandali • Soli Deo Gloria", 540, 978);

      const caption = `📖 *CRPM ${slotLabel} Devotion (Day${dayOfYear})*\n*${pick(entry.title)}*\n"${pick(entry.quote)}" — ${refText}\n\nRead full devotion:${location.href}`;

      const blob = await new Promise((resolve) => canvas.toBlob(resolve, "image/png", 1.0));
      const file = new File([blob], `CRPM-Day-${dayOfYear}.png`, { type: "image/png" });  if (navigator.canShare && navigator.canShare({ files: [file] })) { await navigator.share({ files: [file], title: pick(entry.title), text: caption }); } else { // Desktop fallback: download HD PNG + open WhatsApp with caption const url = URL.createObjectURL(blob); const a = document.createElement("a"); a.href = url; a.download = `CRPM-Day-${dayOfYear}.png`;
        document.body.appendChild(a);
        a.click();
        a.remove();
        setTimeout(() => URL.revokeObjectURL(url), 4000);
        shareToWhatsAppText(caption);
      }
    } finally {
      if (btnEl) {
        btnEl.disabled = false;
        btnEl.textContent = origText;
      }
    }
  }

  function openRemindersModal() {
    if (document.getElementById("crpm-rem-modal")) return;
    const cfg = getReminders();

    const modal = document.createElement("div");
    modal.id = "crpm-rem-modal";
    modal.className = "notranslate";
    modal.style.cssText =
      "position:fixed;inset:0;z-index:100001;background:rgba(15,23,42,0.72);display:flex;align-items:center;justify-content:center;padding:16px;";

    modal.innerHTML = `
      <div style="background:#fcfbf7;color:#1f2421;max-width:380px;width:100%;border-radius:20px;padding:22px;box-shadow:0 20px 45px rgba(0,0,0,0.35);">
        <h3 style="margin:0 0 12px;font-size:20px;">🔔 ${t("remTitle")}</h3>
        <label style="display:flex;align-items:center;gap:10px;padding:10px 0;font-size:15px;cursor:pointer;">
          <input id="crpm-rem-m" type="checkbox" ${cfg.morning ? "checked" : ""} />
          <span>${t("remMorning")}</span>
        </label>
        <label style="display:flex;align-items:center;gap:10px;padding:10px 0;font-size:15px;cursor:pointer;">
          <input id="crpm-rem-e" type="checkbox" ${cfg.evening ? "checked" : ""} />
          <span>${t("remEvening")}</span>
        </label>
        <div id="crpm-rem-msg" style="font-size:13px;margin:8px 0;color:#14532d;"></div>
        <div style="display:flex;gap:8px;justify-content:flex-end;margin-top:10px;">
          <button id="crpm-rem-cancel" type="button" style="padding:9px 14px;border-radius:10px;border:1px solid #cbd5e1;background:#fff;cursor:pointer;">${t("adminCancel")}</button>
          <button id="crpm-rem-save" type="button" style="padding:9px 14px;border-radius:10px;border:none;background:#0f172a;color:#fbbf24;font-weight:600;cursor:pointer;">${t("remSave")}</button>
        </div>
      </div>
    `;

    document.body.appendChild(modal);
    modal.querySelector("#crpm-rem-cancel")?.addEventListener("click", () => modal.remove());

    modal.querySelector("#crpm-rem-save")?.addEventListener("click", async () => {
      const wantM = Boolean(modal.querySelector("#crpm-rem-m")?.checked);
      const wantE = Boolean(modal.querySelector("#crpm-rem-e")?.checked);
      const msgEl = modal.querySelector("#crpm-rem-msg");

      if ((wantM || wantE) && "Notification" in window && Notification.permission === "default") {
        await Notification.requestPermission();
      }
      if ((wantM || wantE) && "Notification" in window && Notification.permission === "denied") {
        if (msgEl) {
          msgEl.style.color = "#b91c1c";
          msgEl.textContent = t("remDenied");
        }
        return;
      }

      const next = { ...getReminders(), morning: wantM, evening: wantE };
      saveReminders(next);
      checkAndFireReminders();
      if (msgEl) {
        msgEl.style.color = "#14532d";
        msgEl.textContent = t("remSaved");
      }
      setTimeout(() => modal.remove(), 800);
    });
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
        <input id="crpm-gmail-input" type="email" placeholder="name@gmail.com"
          style="width:100%;box-sizing:border-box;padding:10px 12px;border:1px solid #cbd5e1;border-radius:10px;margin-bottom:10px;font-size:14px;" />
        <input id="crpm-gmail-pass" type="password" inputmode="numeric" placeholder="Passcode"
          style="width:100%;box-sizing:border-box;padding:10px 12px;border:1px solid #cbd5e1;border-radius:10px;margin-bottom:10px;font-size:14px;" />
        <button id="crpm-gmail-submit" type="button"
          style="width:100%;padding:10px 14px;border:none;border-radius:10px;background:#0f172a;color:#fbbf24;font-weight:600;cursor:pointer;">
          ${t("gmailContinue")}
        </button>
        <div id="crpm-gmail-err" style="color:#b91c1c;font-size:13px;margin-top:8px;"></div>
      </div>
    `;

    document.body.appendChild(overlay);

    overlay.querySelector("#crpm-gmail-submit")?.addEventListener("click", () => {
      const email = (overlay.querySelector("#crpm-gmail-input")?.value || "").trim().toLowerCase();
      const errEl = overlay.querySelector("#crpm-gmail-err");
      if (!email.endsWith("@gmail.com") || email.length < 11) {
        if (errEl) errEl.textContent = t("gmailInvalid");
        return;
      }
      const pass = (overlay.querySelector("#crpm-gmail-pass")?.value || "").trim();
      if (pass !== REG_PASSCODE) {
        if (errEl) errEl.textContent = "Invalid passcode.";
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
        <input id="crpm-adm-email" type="email" autocomplete="username" value="${ADMIN_EMAIL}"
          style="width:100%;box-sizing:border-box;padding:10px 12px;border:1px solid #cbd5e1;border-radius:10px;margin-bottom:10px;font-size:14px;" />
        <label style="display:block;font-size:13px;margin-bottom:4px;">${t("adminPassLabel")}</label>
        <input id="crpm-adm-pass" type="password" autocomplete="current-password" placeholder="Password or PIN"
          style="width:100%;box-sizing:border-box;padding:10px 12px;border:1px solid #cbd5e1;border-radius:10px;margin-bottom:12px;font-size:14px;" />
        <div style="display:flex;gap:8px;justify-content:flex-end;">
          <button id="crpm-adm-cancel" type="button" style="padding:9px 14px;border-radius:10px;border:1px solid #cbd5e1;background:#fff;cursor:pointer;">${t("adminCancel")}</button>
          <button id="crpm-adm-submit" type="button" style="padding:9px 14px;border-radius:10px;border:none;background:#0f172a;color:#fbbf24;font-weight:600;cursor:pointer;">${t("adminSubmit")}</button>
        </div>
        <div id="crpm-adm-err" style="color:#b91c1c;font-size:13px;
