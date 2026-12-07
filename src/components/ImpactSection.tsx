"use client";

import React, { useState } from "react";
import Image from "next/image";
import {
  Sparkles,
  Quote,
  Heart,
  Users,
  Calendar,
  Layers,
  Building,
  CheckCircle2,
  ExternalLink,
  Camera,
  ChevronLeft,
  ChevronRight,
  Video,
} from "lucide-react";

const ws3Images = Array.from({ length: 6 }, (_, i) => ({
  src: `/images/workshop-3/ws3-${i + 1}.jpg`,
  alt: `Workshop 3 (मन की बात) session photo ${i + 1} at the Mumbai shelter home`,
}));

export default function ImpactSection() {
  const [ws3Index, setWs3Index] = useState(0);

  const prevWs3 = () =>
    setWs3Index((prev) => (prev === 0 ? ws3Images.length - 1 : prev - 1));
  const nextWs3 = () =>
    setWs3Index((prev) => (prev === ws3Images.length - 1 ? 0 : prev + 1));
  return (
    <section
      id="impact"
      className="py-16 sm:py-24 bg-[#FAF5EB] border-t border-[#EBDDCE] scroll-mt-20"
      aria-label="Our Impact and Proof"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white border border-[#E5D5C2] text-xs font-bold text-[#B54220] uppercase tracking-wider mb-4 shadow-2xs">
            <Sparkles className="w-4 h-4 text-[#D95D39]" />
            <span>Real Impact • बच्चों की ज़ुबानी</span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-extrabold text-[#25201B] tracking-tight">
            Small Conversations. Meaningful Changes.
          </h2>

          <p className="mt-4 text-base sm:text-lg text-[#5A4E42] leading-relaxed">
            Measuring emotional growth doesn&apos;t come from sterile tests. It shows when
            a child chooses a 3-second breath instead of a clenched fist, or finds the courage
            to share a heavy feeling with a trusted mentor.
          </p>
        </div>

        {/* Impact Numbers Grid (Clearly Marked Editable Placeholders) */}
        <div className="mb-14">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {/* Stat 1 */}
            <div className="paper-card rounded-2xl p-6 text-center border border-[#E8DACB] bg-white relative overflow-hidden group">
              <div className="w-10 h-10 rounded-xl bg-[#FBECE6] text-[#D95D39] flex items-center justify-center mx-auto mb-3">
                <Users className="w-5 h-5" />
              </div>
              <div className="text-3xl sm:text-4xl font-extrabold text-[#25201B] tracking-tight">
                [150+]
              </div>
              <div className="mt-1 text-xs sm:text-sm font-bold text-[#8C3F22]">
                Children Reached
              </div>
              <p className="mt-1 text-[11px] text-[#7A6C5E]">
                Direct participants in Mumbai shelter homes
              </p>
              <span className="mt-2 inline-block text-[10px] font-semibold text-[#A8988A] uppercase tracking-wider">
                *Editable Placeholder
              </span>
            </div>

            {/* Stat 2 */}
            <div className="paper-card rounded-2xl p-6 text-center border border-[#E8DACB] bg-white relative overflow-hidden group">
              <div className="w-10 h-10 rounded-xl bg-[#FEF6DE] text-[#9A7010] flex items-center justify-center mx-auto mb-3">
                <Calendar className="w-5 h-5" />
              </div>
              <div className="text-3xl sm:text-4xl font-extrabold text-[#25201B] tracking-tight">
                [3]
              </div>
              <div className="mt-1 text-xs sm:text-sm font-bold text-[#9A7010]">
                Workshops Under Framework
              </div>
              <p className="mt-1 text-[11px] text-[#7A6C5E]">
                RUKO, SOCHO, BOLO complete series
              </p>
              <span className="mt-2 inline-block text-[10px] font-semibold text-[#A8988A] uppercase tracking-wider">
                *Editable Placeholder
              </span>
            </div>

            {/* Stat 3 */}
            <div className="paper-card rounded-2xl p-6 text-center border border-[#E8DACB] bg-white relative overflow-hidden group">
              <div className="w-10 h-10 rounded-xl bg-[#EBF2EE] text-[#265E4C] flex items-center justify-center mx-auto mb-3">
                <Layers className="w-5 h-5" />
              </div>
              <div className="text-3xl sm:text-4xl font-extrabold text-[#25201B] tracking-tight">
                [8]
              </div>
              <div className="mt-1 text-xs sm:text-sm font-bold text-[#265E4C]">
                Free Hindi Resources
              </div>
              <p className="mt-1 text-[11px] text-[#7A6C5E]">
                Scripts, flashcard deck, activity packs
              </p>
              <span className="mt-2 inline-block text-[10px] font-semibold text-[#A8988A] uppercase tracking-wider">
                *Editable Placeholder
              </span>
            </div>

            {/* Stat 4 */}
            <div className="paper-card rounded-2xl p-6 text-center border border-[#E8DACB] bg-white relative overflow-hidden group">
              <div className="w-10 h-10 rounded-xl bg-[#FAF0E4] text-[#B54220] flex items-center justify-center mx-auto mb-3">
                <Building className="w-5 h-5" />
              </div>
              <div className="text-3xl sm:text-4xl font-extrabold text-[#25201B] tracking-tight">
                [2]
              </div>
              <div className="mt-1 text-xs sm:text-sm font-bold text-[#B54220]">
                Partner Organisations
              </div>
              <p className="mt-1 text-[11px] text-[#7A6C5E]">
                Caring Hands & Tribes for Good
              </p>
              <span className="mt-2 inline-block text-[10px] font-semibold text-[#A8988A] uppercase tracking-wider">
                *Editable Placeholder
              </span>
            </div>
          </div>

          <div className="mt-3 text-center">
            <span className="text-xs text-[#87786B] italic">
              Note: Exact cumulative statistics are editable placeholders and will be updated as more shelter cohorts complete their sessions.
            </span>
          </div>
        </div>

        {/* Workshops in Action Photo Gallery */}
        <div className="mb-16 max-w-7xl mx-auto">
          <div className="text-center max-w-xl mx-auto mb-8">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-[#E5D5C2] text-xs font-bold text-[#B54220] uppercase tracking-wider mb-2 shadow-2xs">
              <Camera className="w-3.5 h-3.5 text-[#D95D39]" />
              <span>Moments from the Shelter</span>
            </div>
            <h3 className="text-2xl sm:text-3xl font-extrabold text-[#25201B]">
              Workshops in Action
            </h3>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Workshop 1 Photo Card */}
            <div className="paper-card rounded-3xl p-4 sm:p-5 bg-white border-2 border-[#E8DACB] shadow-lg flex flex-col justify-between">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 mb-3 px-1">
                  <div>
                    <h4 className="font-bold text-base text-[#25201B]">
                      Workshop 1: मेरा मन, मेरा रिएक्शन
                    </h4>
                    <p className="text-xs text-[#6A5D50]">
                      Group photo after the first session
                    </p>
                  </div>
                  <span className="px-2.5 py-0.5 rounded-full bg-[#FBECE6] text-[#B54220] text-[11px] font-bold border border-[#F4CEBF]">
                    RUKO (रुको)
                  </span>
                </div>

                <div className="relative aspect-4/3 rounded-2xl overflow-hidden border border-[#EADFD0] bg-[#FAF5EB]">
                  <Image
                    src="/images/workshop-1-group.jpg"
                    alt="Anya Narayan standing with children at the Mumbai shelter home after Workshop 1 of MindSaathi"
                    fill
                    sizes="(max-width: 1024px) 100vw, 33vw"
                    className="object-cover"
                    priority={false}
                  />
                </div>
              </div>

              <div className="mt-3 px-1 flex items-center justify-between gap-2 text-xs text-[#7A6C5E]">
                <span className="truncate">
                  Corner Game &amp; रुको-सोचो-बोलो.
                </span>
                <span className="font-hindi font-semibold text-[#B54220] shrink-0">
                  माइंडसाथी • मुंबई
                </span>
              </div>
            </div>

            {/* Workshop 2 Photo Card */}
            <div className="paper-card rounded-3xl p-4 sm:p-5 bg-white border-2 border-[#E8DACB] shadow-lg flex flex-col justify-between">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 mb-3 px-1">
                  <div>
                    <h4 className="font-bold text-base text-[#25201B]">
                      Workshop 2: सही रास्ता, सही फैसला
                    </h4>
                    <p className="text-xs text-[#6A5D50]">
                      Circle discussion at the shelter home
                    </p>
                  </div>
                  <span className="px-2.5 py-0.5 rounded-full bg-[#FEF6DE] text-[#9A6510] text-[11px] font-bold border border-[#F3DEC0]">
                    SOCHO (सोचो)
                  </span>
                </div>

                <div className="relative aspect-4/3 rounded-2xl overflow-hidden border border-[#EADFD0] bg-[#FAF5EB]">
                  <Image
                    src="/images/workshop-2-session.jpg"
                    alt="Anya Narayan facilitating Workshop 2 circle discussion with children seated on the floor at the Mumbai shelter home"
                    fill
                    sizes="(max-width: 1024px) 100vw, 33vw"
                    className="object-cover"
                    priority={false}
                  />
                </div>
              </div>

              <div className="mt-3 px-1 flex items-center justify-between gap-2 text-xs text-[#7A6C5E]">
                <span className="truncate">
                  Behaviour Detective &amp; हमारे 7 नियम.
                </span>
                <span className="font-hindi font-semibold text-[#9A6510] shrink-0">
                  माइंडसाथी • मुंबई
                </span>
              </div>
            </div>

            {/* Workshop 3 Interactive 13-Photo Carousel Card */}
            <div className="paper-card rounded-3xl p-4 sm:p-5 bg-white border-2 border-[#C5DDD1] shadow-lg flex flex-col justify-between">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 mb-3 px-1">
                  <div>
                    <h4 className="font-bold text-base text-[#25201B]">
                      Workshop 3: मन की बात
                    </h4>
                    <p className="text-xs text-[#6A5D50]">
                      6 photos • Feeling Wall &amp; group activities
                    </p>
                  </div>
                  <span className="px-2.5 py-0.5 rounded-full bg-[#EBF2EE] text-[#265E4C] text-[11px] font-bold border border-[#C5DDD1]">
                    BOLO (बोलो)
                  </span>
                </div>

                <div className="relative aspect-4/3 rounded-2xl overflow-hidden border border-[#EADFD0] bg-[#FAF5EB] group">
                  <Image
                    src={ws3Images[ws3Index].src}
                    alt={ws3Images[ws3Index].alt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 33vw"
                    className="object-cover transition-all duration-300"
                    priority={false}
                  />

                  {/* Carousel Prev / Next Controls */}
                  <button
                    type="button"
                    onClick={prevWs3}
                    aria-label="Previous Workshop 3 photo"
                    className="absolute left-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-white/90 hover:bg-white text-[#25201B] shadow-md flex items-center justify-center transition-all cursor-pointer"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={nextWs3}
                    aria-label="Next Workshop 3 photo"
                    className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-white/90 hover:bg-white text-[#25201B] shadow-md flex items-center justify-center transition-all cursor-pointer"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>

                  {/* Counter Pill */}
                  <div className="absolute bottom-2 right-2 px-2.5 py-0.5 rounded-full bg-black/65 text-white text-[11px] font-bold backdrop-blur-xs">
                    {ws3Index + 1} / {ws3Images.length}
                  </div>
                </div>

                {/* Quick Thumbnail Dots */}
                <div className="mt-2.5 flex items-center justify-center gap-1 flex-wrap">
                  {ws3Images.map((_, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => setWs3Index(idx)}
                      aria-label={`View Workshop 3 photo ${idx + 1}`}
                      className={`h-1.5 rounded-full transition-all cursor-pointer ${
                        ws3Index === idx
                          ? "w-4 bg-[#457B67]"
                          : "w-1.5 bg-[#D8C9B9] hover:bg-[#8E7E70]"
                      }`}
                    />
                  ))}
                </div>
              </div>

              <div className="mt-2 px-1 flex items-center justify-between gap-2 text-xs text-[#7A6C5E]">
                <span className="truncate">
                  12 Feeling Words &amp; 3 Conversation Openers.
                </span>
                <span className="font-hindi font-semibold text-[#265E4C] shrink-0">
                  माइंडसाथी • मुंबई
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Children's Words (Testimonials with Hindi Typography as Primary Focus) */}
        <div className="mb-16">
          <div className="text-center max-w-xl mx-auto mb-8">
            <h3 className="text-2xl sm:text-3xl font-extrabold text-[#25201B]">
              Children&apos;s Words
            </h3>
            <p className="mt-1 text-sm text-[#66584B]">
              Direct reflections from children in Mumbai shelter homes after experiencing the workshops.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {/* Testimonial 1 */}
            <div className="paper-card rounded-3xl p-8 sm:p-10 border-2 border-[#F4CEBF] bg-white shadow-lg relative flex flex-col justify-between">
              <div>
                {/* Header Tag */}
                <div className="flex items-center justify-between gap-2 mb-4">
                  <span className="px-3 py-1 rounded-full bg-[#FBECE6] text-[#B54220] text-xs font-bold uppercase tracking-wider">
                    After Workshop 1: RUKO (रुको)
                  </span>
                  <span className="text-xs text-[#87786B] font-semibold">
                    Participant, Age 11
                  </span>
                </div>

                {/* Big Quote Symbol */}
                <Quote className="w-10 h-10 text-[#D95D39]/30 mb-2" />

                {/* Primary Hindi Text */}
                <blockquote className="font-hindi text-2xl sm:text-3xl font-extrabold text-[#25201B] leading-snug">
                  &ldquo;मुझे नहीं पता था कि गुस्सा करने के अलावा और भी तरीके होते हैं।&rdquo;
                </blockquote>

                {/* English Translation */}
                <p className="mt-4 pt-4 border-t border-[#F0E5D8] text-base sm:text-lg text-[#5A4E42] font-serif italic">
                  &ldquo;I didn&apos;t know there were other ways to respond besides getting angry.&rdquo;
                </p>
              </div>

              {/* Attribution Footer */}
              <div className="mt-6 pt-4 border-t border-[#F0E5D8] flex items-center justify-between text-xs text-[#7A6C5E]">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#D95D39]" />
                  <span className="font-semibold text-[#25201B]">
                    Caring Hands Shelter Home, Mumbai
                  </span>
                </div>
                <span className="text-[#8C3F22] font-bold">5-Second Calming Breath</span>
              </div>
            </div>

            {/* Testimonial 2 */}
            <div className="paper-card rounded-3xl p-8 sm:p-10 border-2 border-[#C5DDD1] bg-white shadow-lg relative flex flex-col justify-between">
              <div>
                {/* Header Tag */}
                <div className="flex items-center justify-between gap-2 mb-4">
                  <span className="px-3 py-1 rounded-full bg-[#EBF2EE] text-[#265E4C] text-xs font-bold uppercase tracking-wider">
                    After Workshop 3: BOLO (बोलो)
                  </span>
                  <span className="text-xs text-[#87786B] font-semibold">
                    Participant, Age 13
                  </span>
                </div>

                {/* Big Quote Symbol */}
                <Quote className="w-10 h-10 text-[#457B67]/30 mb-2" />

                {/* Primary Hindi Text */}
                <blockquote className="font-hindi text-2xl sm:text-3xl font-extrabold text-[#25201B] leading-snug">
                  &ldquo;हमें मन की बात करना नहीं आता था। इस workshop से हमने सीखा कि कैसे और किससे share करें।&rdquo;
                </blockquote>

                {/* English Translation */}
                <p className="mt-4 pt-4 border-t border-[#F0E5D8] text-base sm:text-lg text-[#5A4E42] font-serif italic">
                  &ldquo;We didn&apos;t know how to talk about what was on our minds. Through this workshop, we learned how and whom to share with.&rdquo;
                </p>
              </div>

              {/* Attribution Footer */}
              <div className="mt-6 pt-4 border-t border-[#F0E5D8] flex items-center justify-between text-xs text-[#7A6C5E]">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#457B67]" />
                  <span className="font-semibold text-[#25201B]">
                    Caring Hands Shelter Home, Mumbai
                  </span>
                </div>
                <span className="text-[#265E4C] font-bold">My Safe Circle Tree</span>
              </div>
            </div>
          </div>

          {/* Children's Video Reflections */}
          <div className="mt-10 max-w-5xl mx-auto">
            <div className="flex items-center justify-center gap-2 mb-5">
              <span className="p-1.5 rounded-lg bg-[#FBECE6] text-[#D95D39]">
                <Video className="w-4 h-4" />
              </span>
              <h4 className="text-lg sm:text-xl font-extrabold text-[#25201B]">
                In Their Own Voices (Video Reflections)
              </h4>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                {
                  src: "/videos/reflection-1.mp4",
                  label: "Reflection 1",
                  tag: "Workshop Feedback",
                },
                {
                  src: "/videos/reflection-2.mp4",
                  label: "Reflection 2",
                  tag: "Children's Voices",
                },
                {
                  src: "/videos/reflection-3.mp4",
                  label: "Reflection 3",
                  tag: "Shelter Session",
                },
              ].map((vid, idx) => (
                <div
                  key={idx}
                  className="paper-card rounded-2xl p-4 bg-white border border-[#E8DACB] shadow-md flex flex-col justify-between"
                >
                  <div className="relative rounded-xl overflow-hidden bg-[#1E1916] border border-[#EADFD0]">
                    <video
                      controls
                      preload="metadata"
                      playsInline
                      className="w-full aspect-9/16 object-cover"
                      aria-label={`${vid.label} — Children's words from MindSaathi workshop`}
                    >
                      <source src={vid.src} type="video/mp4" />
                      Your browser does not support the video tag.
                    </video>
                  </div>

                  <div className="mt-3 px-1 flex items-center justify-between text-xs">
                    <span className="font-bold text-[#25201B]">{vid.label}</span>
                    <span className="px-2 py-0.5 rounded-full bg-[#FAF0E4] text-[#B54220] font-semibold text-[11px]">
                      {vid.tag}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Coordinator Video Testimonial */}
        <div className="mb-16 max-w-3xl mx-auto">
          <div className="paper-card rounded-3xl p-5 sm:p-8 bg-white border-2 border-[#E8DACB] shadow-lg">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
              <div className="flex items-center gap-2">
                <span className="p-1.5 rounded-lg bg-[#EBF2EE] text-[#265E4C]">
                  <Video className="w-4 h-4" />
                </span>
                <div>
                  <h3 className="text-lg sm:text-xl font-extrabold text-[#25201B]">
                    Coordinator&apos;s Video Testimonial
                  </h3>
                  <p className="text-xs text-[#6A5D50]">
                    Feedback from the shelter home coordinator on the MindSaathi workshops
                  </p>
                </div>
              </div>
              <span className="px-3 py-1 rounded-full bg-[#EBF2EE] text-[#265E4C] text-xs font-bold border border-[#C5DDD1]">
                Caring Hands, Mumbai
              </span>
            </div>

            <div className="relative w-full aspect-4/3 rounded-2xl overflow-hidden border border-[#EADFD0] bg-[#1E1916]">
              <iframe
                src="https://drive.google.com/file/d/1tMWtRGcZzFZiPFZtx_ZO4gZy4XH1JQya/preview"
                title="Shelter Home Coordinator Video Testimonial"
                className="w-full h-full border-0"
                allow="autoplay; fullscreen"
                allowFullScreen
                loading="lazy"
              />
            </div>
          </div>
        </div>

        {/* Our Partners Section */}
        <div className="pt-10 border-t border-[#EBDDCE]">
          <div className="text-center max-w-xl mx-auto mb-8">
            <span className="text-xs font-bold uppercase tracking-wider text-[#8A7A6E]">
              Collaborators & Mentorship
            </span>
            <h3 className="text-2xl font-extrabold text-[#25201B] mt-1">
              Our Community Partners
            </h3>
            <p className="mt-1 text-xs sm:text-sm text-[#66584B]">
              MindSaathi works alongside grassroots partners committed to child wellbeing and youth social leadership.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {/* Partner 1: Caring Hands */}
            <div className="paper-card rounded-2xl p-6 bg-white border border-[#E8DACB] flex items-center gap-5">
              <div className="w-28 h-20 rounded-xl bg-white border border-[#EADFD0] p-2 flex items-center justify-center shrink-0 overflow-hidden">
                <Image
                  src="/images/partners/caring-hands.png"
                  alt="Caring Hands – Committed to Social Enrichment logo"
                  width={220}
                  height={110}
                  className="w-full h-full object-contain"
                />
              </div>
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <h4 className="font-extrabold text-lg text-[#25201B]">
                    Caring Hands
                  </h4>
                  <span className="text-[10px] font-bold uppercase px-2 py-0.5 rounded-sm bg-[#FBECE6] text-[#B54220]">
                    Shelter Home Partner
                  </span>
                </div>
                <p className="mt-1.5 text-xs text-[#635548] leading-relaxed">
                  Mumbai shelter home where MindSaathi conducted its foundational workshops directly with children aged 7 to 15.
                </p>
              </div>
            </div>

            {/* Partner 2: Tribes for Good */}
            <div className="paper-card rounded-2xl p-6 bg-white border border-[#E8DACB] flex items-center gap-5">
              <div className="w-28 h-20 rounded-xl bg-white border border-[#EADFD0] p-2 flex items-center justify-center shrink-0 overflow-hidden">
                <Image
                  src="/images/partners/tribes-for-good.png"
                  alt="Tribes for Good logo"
                  width={200}
                  height={120}
                  className="w-full h-full object-contain"
                />
              </div>
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <h4 className="font-extrabold text-lg text-[#25201B]">
                    Tribes for Good
                  </h4>
                  <span className="text-[10px] font-bold uppercase px-2 py-0.5 rounded-sm bg-[#EBF2EE] text-[#265E4C]">
                    Youth Leadership Platform
                  </span>
                </div>
                <p className="mt-1.5 text-xs text-[#635548] leading-relaxed">
                  Social impact accelerator where Anya previously led wellbeing sessions, providing the spark to create MindSaathi.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
