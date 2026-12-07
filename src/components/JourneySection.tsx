"use client";

import React, { useState } from "react";
import {
  Sparkles,
  CheckCircle2,
  Clock,
  Users,
  BookOpen,
  FileText,
  ChevronDown,
  ChevronUp,
  Wrench,
  Hand,
} from "lucide-react";

interface WorkshopData {
  number: number;
  hindiTitle: string;
  transliteration: string;
  workshopName: string;
  englishTitle: string;
  shortDescription: string;
  keyLearning: string;
  takeawayTool: string;
  takeawayToolDetail: string;
  themeColor: string;
  lightBg: string;
  borderColor: string;
  badgeColor: string;
  ageGroup: string;
  duration: string;
  format: string;
  flowSteps: { minute: string; title: string; desc: string }[];
  hindiQuote: string;
  englishQuote: string;
}

const workshops: WorkshopData[] = [
  {
    number: 1,
    hindiTitle: "रुको",
    transliteration: "RUKO",
    workshopName: "मेरा मन, मेरा रिएक्शन",
    englishTitle: "Stop. Recognise what you are feeling.",
    shortDescription:
      "Introduce children to the Trigger → Feeling → Reaction → Result cycle through the Corner Game ('आप क्या करते?') and help them recognise their own behavioural patterns.",
    keyLearning:
      "एक ही situation थी, लेकिन reactions अलग थे। इसका मतलब reaction situation से नहीं आता, हमारे अंदर से आता है। Feeling गलत नहीं होती — हम अपना Reaction चुन सकते हैं।",
    takeawayTool: "रुको – सोचो – बोलो + मेरा Reaction Card",
    takeawayToolDetail:
      "10-second calm breath ('रुको'), asking 'मुझे सच में चाहिए क्या?' ('सोचो'), speaking with 'मुझे बुरा लगा जब...' ('बोलो'), plus a private Reaction Card.",
    themeColor: "#D95D39",
    lightBg: "#FBECE6",
    borderColor: "#F4CEBF",
    badgeColor: "#B54220",
    ageGroup: "10–14 Years",
    duration: "90 Mins",
    format: "Corner Game • 4-Box Cycle • Pair Practice",
    flowSteps: [
      {
        minute: "0–10 min",
        title: "Welcome, Ground Rules & Rapport ('एक अच्छी बात')",
        desc: "Establish the 3 core rules (यहीं रहेगा, कोई नहीं हँसेगा, 'Pass' का हक़) and warm up with one thing each child does well.",
      },
      {
        minute: "10–30 min",
        title: "Activity 1: Corner Game – 'आप क्या करते?'",
        desc: "4 corners (गुस्सा करना, चुप हो जाना, मज़ाक में टालना, बात करके सुलझाना) across 4 everyday school/friend situations.",
      },
      {
        minute: "30–50 min",
        title: "Activity 2: Trigger → Feeling → Reaction → Result",
        desc: "Map 'क्या हुआ → अंदर क्या महसूस हुआ → मैंने क्या किया → फिर क्या हुआ' and reframe stubbornness as strength.",
      },
      {
        minute: "50–90 min",
        title: "Energiser + 'रुको, सोचो, बोलो' + Mera Reaction Card",
        desc: "3-round pair practice with relatable prompts, followed by private reflection on Mera Reaction Card (never collected).",
      },
    ],
    hindiQuote: "ज़िद्दी होना कमज़ोरी नहीं है। ताक़त सही दिशा में लगानी होती है।",
    englishQuote:
      "Being strong-willed is not a weakness; strength just needs the right direction.",
  },
  {
    number: 2,
    hindiTitle: "सोचो",
    transliteration: "SOCHO",
    workshopName: "सही रास्ता, सही फैसला",
    englishTitle: "Think. Understand your reactions and choices.",
    shortDescription:
      "Help children see what happens after a reaction through 'Behaviour Detective' (4 relatable cases) and 'आप क्या करेंगे?' dilemma cards, plus 4 practical 3-second respect habits.",
    keyLearning:
      "हर बार दो रास्ते होते हैं। और दोनों की एक वजह होती है। मुश्किल ये नहीं है कि सही क्या है — मुश्किल ये है कि सही करना आसान नहीं होता।",
    takeawayTool: "हमारे 7 नियम + मेरा एक नियम Card + इज्जत 3 Second में",
    takeawayToolDetail:
      "Children write, vote on, and sign their own 7 group rules ('मैं नहीं बनाऊंगी — आप बनाएंगे'), pick 1 personal rule for the week, and practice 4 3-second respect actions.",
    themeColor: "#DDA15E",
    lightBg: "#FEF7EB",
    borderColor: "#F3DEC0",
    badgeColor: "#9A6510",
    ageGroup: "10–14 Years",
    duration: "60–75 Mins",
    format: "Behaviour Detective • Dilemma Cards • 7 Rules Vote",
    flowSteps: [
      {
        minute: "0–10 min",
        title: "Welcome & Recap (Ask, Do Not Tell)",
        desc: "Check who tried रुको-सोचो-बोलो — normalizing 'नहीं चला, पहली बार में किसी से नहीं होता।'",
      },
      {
        minute: "10–28 min",
        title: "Activity 1: Behaviour Detective (रोहन, सिमरन, कार्तिक, आयशा)",
        desc: "4 groups analyse 4 fictional cases using the 5-box worksheet, spotting silence, fear, and humour as shields.",
      },
      {
        minute: "28–45 min",
        title: "Activity 2 & 3: 'आप क्या करेंगे?' Cards + Rhythm Energiser",
        desc: "Groups tackle 6 tough dilemmas and must give one good reason for the OTHER choice before deciding.",
      },
      {
        minute: "45–75 min",
        title: "Activity 4 & 5: इज्जत 3 Second में + हमारे 7 नियम + मेरा एक नियम",
        desc: "Practice 4 3-second respect actions (नाम, देखना, थैंक यू, सॉरी), then vote on & sign the group's own 7 rules.",
      },
    ],
    hindiQuote: "जो खुद अपने नियम बना सकता है, वो खुद अपना रास्ता भी बना सकता है।",
    englishQuote:
      "Those who can build their own rules can build their own path forward.",
  },
  {
    number: 3,
    hindiTitle: "बोलो",
    transliteration: "BOLO",
    workshopName: "मन की बात",
    englishTitle: "Speak. Express what you feel and ask for support.",
    shortDescription:
      "Give children 12 spoken-Hindi feeling words for the shelter wall, normalise why staying silent happens ('हम बोलते क्यों नहीं?'), and practice 3 small conversation openers.",
    keyLearning:
      "जब हमें पता नहीं होता कि अंदर क्या चल रहा है, तब वो सबसे भारी लगता है। नाम मिलने से फीलिंग जाती नहीं है, पर संभालनी आसान हो जाती है।",
    takeawayTool: "12 Wall Feeling Cards + 3 Conversation Openers + मेरी बात Card",
    takeawayToolDetail:
      "3 openers: 'मुझे कुछ बताना है। सुन लोगे?', 'मुझे आज अच्छा नहीं लग रहा।', and sitting quietly next to someone — plus a private मेरी बात Card.",
    themeColor: "#457B67",
    lightBg: "#EBF2EE",
    borderColor: "#C5DDD1",
    badgeColor: "#265E4C",
    ageGroup: "10–14 Years",
    duration: "60 Mins",
    format: "12 Wall Words • विकास Case • 3 Openers",
    flowSteps: [
      {
        minute: "0–8 min",
        title: "Welcome & Safeguarding Rules",
        desc: "Affirm that 'Pass' works everywhere and nobody is ever required to share anything personal.",
      },
      {
        minute: "8–20 min",
        title: "Activity 1: 'फीलिंग का नाम' (12 Feeling Words on the Wall)",
        desc: "Introduce 12 words (खुश, गुस्सा, डर, अकेला, चिड़चिड़ा, शर्म, थका-हुआ, जलन, बेचैनी, उम्मीद, बुरा लगना, गर्व) and tape them permanently to the wall.",
      },
      {
        minute: "20–34 min",
        title: "Activity 2: 'हम बोलते क्यों नहीं?' (विकास, 12 साल)",
        desc: "Explore why Vikas stayed quiet — validating real shelter fears (कोई सुनेगा नहीं, बात फैल जाएगी) without preaching.",
      },
      {
        minute: "34–60 min",
        title: "Activity 3 & 4: 'बात शुरू कैसे करें' + मेरी बात Card",
        desc: "Practice the 3 openers in pairs (including sitting quietly next to someone), then fill the private मेरी बात Card.",
      },
    ],
    hindiQuote:
      "अकेले उठाना मुश्किल होता है; नाम मिल जाए तो फीलिंग संभालनी आसान हो जाती है।",
    englishQuote:
      "A feeling you can name is easier to carry than one you cannot.",
  },
];

