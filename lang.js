// CRPM All-in-One v2: Safe Mount (No Loop), Single-Day Devotion Lock, Full Length EN/HI + Audio/Transcript,
// Whole-Page Hindi, Gmail 1st-Time Gate + Admin Email/Password Lock (admin@crpm.org / Jer29:11),
// Prayer Request Scope, Separate Announcements/Calendar/Photos Toggles, No Members Tab,
// Devotional Quizzes w/ Difficulty Levels, Did You Know? (Replacing Sola Room)
(function () {
  const ADMIN_PIN = "Jer29:11";
  const ADMIN_EMAIL = "admin@crpm.org";
  const ADMIN_PASSWORD = ""; // Optional local fallback; prefer window.CRPM_AUTH_VERIFY (Firebase)
  const GOOGLE_CLIENT_ID = ""; // Optional: Google OAuth Client ID for GIS sign-in
  const REG_PASSCODE = "2027";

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
      gmailGateDesc: "Verify your Gmail once to unlock CRPM on this device.",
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
      gmailGateDesc: "इस डिवाइस पर CRPM खोलने के लिए एक बार अपना Gmail सत्यापित करें।",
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
  let activeModule = "devotional"; // devotional | prayer | announcements | calendar | photos | didyouknow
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

  function getFacts() {
    try {
      const saved = JSON.parse(localStorage.getItem("crpm_did_you_know_v1") || "null");
      if (Array.isArray(saved) && saved.length > 0) return saved;
    } catch {}
    return DEFAULT_FACTS;
  }

  function saveFacts(list) {
    try { localStorage.setItem("crpm_did_you_know_v1", JSON.stringify(list)); } catch {}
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

  function replaceSolaRoomWithDidYouKnow() {
    const solaBtn = document.getElementById("btnOpenSolaRoom");
    if (solaBtn) {
      const span = solaBtn.querySelector("span");
      if (span) span.textContent = t("didYouKnow");
      else solaBtn.textContent = t("didYouKnow");
      solaBtn.title = t("didYouKnow");
      solaBtn.onclick = (e) => {
        e.preventDefault();
        e.stopPropagation();
        activeModule = "didyouknow";
        renderModuleBar();
        renderActiveModulePanel();
      };
    }
  }

  function removeMembersAndRenameNav() {
    document.querySelectorAll("nav a, nav button, [data-nav], a, button").forEach((el) => {
      if (el.id === "crpm-admin-toggle" || el.id === "langToggle" || el.closest("#crpm-module-bar, #crpm-module-panels, #crpm-editorial-devotion")) return;
      const txt = (el.textContent || "").trim().toLowerCase();
      if (txt === "members" || txt === "सदस्य") {
        el.remove();
      } else if (txt === "sola room" || txt === "सोला रूम") {
        el.textContent = t("didYouKnow");
      } else if (txt === "crpm" || txt === "cpmr") {
        el.textContent = t("prayerRequest");
      }
    });
  }

  function clickBaseTab(keywordRegex) {
    const target = Array.from(document.querySelectorAll("nav button, nav a, button, a")).find((el) => {
      if (el.closest("#crpm-module-bar, #crpm-controls-dock")) return false;
      return keywordRegex.test((el.textContent || "").trim());
    });
    if (target) target.click();
  }

  function renderModuleBar() {
    const host = document.getElementById("appMain") || document.querySelector("main");
    if (!host) return;

    let bar = document.getElementById("crpm-module-bar");
    if (!bar) {
      bar = document.createElement("div");
      bar.id = "crpm-module-bar";
      bar.className = "notranslate crpm-module-bar";
      host.prepend(bar);
    }

    const tabs = [
      { id: "devotional", label: getLang() === "hi" ? "भक्ति-वचन" : "Devotional" },
      { id: "prayer", label: t("prayerRequest") },
      { id: "announcements", label: t("announcements") },
      { id: "calendar", label: t("calendar") },
      { id: "photos", label: t("photos") },
      { id: "didyouknow", label: t("didYouKnow") }
    ];

    bar.innerHTML = tabs
      .map(
        (tab) =>
          `<button type="button" data-mod="${tab.id}" class="crpm-mod-btn ${activeModule === tab.id ? "active" : ""}">${tab.label}</button>`
      )
      .join("");

    bar.querySelectorAll("[data-mod]").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeModule = btn.dataset.mod;
        renderModuleBar();
        renderActiveModulePanel();
        if (activeModule === "prayer") clickBaseTab(/prayer|प्रार्थना/i);
        if (activeModule === "announcements") clickBaseTab(/announcement|घोषणा/i);
        if (activeModule === "calendar") clickBaseTab(/calendar|कैलेंडर/i);
        if (activeModule === "photos") clickBaseTab(/photo|gallery|फ़ोटो/i);
      });
    });
  }

  function renderActiveModulePanel() {
    const bar = document.getElementById("crpm-module-bar");
    if (!bar) return;

    let panel = document.getElementById("crpm-module-panels");
    if (!panel) {
      panel = document.createElement("section");
      panel.id = "crpm-module-panels";
      bar.insertAdjacentElement("afterend", panel);
    }

    const devotionSection = document.getElementById("crpm-editorial-devotion");
    const quizSection = document.getElementById("crpm-devotional-quizzes");

    if (activeModule === "devotional") {
      panel.innerHTML = "";
      panel.classList.add("hidden");
      if (devotionSection) devotionSection.classList.remove("hidden");
      if (quizSection) quizSection.classList.remove("hidden");
      return;
    }

    if (devotionSection) devotionSection.classList.add("hidden");
    if (quizSection) quizSection.classList.add("hidden");
    panel.classList.remove("hidden");

    if (activeModule === "didyouknow") {
      const facts = getFacts();
      const admin = isAdmin();
      const dayOfYear = getDayOfYear();
      const todayIndex = facts.length > 0 ? (dayOfYear - 1) % facts.length : 0;
      const f = facts[todayIndex];

      panel.innerHTML = `
        <div class="crpm-sheet">
          <div class="crpm-kicker">${t("didYouKnow")} • ${getLang() === "hi" ? `दिन ${dayOfYear}` : `Day ${dayOfYear}`}</div>
          ${
            f
              ? `
            <div class="crpm-box" style="margin:10px 0 0;">
              <div class="crpm-kicker">${pick(f.category)}</div>
              <h4 style="margin:4px 0 6px;font-size:19px;">${pick(f.title)}</h4>
              <p style="margin:0;">${pick(f.body)}</p>
              ${
                admin
                  ? `<button type="button" data-del-fact="${todayIndex}" class="crpm-btn" style="color:#b91c1c;border-color:#fca5a5;background:#fff;margin-top:10px;">${getLang() === "hi" ? "हटाएँ" : "Remove"}</button>`
                  : ""
              }
            </div>
          `
              : ""
          }
          ${
            admin
              ? `
            <div style="margin-top:16px;padding-top:14px;border-top:1px solid #e7e2d6;display:grid;gap:8px;">
              <div class="crpm-kicker">${t("addFact")}</div>
              <input id="crpm-fact-title" type="text" placeholder="${t("factTitlePh")}" style="padding:9px 12px;border:1px solid #cbd5e1;border-radius:10px;" />
              <input id="crpm-fact-cat" type="text" placeholder="${t("factCatPh")}" style="padding:9px 12px;border:1px solid #cbd5e1;border-radius:10px;" />
              <textarea id="crpm-fact-body" rows="2" placeholder="${t("factBodyPh")}" style="padding:9px 12px;border:1px solid #cbd5e1;border-radius:10px;"></textarea>
              <button id="crpm-fact-save" type="button" class="crpm-btn active" style="background:#0f172a;color:#fbbf24;width:fit-content;">${t("saveFact")}</button>
            </div>
          `
              : ""
          }
        </div>
      `;

      panel.querySelectorAll("[data-del-fact]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const i = Number(btn.dataset.delFact);
          const next = getFacts().filter((_, idx) => idx !== i);
          saveFacts(next.length ? next : DEFAULT_FACTS);
          renderActiveModulePanel();
        });
      });

      panel.querySelector("#crpm-fact-save")?.addEventListener("click", () => {
        const title = (panel.querySelector("#crpm-fact-title")?.value || "").trim();
        const cat = (panel.querySelector("#crpm-fact-cat")?.value || "").trim() || "Fact";
        const body = (panel.querySelector("#crpm-fact-body")?.value || "").trim();
        if (!title || !body) return;
        const next = [
          ...getFacts(),
          {
            id: "fact-" + Date.now(),
            category: { en: cat, hi: cat },
            title: { en: title, hi: title },
            body: { en: body, hi: body }
          }
        ];
        saveFacts(next);
        renderActiveModulePanel();
      });
      return;
    }

    const titles = {
      prayer: t("prayerRequest"),
      announcements: t("announcements"),
      calendar: t("calendar"),
      photos: t("photos")
    };

    panel.innerHTML = `
      <div class="crpm-sheet">
        <div class="crpm-kicker">CRPM</div>
        <h3 style="margin:6px 0 8px;font-size:24px;">${titles[activeModule] || t("prayerRequest")}</h3>
        <p style="margin:0;color:#475569;">
          ${
            getLang() === "hi"
              ? `${titles[activeModule]} अनुभाग अलग से सक्रिय है। भक्ति-वचन पर वापस जाने के लिए 'भक्ति-वचन' चुनें।`
              : `${titles[activeModule]} section is isolated here. Select Devotional to return to today's reading.`
          }
        </p>
      </div>
    `;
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
    if (dayOfYear === 4 && slot === "morning") return FULL_DEVOTIONS[2];
    return slot === "evening" ? FULL_DEVOTIONS[1] : FULL_DEVOTIONS[0];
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

  function renderDevotionalQuizzes() {
    const host = document.getElementById("appMain") || document.querySelector("main");
    if (!host) return;

    let wrap = document.getElementById("crpm-devotional-quizzes");
    if (!wrap) {
      wrap = document.createElement("section");
      wrap.id = "crpm-devotional-quizzes";
      host.appendChild(wrap);
    }

    const diff = localStorage.getItem(QUIZ_DIFF_KEY) || "easy";
    const bank = QUIZ_BANKS[quizCategory] || QUIZ_BANKS.scripture;
    const questions = bank[diff] || bank.easy;
    const current = questions[quizIndex % questions.length];
    const lang = getLang();

    wrap.innerHTML = `
      <div class="crpm-sheet" style="margin-top:20px;">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;">
          <div>
            <div class="crpm-kicker">${t("quizTitle")}</div>
            <h3 style="margin:4px 0 0;font-size:22px;">${pick(bank.label)}</h3>
            <p style="margin:4px 0 0;font-size:14px;color:#475569;">${t("quizSubtitle")}</p>
          </div>
          <div style="font-weight:700;color:#9a6b2f;">${t("scoreLabel")}: ${quizScore}</div>
        </div>

        <div style="display:flex;flex-wrap:wrap;gap:8px;margin:14px 0;">
          ${Object.keys(QUIZ_BANKS)
            .map(
              (k) =>
                `<button type="button" data-qcat="${k}" class="crpm-btn ${quizCategory === k ? "active" : ""}" style="color:#1f2421;border-color:#d4cfc3;background:${quizCategory === k ? "#f4efe3" : "#fff"};">${pick(QUIZ_BANKS[k].label)}</button>`
            )
            .join("")}
        </div>

        <div style="display:flex;flex-wrap:wrap;gap:8px;margin-bottom:14px;">
          ${[
            { id: "easy", label: t("easy") },
            { id: "medium", label: t("medium") },
            { id: "hard", label: t("hard") }
          ]
            .map(
              (d) =>
                `<button type="button" data-qdiff="${d.id}" class="crpm-btn ${diff === d.id ? "active" : ""}" style="color:#1f2421;border-color:#c58b38;background:${diff === d.id ? "#c58b38" : "#fff"};">${d.label}</button>`
            )
            .join("")}
        </div>

        <div class="crpm-box">
          <div style="font-weight:600;margin-bottom:10px;">${pick(current.q)}</div>
          <div style="display:grid;gap:8px;">
            ${(current.options[lang] || current.options.en)
              .map(
                (opt, idx) => `
              <label style="display:flex;align-items:center;gap:8px;background:#fff;padding:10px 12px;border-radius:10px;border:1px solid #e2ddd0;cursor:pointer;">
                <input type="radio" name="crpm_quiz_opt" value="${idx}" />
                <span>${opt}</span>
              </label>
            `
              )
              .join("")}
          </div>
          <div style="display:flex;gap:8px;margin-top:12px;flex-wrap:wrap;">
            <button type="button" data-qcheck class="crpm-btn active" style="background:#0f172a;color:#fbbf24;">${t("checkAnswer")}</button>
            <button type="button" data-qnext class="crpm-btn" style="color:#1f2421;border-color:#cbd5e1;background:#fff;">${t("nextQuestion")}</button>
          </div>
          ${quizFeedback ? `<div style="margin-top:10px;font-weight:600;color:#14532d;">${quizFeedback}</div>` : ""}
        </div>
      </div>
    `;

    wrap.querySelectorAll("[data-qcat]").forEach((btn) =>
      btn.addEventListener("click", () => {
        quizCategory = btn.dataset.qcat;
        quizIndex = 0;
        quizFeedback = "";
        renderDevotionalQuizzes();
      })
    );

    wrap.querySelectorAll("[data-qdiff]").forEach((btn) =>
      btn.addEventListener("click", () => {
        localStorage.setItem(QUIZ_DIFF_KEY, btn.dataset.qdiff);
        quizIndex = 0;
        quizFeedback = "";
        renderDevotionalQuizzes();
      })
    );

    wrap.querySelector("[data-qcheck]")?.addEventListener("click", () => {
      const chosen = wrap.querySelector('input[name="crpm_quiz_opt"]:checked');
      if (!chosen) return;
      if (Number(chosen.value) === current.answer) {
        quizScore += 1;
        quizFeedback = `✓ ${t("correct")}`;
      } else {
        quizFeedback = `✕ ${t("incorrect")}`;
      }
      renderDevotionalQuizzes();
    });

    wrap.querySelector("[data-qnext]")?.addEventListener("click", () => {
      quizIndex += 1;
      quizFeedback = "";
      renderDevotionalQuizzes();
    });
  }

  function applyWholePageTranslation() {
    const lang = getLang();
    const map = lang === "hi" ? UI_HI_MAP : UI_EN_MAP;

    document.querySelectorAll("button, a, h1, h2, h3, h4, label, span, p, li, option").forEach((el) => {
      if (el.id === "crpm-admin-toggle" || el.id === "langToggle") return;
      if (el.closest("#crpm-editorial-devotion, #crpm-controls-dock, #crpm-gmail-gate, #crpm-admin-modal, #crpm-module-bar, #crpm-module-panels, #crpm-devotional-quizzes")) return;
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
      if (el.id === "crpm-admin-toggle" || el.id === "langToggle" || el.closest("#crpm-editorial-devotion, #crpm-controls-dock, #crpm-gmail-gate, #crpm-admin-modal, #crpm-module-bar, #crpm-module-panels, #crpm-devotional-quizzes")) return;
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
        .crpm-module-bar { display:flex; flex-wrap:wrap; gap:8px; margin:0 0 14px; padding:10px; background:#f4efe3; border-radius:16px; border:1px solid #e5decb; }
        .crpm-mod-btn { border:1px solid #d4cfc3; background:#fff; color:#1f2421; padding:7px 14px; border-radius:999px; font-size:13px; font-weight:600; cursor:pointer; }
        .crpm-mod-btn.active { background:#0f172a; color:#fbbf24; border-color:#0f172a; }
        .crpm-facts-grid { display:grid; grid-template-columns:repeat(auto-fit,minmax(240px,1fr)); gap:12px; }
        #crpm-editorial-devotion { margin: 12px 0 24px; color: #1f2421; }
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
      if (el.closest("#crpm-editorial-devotion, #crpm-devotional-quizzes")) return;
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
    // Single-day lock: congregation sees ONLY today's dayOfYear devotion (no day switcher)
    const savedSlot = localStorage.getItem(SLOT_KEY);
    const slot = savedSlot === "morning" || savedSlot === "evening" ? savedSlot : getDefaultSlot(now);
    const entry = getEntryForDayAndSlot(dayOfYear, slot);
    const readKey = `day-${dayOfYear}-${slot}`;
    const readSet = new Set(JSON.parse(localStorage.getItem(READ_KEY) || "[]"));

    let wrap = document.getElementById("crpm-editorial-devotion");
    if (!wrap) {
      wrap = document.createElement("section");
      wrap.id = "crpm-editorial-devotion";
      const bar = document.getElementById("crpm-module-bar");
      if (bar) bar.insertAdjacentElement("afterend", wrap);
      else host.prepend(wrap);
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
          <div style="font-size:12px;color:#f6efe2;opacity:0.9;">${t("todayOnlyNote")}</div>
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
      removeMembersAndRenameNav();
      replaceSolaRoomWithDidYouKnow();
      renderModuleBar();
      removeSevenDayPlan();
      renameBibleQuiz();
      renderEditorialDevotion();
      renderDevotionalQuizzes();
      renderActiveModulePanel();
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
        tNode.closest("#crpm-editorial-devotion, #crpm-controls-dock, #crpm-gmail-gate, #crpm-admin-modal, #crpm-module-bar, #crpm-module-panels, #crpm-devotional-quizzes, #google_translate_element")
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
