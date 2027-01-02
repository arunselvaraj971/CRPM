// CRPM All-in-One v2: Safe Mount (No Loop), Single-Day Devotion Lock, Full Length EN/HI + Audio/Transcript,
// Whole-Page Hindi, Gmail 1st-Time Gate (Passcode: 2027) + Admin Email/Password Lock (admin@crpm.org / Jer29:11),
// Prayer Request Scope, Separate Announcements/Calendar/Photos Toggles, No Members Tab,
// Devotional Quizzes w/ Difficulty Levels, Daily Rotating Did You Know? (Replacing Sola Room)
(function () {
  const ADMIN_PIN = "Jer29:11";
  const ADMIN_EMAIL = "admin@crpm.org";
  const ADMIN_PASSWORD = ""; // Optional local fallback; prefer window.CRPM_AUTH_VERIFY (Firebase)
  const GOOGLE_CLIENT_ID = ""; // Optional: Google OAuth Client ID for GIS sign-in
  const REG_PASSCODE = "2027"; // One-time registration passcode

  const ADMIN_KEY = "crpm_is_admin";
  const ADMIN_USER_KEY = "crpm_admin_user";
  const GMAIL_VERIFIED_KEY = "crpm_gmail_verified_v1";
  const READ_KEY = "crpm_read_devotions_v1";
  const SLOT_KEY = "crpm_devotion_slot_v1";
  const LANG_KEY = "crpm_lang";
  const QUIZ_DIFF_KEY = "crpm_quiz_diff_v1";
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
      todayOnlyNote: "Today's locked devotion — changes automatically each day.",
      gmailGateTitle: "First-Time Gmail Verification",
      gmailGateDesc: "Verify your Gmail and enter the registration passcode once to unlock CRPM on this device.",
      gmailPassPh: "Passcode (e.g., 2027)",
      gmailPassInvalid: "Invalid passcode. Please enter the correct passcode.",
      gmailContinue: "Verify & Continue",
      gmailInvalid: "Please enter a valid @gmail.com address.",
      adminModalTitle: "Admin Sign In",
      adminEmailLabel: "Admin Gmail",
      adminPassLabel: "Password or PIN",
      adminSubmit: "Sign In",
      adminCancel: "Cancel",
      adminInvalid: "Invalid email, password, or PIN.",
      prayerRequest: "Prayer Request",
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
      saveFact: "Save Fact"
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
      todayOnlyNote: "आज का निर्धारित भक्ति-वचन — प्रतिदिन स्वतः बदलता है।",
      gmailGateTitle: "पहली बार Gmail सत्यापन",
      gmailGateDesc: "इस डिवाइस पर CRPM खोलने के लिए अपना Gmail और पंजीकरण पासकोड दर्ज करें।",
      gmailPassPh: "पासकोड दर्ज करें",
      gmailPassInvalid: "अमान्य पासकोड। कृपया सही पासकोड दर्ज करें।",
      gmailContinue: "सत्यापित करें और आगे बढ़ें",
      gmailInvalid: "कृपया मान्य @gmail.com पता दर्ज करें।",
      adminModalTitle: "एडमिन साइन इन",
      adminEmailLabel: "एडमिन Gmail",
      adminPassLabel: "पासवर्ड या पिन",
      adminSubmit: "साइन इन",
      adminCancel: "रद्द करें",
      adminInvalid: "अमान्य ईमेल, पासवर्ड या पिन।",
      prayerRequest: "प्रार्थना निवेदन",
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
      saveFact: "तथ्य सहेजें"
    }
  };

  const UI_HI_MAP = {
    "Devotional": "भक्ति-वचन",
    "CPMR": "प्रार्थना निवेदन",
    "CRPM": "प्रार्थना निवेदन",
    "Prayer Requests": "प्रार्थना निवेदन",
    "Prayer Request": "प्रार्थना निवेदन",
    "Reformed Library": "रिफॉर्म्ड पुस्तकालय",
    "Catechism": "धर्मशिक्षा",
    "Quizzes": "क्विज़",
    "Install App": "ऐप इंस्टॉल करें",
    "Sola Room": "क्या आप जानते हैं?",
    "Did You Know?": "क्या आप जानते हैं?",
    "Announcements": "घोषणाएँ",
    "Calendar": "कैलेंडर",
    "Photos": "फ़ोटो",
    "Members": "सदस्य",
    "Upcoming Church Events": "आगामी कलीसिया कार्यक्रम",
    "Prayers": "प्रार्थनाएँ",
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
    },
    {
      day: 4,
      slot: "morning",
      scholar: { en: "Jonathan Edwards", hi: "जोनाथन एडवर्ड्स" },
      book: { en: "RELIGIOUS AFFECTIONS (1746, THEMATIC EXPOSITION)", hi: "रिलीजियस अफेक्शन्स (1746, विषयगत व्याख्या)" },
      title: { en: "True Affections for Christ", hi: "मसीह के प्रति सच्चे आत्मिक भाव" },
      scriptureRef: { en: "1 PETER 1:8", hi: "1 पतरस 1:8" },
      quote: {
        en: "Though you have not seen him, you love him... you rejoice with joy that is inexpressible.",
        hi: "यद्यपि तुम ने उसका दर्शन नहीं किया, तौभी उससे प्रेम रखते हो... और अवर्णनीय और महिमा से भरा आनन्द मनाते हो।"
      },
      heroImage: "https://images.unsplash.com/photo-1507842217343-583bb7270b66?auto=format&fit=crop&w=1200&q=80",
      exposition: {
        en: [
          "Peter writes to scattered believers enduring social hardship and fiery trials. Though none of them had walked beside Jesus in Galilee or touched His risen hands, their faith produced genuine love for an unseen Savior and steady joy.",
          "Notice that Scripture does not treat Christian devotion as a fragile memory of past sight. The Spirit unites believers to the exalted Christ so deeply that His beauty captivates the mind and keeps hope alive."
        ],
        hi: [
          "पतरस उन तितर-बितर विश्वासियों को लिखता है जो सामाजिक कठिनाइयों और अग्निमय परीक्षाओं को सह रहे हैं। फिर भी उनमें सच्चा प्रेम और स्थिर आनन्द है।",
          "धर्मशास्त्र मसीही भक्ति को अतीत के दर्शन की केवल स्मृति नहीं मानता। आत्मा विश्वासियों को महिमामय मसीह से जोड़ता है।"
        ]
      },
      doctrine: {
        en: "Edwards argued that true religion consists largely in holy affections—mind and heart united in admiring, trusting, and cherishing God's holiness and grace.",
        hi: "एडवर्ड्स ने तर्क दिया कि सच्चा धर्म पवित्र आत्मिक भावों में निहित है—मन और हृदय का एक होना।"
      },
      application: {
        en: "Linger over one attribute of Jesus before rushing into daily tasks so obedience flows from delight.",
        hi: "दैनिक कार्यों में दौड़ने से पहले यीशु के एक गुण पर मनन करें ताकि आज्ञाकारिता आनन्द से निकले।"
      },
      reflection: {
        en: "What truth about Christ's beauty or mercy can you meditate on until duty turns into sincere delight?",
        hi: "मसीह की सुंदरता या दया के किस सत्य पर आप आज मनन कर सकते हैं?"
      },
      prayer: {
        en: "Lord of Glory, guard my soul from both cold routine and fleeting emotion. Kindle steady love for You. Amen.",
        hi: "हे महिमा के प्रभु, मेरे प्राण को रूखी दिनचर्या और क्षणिक भावना से बचाए रख। आमीन।"
      },
      authorBio: {
        en: "Jonathan Edwards (1703–1758) was a Reformed pastor and theologian of the First Great Awakening.",
        hi: "जोनाथन एडवर्ड्स (1703–1758) एक रिफॉर्म्ड पास्टर और धर्मशास्त्री थे।"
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
        hi: "प्रारंभिक सुधारकों ने सामूहिक भजन गायन को प्रोत्साहन दिया ताकि विश्वासी सरलता से धर्मशास्त्र याद रख सकें और