export default function JourneySection() {
  const [activeTab, setActiveTab] = useState<number>(1);
  const [showFlow, setShowFlow] = useState<boolean>(false);

  const activeWorkshop =
    workshops.find((w) => w.number === activeTab) ?? workshops[0];

  return (
    <section
      id="journey"
      className="py-16 sm:py-24 bg-[#FFFDF9] border-t border-[#EBDDCE] scroll-mt-20"
      aria-label="The Journey: Three Workshops"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#FAF0E4] border border-[#E5D5C2] text-xs font-bold text-[#B54220] uppercase tracking-wider mb-4">
            <Sparkles className="w-4 h-4 text-[#D95D39]" />
            <span>The Workshop Methodology • कार्यशाला श्रृंखला</span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-extrabold text-[#25201B] tracking-tight">
            Three Steps. One Stronger Voice.
          </h2>

          <p className="mt-4 text-base sm:text-lg text-[#5A4E42] leading-relaxed">
            Three sequential, interactive workshops that take a child from
            noticing their reactions to choosing thoughtfully and speaking up safely.
          </p>
        </div>

        {/* Clean 3-Stage Stepper Tabs */}
        <div className="mt-12 relative">
          <div
            className="hidden md:block absolute top-1/2 left-[16%] right-[16%] -translate-y-1/2 h-0.5 bg-gradient-to-r from-[#D95D39] via-[#DDA15E] to-[#457B67] opacity-30 pointer-events-none"
            aria-hidden="true"
          />

          <div className="relative z-10 grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
            {workshops.map((ws) => {
              const isActive = activeTab === ws.number;
              return (
                <button
                  key={ws.number}
                  type="button"
                  onClick={() => {
                    setActiveTab(ws.number);
                    setShowFlow(false);
                  }}
                  className={`flex items-center gap-4 p-4 sm:p-5 rounded-2xl transition-all duration-200 text-left cursor-pointer ${
                    isActive
                      ? "bg-white shadow-md border-2"
                      : "bg-[#FAF5EC]/80 hover:bg-white border border-[#E8DACB]"
                  }`}
                  style={{
                    borderColor: isActive ? ws.themeColor : "#E8DACB",
                  }}
                >
                  <div
                    className="w-12 h-12 rounded-xl flex items-center justify-center font-black text-lg text-white shrink-0 shadow-xs"
                    style={{ backgroundColor: ws.themeColor }}
                  >
                    0{ws.number}
                  </div>

                  <div className="min-w-0">
                    <div className="flex items-baseline gap-2">
                      <span className="font-hindi text-xl font-black text-[#25201B]">
                        {ws.hindiTitle}
                      </span>
                      <span className="text-xs font-bold text-[#766759] uppercase tracking-wider">
                        {ws.transliteration}
                      </span>
                    </div>
                    <div className="font-hindi text-xs font-semibold text-[#5A4E42] truncate mt-0.5">
                      {ws.workshopName}
                    </div>
                    <div
                      className="text-[11px] font-bold mt-1"
                      style={{ color: ws.badgeColor }}
                    >
                      Workshop {ws.number} • {ws.duration}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Clean Active Workshop Showcase Card */}
        <div
          key={activeWorkshop.number}
          className="mt-8 rounded-3xl bg-white border border-[#E8DACB] p-6 sm:p-10 lg:p-12 shadow-lg transition-all duration-300"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Left Column: Clean Editorial Content */}
            <div className="lg:col-span-7 space-y-6">
              {/* Meta Pills */}
              <div className="flex flex-wrap items-center gap-2.5 text-xs font-semibold text-[#6A5D50]">
                <span
                  className="font-bold uppercase tracking-wider px-3 py-1 rounded-full text-white"
                  style={{ backgroundColor: activeWorkshop.themeColor }}
                >
                  Stage {activeWorkshop.number} of 3
                </span>
                <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-[#FAF5ED] border border-[#EBDDCE]">
                  <Clock className="w-3.5 h-3.5" />
                  {activeWorkshop.duration}
                </span>
                <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-[#FAF5ED] border border-[#EBDDCE]">
                  <Users className="w-3.5 h-3.5" />
                  Ages {activeWorkshop.ageGroup}
                </span>
              </div>

              {/* Title & Description */}
              <div>
                <div className="flex flex-wrap items-baseline gap-3">
                  <h3 className="font-hindi text-3xl sm:text-4xl font-black text-[#25201B]">
                    {activeWorkshop.hindiTitle} ({activeWorkshop.transliteration})
                  </h3>
                  <span
                    className="font-hindi text-lg font-bold"
                    style={{ color: activeWorkshop.badgeColor }}
                  >
                    {activeWorkshop.workshopName}
                  </span>
                </div>
                <h4 className="mt-1.5 text-lg sm:text-xl font-bold text-[#3D3126]">
                  {activeWorkshop.englishTitle}
                </h4>
                <p className="mt-3 text-sm sm:text-base text-[#5A4E42] leading-relaxed">
                  {activeWorkshop.shortDescription}
                </p>
              </div>

              {/* Clean Borderless Key Learning & Takeaway Tool */}
              <div className="space-y-4 pt-2 border-t border-[#F0E5D8]">
                <div
                  className="pl-4 border-l-3"
                  style={{ borderColor: activeWorkshop.themeColor }}
                >
                  <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#6A5D50]">
                    <CheckCircle2
                      className="w-4 h-4"
                      style={{ color: activeWorkshop.themeColor }}
                    />
                    <span>Key Learning • मुख्य सीख</span>
                  </div>
                  <p className="mt-1 font-hindi text-sm sm:text-base text-[#25201B] font-medium leading-relaxed">
                    {activeWorkshop.keyLearning}
                  </p>
                </div>

                <div
                  className="pl-4 border-l-3"
                  style={{ borderColor: activeWorkshop.themeColor }}
                >
                  <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#6A5D50]">
                    <Wrench
                      className="w-4 h-4"
                      style={{ color: activeWorkshop.themeColor }}
                    />
                    <span>Takeaway Tool • आज का उपाय</span>
                  </div>
                  <p className="mt-1 font-bold text-sm sm:text-base text-[#25201B]">
                    {activeWorkshop.takeawayTool}
                  </p>
                  <p className="mt-0.5 text-xs sm:text-sm text-[#66584B]">
                    {activeWorkshop.takeawayToolDetail}
                  </p>
                </div>
              </div>

              {/* Clean Action Row */}
              <div className="pt-4 border-t border-[#F0E5D8] flex flex-wrap items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => setShowFlow(!showFlow)}
                  className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-[#5C5044] hover:text-[#D95D39] transition-colors cursor-pointer"
                >
                  {showFlow ? (
                    <>
                      <ChevronUp className="w-4 h-4" />
                      <span>Hide Lesson Flow</span>
                    </>
                  ) : (
                    <>
                      <ChevronDown className="w-4 h-4" />
                      <span>View 4-Part Lesson Flow</span>
                    </>
                  )}
                </button>

                <a
                  href={`/print/ws${activeWorkshop.number}-script`}
                  className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold px-4 py-2 rounded-full text-white shadow-xs hover:opacity-95 transition-all"
                  style={{ backgroundColor: activeWorkshop.themeColor }}
                >
                  <FileText className="w-4 h-4" />
                  <span>Open Workshop {activeWorkshop.number} Script &amp; Print</span>
                </a>
              </div>
            </div>

            {/* Right Column: Visual Card + Integrated Quote */}
            <div className="lg:col-span-5">
              <div
                className="rounded-2xl p-6 sm:p-8 border flex flex-col items-center text-center"
                style={{
                  backgroundColor: activeWorkshop.lightBg,
                  borderColor: activeWorkshop.borderColor,
                }}
              >
                <div className="w-full max-w-[240px] h-[160px] flex items-center justify-center">
                  {activeWorkshop.number === 1 && (
                    <div
                      className="w-32 h-32 rounded-full bg-white shadow-sm flex items-center justify-center p-2"
                      aria-label="Illustration for Ruko workshop: calm pause hand symbol"
                    >
                      <div className="w-full h-full rounded-full border-2 border-dashed border-[#D95D39]/70 flex items-center justify-center bg-[#FBECE6]/40">
                        <Hand className="w-12 h-12 text-[#D95D39]" strokeWidth={2} />
                      </div>
                    </div>
                  )}

                  {activeWorkshop.number === 2 && (
                    <svg
                      viewBox="0 0 200 160"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                      className="w-full h-full"
                      aria-label="Illustration for Socho workshop: choice compass and pause button"
                    >
                      <rect
                        x="45"
                        y="25"
                        width="110"
                        height="110"
                        rx="24"
                        fill="#FFFFFF"
                        stroke="#DDA15E"
                        strokeWidth="3"
                      />
                      <rect
                        x="82"
                        y="56"
                        width="12"
                        height="48"
                        rx="6"
                        fill="#DDA15E"
                      />
                      <rect
                        x="106"
                        y="56"
                        width="12"
                        height="48"
                        rx="6"
                        fill="#DDA15E"
                      />
                    </svg>
                  )}

                  {activeWorkshop.number === 3 && (
                    <svg
                      viewBox="0 0 200 160"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                      className="w-full h-full"
                      aria-label="Illustration for Bolo workshop: safe speech bubble"
                    >
                      <circle cx="100" cy="80" r="60" fill="#FFFFFF" />
                      <path
                        d="M65 75C65 58 80 45 100 45C120 45 135 58 135 75C135 92 120 105 100 105C94 105 88 103 83 100L65 107L70 92C67 87 65 81 65 75Z"
                        fill="#457B67"
                      />
                      <path
                        d="M93 72C93 69 96 66 100 66C104 66 107 69 107 72C107 77 100 83 100 83C100 83 93 77 93 72Z"
                        fill="#FFFFFF"
                      />
                    </svg>
                  )}
                </div>

                <div className="text-xs font-bold text-[#45372B] mt-2">
                  {activeWorkshop.format}
                </div>

                <div className="mt-5 pt-5 border-t border-black/10 w-full">
                  <p className="font-hindi text-sm font-semibold text-[#25201B] leading-relaxed">
                    &ldquo;{activeWorkshop.hindiQuote}&rdquo;
                  </p>
                  <p className="mt-1.5 text-xs text-[#6A5D50] italic">
                    &ldquo;{activeWorkshop.englishQuote}&rdquo;
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Expandable 4-Part Lesson Flow (Collapsed by default for cleanliness) */}
          {showFlow && (
            <div className="mt-8 pt-6 border-t border-[#EBDDCE] animate-in fade-in duration-200">
              <h5 className="text-xs font-bold uppercase tracking-wider text-[#8A4A22] mb-4 flex items-center gap-1.5">
                <BookOpen className="w-4 h-4" />
                <span>Session Flow ({activeWorkshop.duration})</span>
              </h5>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {activeWorkshop.flowSteps.map((step, idx) => (
                  <div
                    key={idx}
                    className="p-4 rounded-2xl bg-[#FAF5EB] border border-[#E8DACB]"
                  >
                    <span className="inline-block text-[11px] font-bold text-[#B54220] bg-white px-2.5 py-0.5 rounded-full border border-[#E8DACB]">
                      {step.minute}
                    </span>
                    <h6 className="mt-2 font-bold text-sm text-[#25201B]">
                      {step.title}
                    </h6>
                    <p className="mt-1 text-xs text-[#5C5044] leading-relaxed">
                      {step.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
