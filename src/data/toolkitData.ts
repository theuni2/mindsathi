export interface ToolkitResource {
  id: string;
  title: string;
  hindiTitle: string;
  description: string;
  category: "scripts" | "flashcards" | "activities" | "booklets" | "guides";
  categoryLabel: string;
  workshopCategory:
    | "Workshop 1 (RUKO)"
    | "Workshop 2 (SOCHO)"
    | "Workshop 3 (BOLO)"
    | "Full Program";
  language: "Hindi" | "Hindi / English (Bilingual)" | "English";
  pagesOrCards: string;
  fileFormat: "Facilitator Script" | "A4 Printable Pack" | "Wall Cards (A4)" | "Facilitator Guide";
  sampleExcerpt: string;
  badgeColor: string;
  printNotes: string;
}

export const toolkitResources: ToolkitResource[] = [
  {
    id: "ws1-script",
    title: "Workshop 1 Script: Mera Mann, Mera Reaction",
    hindiTitle: "मेरा मन, मेरा रिएक्शन — Understanding Why We React",
    description:
      "Complete 90-minute facilitator script covering Ground Rules, Corner Game ('आप क्या करते?'), the Trigger → Feeling → Reaction → Result cycle, Energiser, and 'रुको, सोचो, बोलो' pair practice.",
    category: "scripts",
    categoryLabel: "Workshop Script",
    workshopCategory: "Workshop 1 (RUKO)",
    language: "Hindi / English (Bilingual)",
    pagesOrCards: "90 Mins • Age 10–14",
    fileFormat: "Facilitator Script",
    sampleExcerpt:
      "एक ही situation थी, लेकिन reactions अलग थे। इसका मतलब reaction situation से नहीं आता, हमारे अंदर से आता है। Feeling गलत नहीं होती। Reaction चुन सकते हैं।",
    badgeColor: "#D95D39",
    printNotes: "Print 1 copy for the facilitator. Includes verbatim spoken Hindi prompts and timing cues.",
  },
  {
    id: "ws1-printable-pack",
    title: "Workshop 1 Printable Pack: Cards, Corner Signs & Baseline",
    hindiTitle: "मेरा मन, मेरा रिएक्शन — प्रिंट करने योग्य सामग्री",
    description:
      "Plain A4 black-and-white printables: 4 Corner Signs (गुस्सा करना, चुप हो जाना, मज़ाक में टालना, बात करके सुलझाना), Case Cards 1–4, Mera Reaction Card, Baseline Scale (Pre/Post), Feedback Slip, Attendance Sheet & Session Log.",
    category: "activities",
    categoryLabel: "Printable Pack",
    workshopCategory: "Workshop 1 (RUKO)",
    language: "Hindi / English (Bilingual)",
    pagesOrCards: "7 Printable Components",
    fileFormat: "A4 Printable Pack",
    sampleExcerpt:
      "मेरा Reaction Card (ये card सिर्फ़ आपका है। कोई इसे नहीं पढ़ेगा।): 1. मुझे सबसे ज़्यादा गुस्सा या बुरा तब लगता है जब — 2. उस वक़्त मैं आमतौर पर ये करता/करती हूँ — 3. उसके बाद क्या होता है — 4. अगली बार मैं ये try करूँगा/करूँगी —",
    badgeColor: "#D95D39",
    printNotes: "Everything prints on plain A4 in B&W. Cut case cards, reaction cards & feedback slips before the session.",
  },
  {
    id: "ws2-script",
    title: "Workshop 2 Script: Sahi Rasta, Sahi Faisla",
    hindiTitle: "सही रास्ता, सही फैसला — Choices, Consequences & Respect",
    description:
      "Facilitator script for Workshop 2 of 4. Includes 'Behaviour Detective' (4 relatable cases), 'आप क्या करेंगे?' dilemma cards, 'इज्जत 3 Second में' (4 respect actions), and 'हमारे 7 नियम' (children write & vote on their own rules).",
    category: "scripts",
    categoryLabel: "Workshop Script",
    workshopCategory: "Workshop 2 (SOCHO)",
    language: "Hindi / English (Bilingual)",
    pagesOrCards: "5 Core Activities",
    fileFormat: "Facilitator Script",
    sampleExcerpt:
      "हर बार दो रास्ते होते हैं। और दोनों की एक वजह होती है। मुश्किल ये नहीं है कि सही क्या है। मुश्किल ये है कि सही करना आसान नहीं होता।",
    badgeColor: "#DDA15E",
    printNotes: "Drop 'आप क्या करेंगे?' first if running late; never cut 'हमारे 7 नियम' or the closing.",
  },
  {
    id: "ws2-printable-pack",
    title: "Workshop 2 Printable Pack: Behaviour Detective & 7 Rules",
    hindiTitle: "सही रास्ता, सही फैसला — केस कार्ड, इज्जत पोस्टर व वर्कशीट",
    description:
      "Includes Case Cards 1–4 (रोहन, सिमरन, कार्तिक, आयशा), Behaviour Detective Worksheet, 'आप क्या करेंगे?' Cards 1–6, इज्जत Poster, 'मेरा एक नियम' Card, Feedback Form, Attendance Sheet & Session Log.",
    category: "activities",
    categoryLabel: "Printable Pack",
    workshopCategory: "Workshop 2 (SOCHO)",
    language: "Hindi / English (Bilingual)",
    pagesOrCards: "8 Printable Components",
    fileFormat: "A4 Printable Pack",
    sampleExcerpt:
      "इज्जत (चार छोटे काम — हर एक सिर्फ तीन second का): 1. नाम लेकर बुलाना 2. जब कोई बोले, उसकी तरफ देखना 3. 'थैंक यू' कहना 4. गलती पर 'सॉरी' कहना।",
    badgeColor: "#DDA15E",
    printNotes: "Cut case cards, dilemma cards & नियम cards at home. Tape up इज्जत poster before Activity 4.",
  },
  {
    id: "ws3-script",
    title: "Workshop 3 Script: Mann ki Baat",
    hindiTitle: "मन की बात — Saying What Is Inside & Why It Is Hard",
    description:
      "60-minute core facilitator script (+20 min optional). Covers strict shelter Safeguarding rules, 'फीलिंग का नाम' (12 feeling words), 'हम बोलते क्यों नहीं?' (विकास case), 3 conversation openers, and the private 'मेरी बात' Card.",
    category: "scripts",
    categoryLabel: "Workshop Script",
    workshopCategory: "Workshop 3 (BOLO)",
    language: "Hindi / English (Bilingual)",
    pagesOrCards: "60 Mins + Safeguarding",
    fileFormat: "Facilitator Script",
    sampleExcerpt:
      "जब हमें पता नहीं होता कि अंदर क्या चल रहा है, तब वो सबसे भारी लगता है। और जैसे ही उसका नाम मिल जाता है — वो थोड़ा हल्का हो जाता है। नाम मिलने से फीलिंग जाती नहीं है। पर संभालनी आसान हो जाती है।",
    badgeColor: "#457B67",
    printNotes: "Most sensitive session in the series. Read the Safeguarding page before anything else.",
  },
  {
    id: "ws3-feeling-cards",
    title: "12 Wall Feeling Word Cards (मन की बात Wall Set)",
    hindiTitle: "१२ फीलिंग कार्ड्स — दीवार पर लगाने के लिए",
    description:
      "12 large-print Hindi feeling words designed to stay on the shelter wall permanently so any child who cannot speak what is wrong can walk over and point: खुश, गुस्सा, डर, अकेला, चिड़चिड़ा, शर्म, थका-हुआ, जलन, बेचैनी, उम्मीद, बुरा लगना, गर्व.",
    category: "flashcards",
    categoryLabel: "Emotion Flashcards",
    workshopCategory: "Workshop 3 (BOLO)",
    language: "Hindi",
    pagesOrCards: "12 Full-Page Cards",
    fileFormat: "Wall Cards (A4)",
    sampleExcerpt:
      "खुश • गुस्सा • डर • अकेला • चिड़चिड़ा • शर्म • थका-हुआ • जलन • बेचैनी • उम्मीद • बुरा लगना • गर्व (4 easy, 4 rarely named, 4 positive words).",
    badgeColor: "#457B67",
    printNotes: "Print one word per page on the heaviest paper available. Carry masking tape so they stay on the wall.",
  },
  {
    id: "ws3-printable-pack",
    title: "Workshop 3 Printable Pack: Vikas Case & Meri Baat Card",
    hindiTitle: "मन की बात — विकास केस कार्ड, वर्कशीट व मेरी बात कार्ड",
    description:
      "Includes विकास (12 साल) Case Card, 'हम बोलते क्यों नहीं?' Group Worksheet, Private 'मेरी बात' Card (3 reflection lines), Workshop 3 Feedback Form, Attendance Sheet & Same-Evening Session Log.",
    category: "booklets",
    categoryLabel: "Takeaway & Cards",
    workshopCategory: "Workshop 3 (BOLO)",
    language: "Hindi / English (Bilingual)",
    pagesOrCards: "6 Printable Components",
    fileFormat: "A4 Printable Pack",
    sampleExcerpt:
      "मेरी बात (ये card सिर्फ़ आपका है। इसे कोई नहीं पढ़ेगा।): 1. आजकल मेरे अंदर जो चल रहा है, उसका नाम है — 2. मैं ज़्यादातर किसी को नहीं बताता/बताती, क्योंकि — 3. अगर मुझे किसी से बात करनी हो, तो मैं इनसे कर सकता/सकती हूं —",
    badgeColor: "#457B67",
    printNotes: "Read every line aloud. Never collect the 'मेरी बात' cards — they belong privately to the children.",
  },
  {
    id: "spoken-hindi-safeguarding",
    title: "Facilitator Guide: Safeguarding & Spoken Hindi Rules",
    hindiTitle: "फैसिलिटेटर गाइड — सुरक्षा नियम और बोलचाल की हिंदी",
    description:
      "Essential reference for youth facilitators: why we say 'मन का हाल' instead of 'मानसिक स्वास्थ्य' and 'भरोसा' instead of 'विश्वास', shelter safeguarding boundaries, and handling 'समझ आया?' vs 'मैं ठीक से बोल पाई?'.",
    category: "guides",
    categoryLabel: "Facilitator Guide",
    workshopCategory: "Full Program",
    language: "Hindi / English (Bilingual)",
    pagesOrCards: "Core Standards",
    fileFormat: "Facilitator Guide",
    sampleExcerpt:
      "Avoid book Hindi like भावनाएं, अभिव्यक्त करना, मानसिक स्वास्थ्य, सहानुभूति, विश्वास. Say feelings / जो अंदर चल रहा है, बोलना / बताना, मन का हाल, किसी की बात समझना, भरोसा.",
    badgeColor: "#2A9D8F",
    printNotes: "Mandatory pre-session read for every student facilitator before entering a shelter home.",
  },
];

