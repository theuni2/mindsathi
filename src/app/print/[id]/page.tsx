import React from "react";
import { notFound } from "next/navigation";
import { toolkitResources, feelingWordsWall } from "@/data/toolkitData";
import PrintToolbar from "@/components/PrintToolbar";

export function generateStaticParams() {
  return toolkitResources.map((r) => ({ id: r.id }));
}

function CutLine() {
  return (
    <div className="my-6 flex items-center gap-3 text-xs text-[#6A5D50] select-none">
      <div className="flex-1 border-t border-dashed border-[#8C7A6A]" />
      <span>✂ cut here ✂</span>
      <div className="flex-1 border-t border-dashed border-[#8C7A6A]" />
    </div>
  );
}

export default async function PrintResourcePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const resource = toolkitResources.find((r) => r.id === id);

  if (!resource) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-[#F4ECE1] print:bg-white text-[#1A1613]">
      <PrintToolbar title={resource.title} />

      <main className="max-w-4xl mx-auto p-6 sm:p-10 my-6 print:my-0 print:p-4 bg-white shadow-lg print:shadow-none rounded-2xl print:rounded-none border border-[#E8DACB] print:border-0">
        {/* Document Header */}
        <header className="border-b-2 border-[#25201B] pb-4 mb-6 flex flex-col sm:flex-row sm:items-end justify-between gap-2">
          <div>
            <div className="text-xs font-bold uppercase tracking-widest text-[#B54220] print:text-black">
              MindSaathi (माइंडसाथी) • {resource.workshopCategory}
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-[#25201B] mt-1">
              {resource.title}
            </h1>
            <p className="font-hindi text-base font-bold text-[#5C5044] mt-0.5">
              {resource.hindiTitle}
            </p>
          </div>
          <div className="text-xs text-[#6A5D50] text-left sm:text-right">
            <div>{resource.fileFormat}</div>
            <div>{resource.language}</div>
          </div>
        </header>

        {/* Workshop 1 Script */}
        {id === "ws1-script" && (
          <article className="space-y-6 text-sm leading-relaxed">
            <div className="p-4 rounded-xl bg-[#FAF5EB] border border-[#E8DACB]">
              <h2 className="font-bold text-base mb-2">Workshop Objective – 1</h2>
              <p className="text-xs text-[#5C5044] mb-2">
                Duration: 90 Minutes | Age Group: 10–14 years
              </p>
              <ul className="list-disc pl-5 space-y-1">
                <li>Understand what triggers emotions.</li>
                <li>Learn the Trigger → Feeling → Reaction → Result cycle.</li>
                <li>Recognize one of their own behavioural patterns.</li>
                <li>Practise &ldquo;रुको, सोचो, बोलो.&rdquo;</li>
                <li>Leave with one practical tool they can use in everyday life.</li>
              </ul>
            </div>

            <section>
              <h2 className="text-lg font-bold border-b border-[#EADFD0] pb-1 mb-3">
                1. Welcome & Ground Rules (0–10 Minutes)
              </h2>
              <p className="font-hindi bg-[#FFFDF9] p-3 rounded-lg border border-[#EADFD0] mb-3">
                <strong>Opening:</strong> &ldquo;नमस्ते सबको! मेरा नाम अन्या है। मैं आठवीं class में पढ़ती हूँ — यानी आप में से कई लोगों से बस थोड़ी सी बड़ी हूँ। मैं यहाँ कुछ सिखाने नहीं आई हूँ। आज हम साथ में कुछ समझेंगे।&rdquo;
              </p>
              <p className="font-hindi bg-[#FFFDF9] p-3 rounded-lg border border-[#EADFD0] mb-3">
                <strong>Short Intro:</strong> &ldquo;हम सबकी life में ऐसी situations आती हैं जहाँ हम बिना सोचे react कर देते हैं। कभी गुस्सा आता है, कभी हम चुप हो जाते हैं, कभी मज़ाक में बात टाल देते हैं। लेकिन क्या आपने कभी सोचा है कि ऐसा क्यों होता है? आज हम यही समझेंगे कि हमारे reactions कहाँ से आते हैं और क्या हम उन्हें थोड़ा बेहतर बना सकते हैं।&rdquo;
              </p>
              <div className="p-3 rounded-lg border border-[#D8C9B9]">
                <strong>Ensure these three rules are included on chart paper:</strong>
                <ol className="list-decimal pl-5 mt-1 font-hindi space-y-1">
                  <li>जो यहाँ बोला जाएगा, वो यहीं रहेगा।</li>
                  <li>कोई किसी पर हँसेगा नहीं।</li>
                  <li>&ldquo;Pass&rdquo; कहने का हक़ सबको है।</li>
                </ol>
              </div>
              <p className="mt-3 font-hindi">
                <strong>Rapport Building:</strong> &ldquo;अपना नाम बताइए और एक चीज़ जो आप अच्छे से करते हैं।&rdquo; (If a child says &ldquo;कुछ नहीं&rdquo;: &ldquo;मुझे यक़ीन नहीं हो रहा। मैं थोड़ी देर बाद आपके पास वापस आऊँगी।&rdquo;)
              </p>
            </section>

            <section>
              <h2 className="text-lg font-bold border-b border-[#EADFD0] pb-1 mb-3">
                2. Activity 1: Corner Game – &ldquo;आप क्या करते?&rdquo;
              </h2>
              <p className="mb-2">
                <strong>Four Corners:</strong> गुस्सा करना • चुप हो जाना • मज़ाक में टाल देना • बात करके सुलझाना
              </p>
              <p className="font-hindi italic mb-2">
                &ldquo;मैं एक situation बताऊँगी। एक second सोचिए — आप सच में क्या करते? जो करना चाहिए वो नहीं, जो आप सच में करते हैं।&rdquo;
              </p>
              <ol className="list-decimal pl-5 space-y-1">
                <li>Teacher criticised your homework.</li>
                <li>Best friend ignored you.</li>
                <li>Someone took your belongings.</li>
                <li>You were asked to do something you dislike.</li>
              </ol>
              <p className="mt-2 font-hindi font-semibold">
                Key Learning: &ldquo;एक ही situation थी, लेकिन reactions अलग थे। इसका मतलब reaction situation से नहीं आता, हमारे अंदर से आता है।&rdquo;
              </p>
            </section>

            <section>
              <h2 className="text-lg font-bold border-b border-[#EADFD0] pb-1 mb-3">
                3. Activity 2: Trigger → Feeling → Reaction → Result
              </h2>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 font-hindi text-center my-3">
                <div className="p-2.5 border border-[#25201B] rounded-lg">
                  <strong>Trigger</strong>
                  <div className="text-xs">क्या हुआ</div>
                </div>
                <div className="p-2.5 border border-[#25201B] rounded-lg">
                  <strong>Feeling</strong>
                  <div className="text-xs">अंदर क्या महसूस हुआ</div>
                </div>
                <div className="p-2.5 border border-[#25201B] rounded-lg">
                  <strong>Reaction</strong>
                  <div className="text-xs">मैंने क्या किया</div>
                </div>
                <div className="p-2.5 border border-[#25201B] rounded-lg">
                  <strong>Result</strong>
                  <div className="text-xs">फिर क्या हुआ</div>
                </div>
              </div>
              <p className="font-hindi font-semibold">
                Important Learning: &ldquo;Feeling गलत नहीं होती। Reaction चुन सकते हैं।&rdquo; | Reframe: &ldquo;ज़िद्दी होना कमज़ोरी नहीं है। ताक़त सही दिशा में लगानी होती है।&rdquo;
              </p>
            </section>

            <section>
              <h2 className="text-lg font-bold border-b border-[#EADFD0] pb-1 mb-3">
                4. Activity 3 & 4: Energiser + रुको, सोचो, बोलो
              </h2>
              <p className="mb-2 text-xs text-[#5C5044]">
                2–3 minute clap-and-repeat rhythm energiser before introducing the practical tool:
              </p>
              <ul className="space-y-2 font-hindi">
                <li>
                  <strong>रुको:</strong> &ldquo;दस तक गिनिए, मन में। या एक लंबी साँस लीजिए। सिर्फ़ दस second। Reaction का सबसे ख़राब हिस्सा पहले दस second में निकलता है।&rdquo;
                </li>
                <li>
                  <strong>सोचो:</strong> &ldquo;एक सवाल पूछिए ख़ुद से: मुझे सच में चाहिए क्या? और क्या ये reaction मुझे वो दिलाएगा?&rdquo;
                </li>
                <li>
                  <strong>बोलो:</strong> &ldquo;अब बोलिए — पर शांति से। शुरुआत इस तरह कीजिए: &lsquo;मुझे बुरा लगा जब...&rsquo; इसमें आप किसी पर इल्ज़ाम नहीं लगा रहे, अपनी बात कह रहे हैं।&rdquo;
                </li>
              </ul>
              <div className="mt-3 p-3 rounded-lg bg-[#FAF5EB] border border-[#E8DACB]">
                <strong>Pair Practice Prompts (3 rounds, 2 min each):</strong>
                <ul className="list-disc pl-5 mt-1 font-hindi">
                  <li>&ldquo;तुम्हारी वजह से हम game हार गए।&rdquo;</li>
                  <li>&ldquo;ये तुमसे नहीं होगा, रहने दो।&rdquo;</li>
                  <li>&ldquo;मैंने तुम्हें बुलाया था। तुम आए क्यों नहीं?&rdquo;</li>
                </ul>
              </div>
            </section>

            <section>
              <h2 className="text-lg font-bold border-b border-[#EADFD0] pb-1 mb-3">
                5. Activity 5: Mera Reaction Card & Closing
              </h2>
              <p className="mb-2">
                <strong>Important:</strong> Do NOT collect the cards. They belong privately to the children.
              </p>
              <p className="font-hindi font-semibold">
                Closing Message: &ldquo;इस कमरे में हर किसी ने कुछ मुश्किल देखा है। फिर भी हम सब यहाँ बैठे हैं, सीख रहे हैं और आगे बढ़ रहे हैं।&rdquo;
              </p>
            </section>
          </article>
        )}

        {/* Workshop 1 Printable Pack */}
        {id === "ws1-printable-pack" && (
          <div className="space-y-8 text-sm">
            <div className="p-3 rounded-lg bg-[#FAF5EB] border border-[#E8DACB] text-xs">
              <strong>BEFORE SATURDAY:</strong> Everything here prints on plain A4 in black and white. Cut the case cards, reaction cards and feedback slips at home.
            </div>

            {/* Corner Signs */}
            <section>
              <h2 className="text-base font-bold uppercase tracking-wider mb-3">
                Corner Signs (Tape to four corners)
              </h2>
              <div className="grid grid-cols-2 gap-4">
                {[
                  { hi: "गुस्सा करना", en: "Getting angry" },
                  { hi: "चुप हो जाना", en: "Going quiet" },
                  { hi: "मज़ाक में टालना", en: "Laughing it off" },
                  { hi: "बात करके सुलझाना", en: "Talking it out" },
                ].map((c, idx) => (
                  <div
                    key={idx}
                    className="border-2 border-[#25201B] p-6 text-center rounded-xl"
                  >
                    <div className="font-hindi text-2xl font-black">{c.hi}</div>
                    <div className="text-sm text-[#5C5044] mt-1">{c.en}</div>
                  </div>
                ))}
              </div>
            </section>

            <CutLine />

            {/* Mera Reaction Card (2 per page) */}
            <section className="space-y-4">
              {[1, 2].map((copy) => (
                <div key={copy}>
                  <div className="border-2 border-[#25201B] p-5 rounded-xl">
                    <div className="text-center mb-3">
                      <h3 className="font-hindi text-lg font-extrabold">
                        मेरा Reaction Card
                      </h3>
                      <p className="font-hindi text-xs italic text-[#5C5044]">
                        ये card सिर्फ़ आपका है। कोई इसे नहीं पढ़ेगा।
                      </p>
                    </div>
                    <div className="space-y-4 font-hindi text-sm">
                      <div>1. मुझे सबसे ज़्यादा गुस्सा या बुरा तब लगता है जब — ___________________________</div>
                      <div>2. उस वक़्त मैं आमतौर पर ये करता / करती हूँ — _________________________________</div>
                      <div>3. उसके बाद आमतौर पर ये होता है — ________________________________________</div>
                      <div>4. अगली बार मैं ये try करूँगा / करूँगी — _____________________________________</div>
                    </div>
                    <div className="mt-4 pt-2 border-t border-[#D8C9B9] text-center font-hindi font-bold text-xs tracking-wider">
                      रुको → सोचो → बोलो
                    </div>
                  </div>
                  {copy === 1 && <CutLine />}
                </div>
              ))}
            </section>

            {/* Baseline Scale */}
            <section className="border-t-2 border-[#25201B] pt-6">
              <h2 className="text-lg font-extrabold">
                Baseline scale — पहले और बाद में
              </h2>
              <p className="text-xs text-[#5C5044] mt-1">
                Run at the START of Workshop 1 and again at the END of Workshop 4. No names — use a code number.
              </p>
              <div className="mt-3 text-xs font-hindi">
                मेरा code number: ____________ &nbsp;&nbsp; उम्र: ______ &nbsp;&nbsp; तारीख़: ______________
              </div>
              <table className="w-full mt-3 border-collapse border border-[#25201B] text-xs font-hindi">
                <thead>
                  <tr className="bg-[#FAF5EB]">
                    <th className="border border-[#25201B] p-2 text-left">#</th>
                    <th className="border border-[#25201B] p-2 text-left">कथन</th>
                    <th className="border border-[#25201B] p-2 text-center">बिल्कुल नहीं</th>
                    <th className="border border-[#25201B] p-2 text-center">थोड़ा-सा</th>
                    <th className="border border-[#25201B] p-2 text-center">हाँ, पूरा</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    "मुझे पता है कि मुझे गुस्सा क्यों आता है",
                    "गुस्सा आने पर मैं ख़ुद को संभाल सकता / सकती हूँ",
                    "मुझे पता है कि मैं किन चीज़ों में अच्छा / अच्छी हूँ",
                    "मुझे पता है कि मैं आगे चलकर क्या बन सकता / सकती हूँ",
                    "मुझे पता है कि पढ़ाई मेरे किस काम आएगी",
                    "मुश्किल वक़्त में मेरे पास बात करने के लिए कोई है",
                  ].map((q, idx) => (
                    <tr key={idx}>
                      <td className="border border-[#25201B] p-2">{idx + 1}</td>
                      <td className="border border-[#25201B] p-2">{q}</td>
                      <td className="border border-[#25201B] p-2 text-center">☐</td>
                      <td className="border border-[#25201B] p-2 text-center">☐</td>
                      <td className="border border-[#25201B] p-2 text-center">☐</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </section>
          </div>
        )}

        {/* Workshop 2 Script */}
        {id === "ws2-script" && (
          <article className="space-y-6 text-sm leading-relaxed">
            <div className="p-4 rounded-xl bg-[#FEF7EB] border border-[#F3DEC0]">
              <h2 className="font-bold text-base">
                सही रास्ता, सही फैसला (Sahi Rasta, Sahi Faisla) — Workshop 2 of 4
              </h2>
              <p className="text-xs text-[#5C5044] mt-1">
                Every choice has a result — and respect is a skill.
              </p>
              <p className="mt-2 text-xs">
                <strong>If running late:</strong> Drop the आप क्या करेंगे? Cards first, then the energiser. Never cut the 7 नियम activity or the closing. Check the clock at minute 45.
              </p>
            </div>

            <section>
              <h2 className="text-lg font-bold border-b border-[#EADFD0] pb-1 mb-2">
                1. Welcome, Recap & Rules
              </h2>
              <p className="font-hindi mb-2">
                &ldquo;कोई बता सकता है — पिछली बार हमने कौन से तीन शब्द सीखे थे?&rdquo; (रुको, सोचो, बोलो)
              </p>
              <p className="font-hindi mb-2">
                &ldquo;किसी ने रुको-सोचो-बोलो try किया? चला या नहीं चला — दोनों बता सकते हैं। नहीं चला — ये भी सही जवाब है। पहली बार में किसी से नहीं होता।&rdquo;
              </p>
              <p className="font-hindi font-semibold">
                Agenda line: &ldquo;आज के आखिर में हम सब मिलकर अपने लिए कुछ नियम बनाएंगे। मैं नहीं बनाऊंगी — आप बनाएंगे।&rdquo;
              </p>
            </section>

            <section>
              <h2 className="text-lg font-bold border-b border-[#EADFD0] pb-1 mb-2">
                2. Activity 1: Behaviour Detective
              </h2>
              <p className="mb-2">
                4 groups, 4 cases. Read each case aloud yourself. Groups fill 5 boxes: क्या हुआ? / उसे कैसा लगा होगा? / उसने क्या किया? / फिर क्या हुआ? / वो और क्या कर सकता था?
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                <div className="p-3 rounded-lg border border-[#EADFD0]">
                  <strong>Case 1: रोहन (12)</strong> — Going quiet is also a reaction. Silence is not the absence of a reaction.
                </div>
                <div className="p-3 rounded-lg border border-[#EADFD0]">
                  <strong>Case 2: सिमरन (13)</strong> — &ldquo;मुझे ये subject पसंद नहीं&rdquo; is often &ldquo;मुझे डर लगता है कि मुझसे नहीं होगा&rdquo;.
                </div>
                <div className="p-3 rounded-lg border border-[#EADFD0]">
                  <strong>Case 3: कार्तिक (11)</strong> — Does not hate studying; hates being ordered. What he wants is a say.
                </div>
                <div className="p-3 rounded-lg border border-[#EADFD0]">
                  <strong>Case 4: आयशा (14)</strong> — Always joking can be a shield against being asked how you are.
                </div>
              </div>
            </section>

            <section>
              <h2 className="text-lg font-bold border-b border-[#EADFD0] pb-1 mb-2">
                3. Activity 2: आप क्या करेंगे? Cards + Activity 3: Energiser
              </h2>
              <p className="font-hindi mb-2">
                Before a group decides, they must give one good reason for the OTHER choice too: &ldquo;दूसरे रास्ते की भी एक वजह होती है — वो बताइए।&rdquo;
              </p>
              <p className="font-hindi font-semibold">
                Key Learning: &ldquo;हर बार दो रास्ते होते हैं। और दोनों की एक वजह होती है। मुश्किल ये नहीं है कि सही क्या है। मुश्किल ये है कि सही करना आसान नहीं होता।&rdquo;
              </p>
            </section>

            <section>
              <h2 className="text-lg font-bold border-b border-[#EADFD0] pb-1 mb-2">
                4. Activity 4: इज्जत 3 Second में
              </h2>
              <p className="mb-2 text-xs text-[#5C5044]">
                Teach respect as four small techniques that get you listened to, not as morality:
              </p>
              <ol className="list-decimal pl-5 font-hindi space-y-1">
                <li>नाम लेकर बुलाना</li>
                <li>जब कोई बोल रहा हो, उसकी तरफ देखना</li>
                <li>&ldquo;थैंक यू&rdquo; या &ldquo;धन्यवाद&rdquo; कहना</li>
                <li>गलती हो जाए तो &ldquo;सॉरी&rdquo; कहना (&ldquo;सॉरी बोलने से कोई छोटा नहीं होता। उलटा मजबूत लगता है।&rdquo;)</li>
              </ol>
            </section>

            <section>
              <h2 className="text-lg font-bold border-b border-[#EADFD0] pb-1 mb-2">
                5. Activity 5: हमारे 7 नियम & Closing (मेरा एक नियम Card)
              </h2>
              <p className="mb-2">
                Collect 12–15 suggestions in the children&apos;s own words, vote, write the top 7 clean on chart paper, and have every child sign or put a thumbprint. Put it on the wall.
              </p>
              <p className="font-hindi font-semibold">
                Closing: &ldquo;जो खुद अपने नियम बना सकता है, वो खुद अपना रास्ता भी बना सकता है।&rdquo;
              </p>
            </section>
          </article>
        )}

        {/* Workshop 2 Printable Pack */}
        {id === "ws2-printable-pack" && (
          <div className="space-y-8 text-sm">
            <section>
              <h2 className="text-base font-bold uppercase tracking-wider mb-3">
                Behaviour Detective — Case Cards 1–4
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[
                  {
                    num: 1,
                    title: "रोहन, 12 साल",
                    body: "रोहन ने पूरा homework किया था। पर उसकी writing खराब थी। Sir ने पूरी class के सामने कहा — “इतनी गंदी writing?” रोहन ने copy बंद कर दी। पूरे दिन किसी से बात नहीं की। रात को खाना भी नहीं खाया। अगले दिन उसने homework किया ही नहीं।",
                  },
                  {
                    num: 2,
                    title: "सिमरन, 13 साल",
                    body: "सिमरन को class में सबसे पीछे बिठा दिया गया। उसने कहा — “मुझे कोई फर्क नहीं पड़ता।” पर उस दिन के बाद से उसने class में कभी हाथ नहीं उठाया। कोई पूछता है तो कहती है — “मुझे ये subject वैसे भी पसंद नहीं।”",
                  },
                  {
                    num: 3,
                    title: "कार्तिक, 11 साल",
                    body: "कार्तिक हर बात पर “नहीं” कहता है। पढ़ने को बोलो — नहीं। खेलने को बोलो — नहीं। सब कहते हैं ये बहुत जिद्दी है। पर एक बात है — जब कोई उससे जबरदस्ती नहीं करता, तब वो खुद चुपचाप आकर बैठ जाता है। और सबसे ज्यादा देर तक पढ़ता है।",
                  },
                  {
                    num: 4,
                    title: "आयशा, 14 साल",
                    body: "आयशा हमेशा हंसती रहती है। सबको हंसाती रहती है। कोई serious बात हो, वो मजाक में उड़ा देती है। पिछले हफ्ते उसकी दोस्त ने पूछा — “तू ठीक है ना?” आयशा बोली — “मैं तो हमेशा ठीक हूं यार!” और हंसने लगी। पर उसकी दोस्त को लगा कि कुछ ठीक नहीं है।",
                  },
                ].map((c) => (
                  <div
                    key={c.num}
                    className="border-2 border-[#25201B] p-4 rounded-xl font-hindi"
                  >
                    <div className="text-xs font-sans font-bold uppercase text-[#5C5044]">
                      CASE {c.num}
                    </div>
                    <div className="font-bold text-base mt-0.5">{c.title}</div>
                    <p className="text-xs mt-2 leading-relaxed">{c.body}</p>
                    <div className="mt-2 text-[11px] italic text-[#5C5044]">
                      आपको क्या लगता है — इसके साथ हुआ क्या?
                    </div>
                  </div>
                ))}
              </div>
            </section>

            <CutLine />

            {/* आप क्या करेंगे Cards 1-6 */}
            <section>
              <h2 className="text-base font-bold uppercase tracking-wider mb-3">
                आप क्या करेंगे? Cards 1–6
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 font-hindi">
                {[
                  "आपके दोस्त ने किसी की चीज छुपा दी। उसने आपसे कहा — किसी को मत बताना।",
                  "Test चल रहा है। बगल वाला दोस्त आपसे जवाब पूछ रहा है।",
                  "सब मिलकर एक नए बच्चे का मजाक उड़ा रहे हैं। सब हंस रहे हैं।",
                  "आपसे गलती हो गई। किसी ने देखा नहीं। मानेंगे तो डांट पड़ेगी।",
                  "आपको एक काम दिया गया। मन बिल्कुल नहीं है। कोई देख भी नहीं रहा।",
                  "दो दोस्तों में लड़ाई हो गई। दोनों चाहते हैं कि आप उनकी तरफ हों।",
                ].map((txt, i) => (
                  <div key={i} className="border border-[#25201B] p-3.5 rounded-xl">
                    <div className="text-[11px] font-sans font-bold uppercase">
                      CARD {i + 1}
                    </div>
                    <p className="font-bold text-sm mt-1">{txt}</p>
                    <div className="text-xs mt-2">
                      1. आप क्या करेंगे? &nbsp; 2. उसके बाद क्या होगा?
                    </div>
                  </div>
                ))}
              </div>
            </section>

            <CutLine />

            {/* इज्जत Poster & मेरा एक नियम Card */}
            <section className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="border-2 border-[#25201B] p-5 rounded-xl text-center font-hindi">
                <h3 className="text-2xl font-black">इज्जत</h3>
                <p className="text-xs italic text-[#5C5044] mt-1">
                  चार छोटे काम — हर एक सिर्फ तीन second का
                </p>
                <ol className="text-left mt-4 space-y-2 font-bold text-sm pl-4 list-decimal">
                  <li>नाम लेकर बुलाना</li>
                  <li>जब कोई बोले, उसकी तरफ देखना</li>
                  <li>&ldquo;थैंक यू&rdquo; कहना</li>
                  <li>गलती पर &ldquo;सॉरी&rdquo; कहना</li>
                </ol>
              </div>

              <div className="border-2 border-[#25201B] p-5 rounded-xl font-hindi">
                <h3 className="text-xl font-black text-center">मेरा एक नियम</h3>
                <p className="text-xs italic text-center text-[#5C5044]">
                  ये card सिर्फ आपका है। कोई इसे नहीं पढ़ेगा।
                </p>
                <div className="mt-4 space-y-4 text-xs">
                  <div>सात नियमों में से मैंने ये चुना — ______________________</div>
                  <div>ये मेरे लिए मुश्किल होगा जब — ________________________</div>
                  <div>मेरा नाम या निशान: __________________________________</div>
                </div>
                <div className="mt-4 text-center font-bold text-xs text-[#265E4C]">
                  एक नियम — पूरे हफ्ते के लिए
                </div>
              </div>
            </section>
          </div>
        )}

        {/* Workshop 3 Script */}
        {id === "ws3-script" && (
          <article className="space-y-6 text-sm leading-relaxed">
            <div className="p-4 rounded-xl bg-[#FBECE6] border border-[#F4CEBF]">
              <h2 className="font-bold text-base text-[#B54220]">
                Safeguarding (Read Before Anything Else)
              </h2>
              <ul className="list-disc pl-5 mt-2 space-y-1 text-xs">
                <li>
                  <strong>Never ask about family or home:</strong> No &ldquo;घर की याद आती है?&rdquo;, no &ldquo;आपके मम्मी-पापा...&rdquo;. Every case card is set in school or among friends.
                </li>
                <li>
                  <strong>Sharing is always optional:</strong> &ldquo;Pass&rdquo; works everywhere. The मेरी बात card is never read, collected, or shown.
                </li>
                <li>
                  <strong>If a child says something that worries you:</strong> Do not react with shock or question them in front of the group. Say: &ldquo;मुझे अच्छा लगा कि तुमने ये बताया। ये जरूरी बात है।&rdquo;
                </li>
              </ul>
            </div>

            <section>
              <h2 className="text-lg font-bold border-b border-[#EADFD0] pb-1 mb-2">
                1. Welcome & Recap (0–8 Minutes)
              </h2>
              <p className="font-hindi">
                &ldquo;नियम वही हैं। जो यहां बोला जाएगा वो यहीं रहेगा। कोई किसी पर नहीं हंसेगा। और आज एक नियम सबसे जरूरी है — &lsquo;pass&rsquo; कहने का हक सबको है। आज किसी को कुछ भी बताना जरूरी नहीं है।&rdquo;
              </p>
            </section>

            <section>
              <h2 className="text-lg font-bold border-b border-[#EADFD0] pb-1 mb-2">
                2. Activity 1: फीलिंग का नाम (8–20 Minutes)
              </h2>
              <p className="mb-2">
                Hold up the 12 feeling cards one at a time, read aloud, take ONE general example (&ldquo;ये कब होता है?&rdquo;), and tape all 12 cards permanently on the wall.
              </p>
              <p className="font-hindi font-semibold">
                Key Learning: &ldquo;जब हमें पता नहीं होता कि अंदर क्या चल रहा है, तब वो सबसे भारी लगता है। नाम मिलने से फीलिंग जाती नहीं है। पर संभालनी आसान हो जाती है।&rdquo;
              </p>
            </section>

            <section>
              <h2 className="text-lg font-bold border-b border-[#EADFD0] pb-1 mb-2">
                3. Activity 2: हम बोलते क्यों नहीं? (20–34 Minutes)
              </h2>
              <p className="mb-2">
                Read the विकास (12 साल) case card twice. Build a shared list on chart paper of all reasons children stay quiet. Do not rank or correct them.
              </p>
              <p className="font-hindi font-semibold">
                Key Learning: &ldquo;नहीं बोलना कोई खराबी नहीं है। हम सब करते हैं। और एक सच्ची बात — बोलने से सब ठीक नहीं हो जाता। पर अकेले उठाना थोड़ा आसान हो जाता है।&rdquo;
              </p>
            </section>

            <section>
              <h2 className="text-lg font-bold border-b border-[#EADFD0] pb-1 mb-2">
                4. Activity 3: बात शुरू कैसे करें (34–46 Minutes)
              </h2>
              <ol className="list-decimal pl-5 font-hindi space-y-1">
                <li>&ldquo;मुझे कुछ बताना है। सुन लोगे?&rdquo; (Asks permission first)</li>
                <li>&ldquo;मुझे आज अच्छा नहीं लग रहा।&rdquo; (Four words, no explanation needed)</li>
                <li>कुछ भी नहीं बोलना — बस किसी के पास जाकर बैठ जाना (Do not skip this one!)</li>
              </ol>
              <p className="mt-2 text-xs text-[#5C5044]">
                <strong>Optional (+10 min):</strong> सुनना भी एक काम है — बीच में मत टोको, सलाह मत दो, &ldquo;ये तो कुछ भी नहीं है&rdquo; मत कहो.
              </p>
            </section>

            <section>
              <h2 className="text-lg font-bold border-b border-[#EADFD0] pb-1 mb-2">
                5. Activity 4: मेरी बात Card (46–54 Minutes) & Closing
              </h2>
              <p className="mb-2">
                Do not collect these. Ever. Leave the 12 feeling words on the shelter wall so a child who cannot speak can walk over and point.
              </p>
            </section>
          </article>
        )}

        {/* Workshop 3 Wall Cards */}
        {id === "ws3-feeling-cards" && (
          <div className="space-y-6">
            <p className="text-xs text-[#5C5044]">
              Print on the heaviest paper available. These 12 cards stay up on the wall permanently after Workshop 3 so a child who cannot say what is wrong can walk over and point.
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
              {feelingWordsWall.map((w) => (
                <div
                  key={w.id}
                  className="border-2 border-[#25201B] rounded-2xl p-8 text-center flex flex-col items-center justify-center min-h-[160px]"
                >
                  <div className="font-hindi text-4xl font-black text-[#1E4D7B] print:text-black">
                    {w.hindi}
                  </div>
                  <div className="font-hindi text-xs text-[#9E8E81] mt-3">
                    माइंडसाथी
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Workshop 3 Printable Pack */}
        {id === "ws3-printable-pack" && (
          <div className="space-y-8 text-sm">
            {/* Vikas Case Card */}
            <section className="border-2 border-[#25201B] p-5 rounded-xl font-hindi">
              <div className="text-xs font-sans font-bold uppercase text-[#5C5044]">
                CASE CARD
              </div>
              <h3 className="text-xl font-extrabold mt-0.5">विकास, 12 साल</h3>
              <p className="mt-2 leading-relaxed">
                विकास किसी बात से परेशान है। कई दिन से। सब कहते हैं कि वो चुप-चुप रहने लगा है।
                एक दिन उसके दोस्त ने पूछा — &ldquo;क्या हुआ?&rdquo; विकास ने कहा — &ldquo;कुछ नहीं।&rdquo;
                रात को वो देर तक जागता रहा। सुबह उसने फिर किसी से कुछ नहीं कहा।
              </p>
              <div className="mt-3 font-bold text-xs space-y-1">
                <div>1. वो किसी को क्यों नहीं बता रहा?</div>
                <div>2. उसे क्या चाहिए होगा?</div>
              </div>
            </section>

            {/* Activity 2 Worksheet */}
            <section className="border border-[#25201B] p-5 rounded-xl font-hindi">
              <h3 className="text-xl font-extrabold text-center">हम बोलते क्यों नहीं?</h3>
              <div className="text-xs text-center mt-1 mb-4">
                हमारे group के नाम: __________________________________________
              </div>
              <div className="space-y-6">
                <div>
                  <strong>1. विकास किसी को क्यों नहीं बता रहा?</strong>
                  <div className="text-xs text-[#5C5044]">जितनी वजहें सोच सकते हैं, सब लिखिए। कोई जवाब गलत नहीं है।</div>
                  <div className="mt-6 border-b border-dotted border-[#8C7A6A]" />
                </div>
                <div>
                  <strong>2. उसे क्या चाहिए होगा?</strong>
                  <div className="text-xs text-[#5C5044]">वो क्या चाहता होगा कि कोई करे या कहे?</div>
                  <div className="mt-6 border-b border-dotted border-[#8C7A6A]" />
                </div>
              </div>
            </section>

            <CutLine />

            {/* Meri Baat Card (2 per page) */}
            <section className="space-y-4">
              {[1, 2].map((copy) => (
                <div key={copy}>
                  <div className="border-2 border-[#25201B] p-5 rounded-xl font-hindi">
                    <h3 className="text-xl font-extrabold text-center">मेरी बात</h3>
                    <p className="text-xs italic text-center text-[#5C5044] mb-4">
                      ये card सिर्फ आपका है। इसे कोई नहीं पढ़ेगा।
                    </p>
                    <div className="space-y-4 text-sm">
                      <div>
                        1. आजकल मेरे अंदर जो चल रहा है, उसका नाम है — __________________________
                        <div className="text-[11px] text-[#5C5044]">दीवार पर लगे शब्दों में से चुन सकते हैं</div>
                      </div>
                      <div>2. मैं ज़्यादातर किसी को नहीं बताता / बताती, क्योंकि — ________________________</div>
                      <div>3. अगर मुझे किसी से बात करनी हो, तो मैं इनसे कर सकता / सकती हूं — _______________</div>
                    </div>
                    <div className="mt-4 text-center text-xs italic text-[#5C5044]">
                      नाम नहीं भी लिख सकते हैं। बस सोच लीजिए।
                    </div>
                  </div>
                  {copy === 1 && <CutLine />}
                </div>
              ))}
            </section>
          </div>
        )}

        {/* Spoken Hindi & Safeguarding Guide */}
        {id === "spoken-hindi-safeguarding" && (
          <article className="space-y-6 text-sm leading-relaxed">
            <section>
              <h2 className="text-lg font-bold mb-2">
                Spoken Hindi, Not Book Hindi
              </h2>
              <table className="w-full border-collapse border border-[#25201B] text-xs font-hindi">
                <thead>
                  <tr className="bg-[#FAF5EB]">
                    <th className="border border-[#25201B] p-2 text-left">Too heavy — avoid</th>
                    <th className="border border-[#25201B] p-2 text-left">Say this instead</th>
                    <th className="border border-[#25201B] p-2 text-left font-sans">Why</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    ["भावनाएं", "feelings / जो अंदर चल रहा है", "The English word is the one they use"],
                    ["महसूस होना", "लगना", "“मुझे बुरा लगा”"],
                    ["अभिव्यक्त करना", "बोलना / बताना", "Plainer"],
                    ["व्यक्त करना", "कह देना", "Plainer"],
                    ["मानसिक स्वास्थ्य", "मन का हाल", "Never use the clinical phrase with children"],
                    ["सहानुभूति", "किसी की बात समझना", "Bookish"],
                    ["विश्वास", "भरोसा", "भरोसा is the spoken word"],
                  ].map(([avoid, use, why], idx) => (
                    <tr key={idx}>
                      <td className="border border-[#25201B] p-2">{avoid}</td>
                      <td className="border border-[#25201B] p-2 font-bold">{use}</td>
                      <td className="border border-[#25201B] p-2 font-sans">{why}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </section>

            <section className="p-4 rounded-xl bg-[#FAF5EB] border border-[#E8DACB]">
              <h2 className="font-bold text-base mb-2">
                Key Facilitation & Safeguarding Habits
              </h2>
              <ul className="list-disc pl-5 space-y-1.5 text-xs">
                <li>
                  <strong>If a child looks lost:</strong> Never ask &ldquo;समझ आया?&rdquo; (puts the child on the spot). Ask &ldquo;मैं ठीक से बोल पाई?&rdquo; instead.
                </li>
                <li>
                  <strong>Read every card aloud:</strong> Reading levels vary a lot; a child who cannot read a card will go quiet rather than say so.
                </li>
                <li>
                  <strong>Never ask about family or home:</strong> Keep every example set in school or among friends.
                </li>
                <li>
                  <strong>Never collect private cards:</strong> Mera Reaction Card, मेरा एक नियम, and मेरी बात belong solely to the child.
                </li>
              </ul>
            </section>
          </article>
        )}

        {/* Print Footer */}
        <footer className="mt-10 pt-4 border-t border-[#EADFD0] text-[11px] text-[#7A6C5E] flex items-center justify-between">
          <span>MindSaathi (माइंडसाथी) • Youth-Led Emotional Wellbeing Initiative</span>
          <span>Free & Open-Source Educational Material</span>
        </footer>
      </main>
    </div>
  );
}