export const feelingWordsWall = [
  {
    id: "khush",
    hindi: "खुश",
    english: "Happy",
    group: "Positive",
    color: "#2A9D8F",
    bgLight: "#E6F4F1",
    prompt: "ये कब होता है? (When does this happen?)",
    bodySignal: "चेहरे पर मुस्कान, मन में हल्कापन, बात करने का मन",
    tool: "अपने दोस्त या साथी के साथ ख़ुशी बाँटना और शुक्रिया कहना",
    opener: "आज मुझे बहुत अच्छा और खुश लग रहा है!",
  },
  {
    id: "gussa",
    hindi: "गुस्सा",
    english: "Angry",
    group: "Core",
    color: "#D95D39",
    bgLight: "#FBECE6",
    prompt: "ये कब होता है? — जब कोई बिना पूछे चीज़ ले ले या अन्याय हो",
    bodySignal: "मुट्ठियाँ भींचना, आवाज़ तेज़ होना, शरीर में गर्मी",
    tool: "रुको (10 तक गिनें / लंबी साँस) → सोचो → 'मुझे बुरा लगा जब...'",
    opener: "मुझे गुस्सा आ रहा है, मैं 10 second रुककर बात करूँगा।",
  },
  {
    id: "dar",
    hindi: "डर",
    english: "Scared",
    group: "Core",
    color: "#E76F51",
    bgLight: "#FDEEE9",
    prompt: "ये कब होता है? — जब गलती हो जाए या किसी चीज़ की चिंता हो",
    bodySignal: "दिल तेज़ धड़कना, चुप हो जाना, कुछ बोल न पाना",
    tool: "पास बैठे किसी भरोसेमंद इंसान को सिर्फ एक पहला वाक्य बोलना",
    opener: "मुझे आज अच्छा नहीं लग रहा।",
  },
  {
    id: "akela",
    hindi: "अकेला",
    english: "Lonely",
    group: "Core",
    color: "#457B67",
    bgLight: "#EBF2EE",
    prompt: "ये कब होता है? — जब लगे कि कोई हमारी बात समझ नहीं रहा",
    bodySignal: "चुप-चुप रहना, कोने में बैठना, देर तक जागते रहना",
    tool: "कुछ भी नहीं बोलना — बस किसी भरोसेमंद दोस्त के पास जाकर बैठ जाना",
    opener: "मुझे कुछ बताना है। सुन लोगे?",
  },
  {
    id: "chidchida",
    hindi: "चिड़चिड़ा",
    english: "Irritable",
    group: "Rarely Named",
    color: "#DDA15E",
    bgLight: "#FEF7EB",
    prompt: "ये कब होता है? — जब छोटी-छोटी बात पर भी झल्लाहट आए",
    bodySignal: "हर बात पर 'नहीं' कहना, भौंहें तनना, धैर्य कम होना",
    tool: "3-Second Pause लें और पहचानें: क्या यह गुस्सा है या थकान?",
    opener: "मुझे अभी थोड़ा समय चाहिए, मेरा मन चिड़चिड़ा हो रहा है।",
  },
  {
    id: "sharm",
    hindi: "शर्म",
    english: "Embarrassed",
    group: "Rarely Named",
    color: "#B54220",
    bgLight: "#FBECE6",
    prompt: "ये कब होता है? — जब सबके सामने कोई डांटे या गलती हो जाए",
    bodySignal: "सिर झुका लेना, कॉपी बंद कर देना, चुपचाप पीछे बैठ जाना",
    tool: "याद रखें: Feeling गलत नहीं होती। एक गलती से आप बुरे नहीं बनते।",
    opener: "सबके सामने बोलने पर मुझे बहुत बुरा और शर्मिंदा लगा।",
  },
  {
    id: "thaka-hua",
    hindi: "थका-हुआ",
    english: "Exhausted",
    group: "Rarely Named",
    color: "#5C5248",
    bgLight: "#F4ECE1",
    prompt: "ये कब होता है? — जब बहुत काम, पढ़ाई या सोच-सोचकर मन भारी हो",
    bodySignal: "कंधे झुकना, किसी काम में मन न लगना, चुप रहना",
    tool: "खुद को थोड़ा आराम दें; 'Pass' कहना बिल्कुल ठीक है।",
    opener: "आज मैं बहुत थका-हुआ महसूस कर रहा हूँ।",
  },
  {
    id: "jalan",
    hindi: "जलन",
    english: "Jealous",
    group: "Rarely Named",
    color: "#E76F51",
    bgLight: "#FEF4EB",
    prompt: "ये कब होता है? — जब लगे कि दूसरे को ज़्यादा मिला या ज़्यादा तारीफ़ मिली",
    bodySignal: "मन में खट्टापन, दूसरे से बात करने का मन न करना",
    tool: "इसे नाम दें — नाम मिलने से फीलिंग संभालनी आसान हो जाती है।",
    opener: "मुझे अंदर से थोड़ा बुरा और जलन जैसा लग रहा है।",
  },
  {
    id: "bechaini",
    hindi: "बेचैनी",
    english: "Restless / Anxious",
    group: "Rarely Named",
    color: "#D95D39",
    bgLight: "#FEF6DE",
    prompt: "ये कब होता है? — जब test, झगड़े या कल की बात को लेकर मन न टिके",
    bodySignal: "पैर हिलना, नींद न आना, मन इधर-उधर भागना",
    tool: "10 तक गिनकर लंबी साँस लें और 'मेरी बात' कार्ड में लिखें।",
    opener: "मेरे अंदर बहुत बेचैनी चल रही है।",
  },
  {
    id: "ummeed",
    hindi: "उम्मीद",
    english: "Hope",
    group: "Positive",
    color: "#2A9D8F",
    bgLight: "#E6F4F1",
    prompt: "ये कब होता है? — जब लगे कि अगली बार कुछ बेहतर हो सकता है",
    bodySignal: "आगे बढ़ने का हौसला, चेहरे पर हल्की चमक",
    tool: "अपना 'मेरा एक नियम' चुनें और पूरे हफ्ते निभाने की कोशिश करें।",
    opener: "मुझे उम्मीद है कि अगली बार मैं बेहतर कर पाऊँगा।",
  },
  {
    id: "bura-lagna",
    hindi: "बुरा लगना",
    english: "Hurt",
    group: "Core",
    color: "#874A27",
    bgLight: "#FAF0E4",
    prompt: "ये कब होता है? — जब कोई मज़ाक उड़ाए या दोस्त अनदेखा करे",
    bodySignal: "गले में भारीपन, मज़ाक में बात टाल देना या चुप हो जाना",
    tool: "बिना इल्ज़ाम लगाए बोलें: 'मुझे बुरा लगा जब...'",
    opener: "मुझे बुरा लगा जब आपने सबके सामने मेरी बात का मज़ाक बनाया।",
  },
  {
    id: "garv",
    hindi: "गर्व",
    english: "Proud",
    group: "Positive",
    color: "#457B67",
    bgLight: "#EBF2EE",
    prompt: "ये कब होता है? — जब आपने कोई मुश्किल काम ईमानदारी से किया हो",
    bodySignal: "सीना तनना, खुद पर भरोसा महसूस होना",
    tool: "अपनी छोटी-सी जीत को पहचानें — 'एक चीज़ जो मैं अच्छे से करता हूँ'!",
    opener: "आज मैंने खुद को संभालकर बात की, मुझे खुद पर गर्व है।",
  },
];
