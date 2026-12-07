"use client";

import React, { useState } from "react";
import {
  ArrowRight,
  Download,
  Sparkles,
  Heart,
  Compass,
  MessageCircle,
} from "lucide-react";
import { feelingWordsWall } from "@/data/toolkitData";

export default function HeroSection() {
  const [selectedEmotion, setSelectedEmotion] = useState(
    feelingWordsWall[1]
  );

  return (
    <section
      id="hero"
      className="relative overflow-hidden pt-8 pb-16 lg:pt-14 lg:pb-24 bg-gradient-to-b from-[#FFFDF9] via-[#FAF5EC] to-[#FFFDF9]"
      aria-label="Hero and Introduction"
    >
      {/* Decorative Warm Background Blobs */}
      <div
        className="absolute top-10 left-1/2 -translate-x-1/2 w-[900px] h-[450px] bg-gradient-to-r from-[#FDE8DF]/60 via-[#FEF3D6]/70 to-[#EBF2EE]/60 rounded-full blur-3xl -z-10 pointer-events-none"
        aria-hidden="true"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Hero: Content on Left, Video on Right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left Column: Hero Content */}
          <div className="lg:col-span-7 flex flex-col items-start text-left">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/90 border border-[#E8DACB] shadow-xs text-xs font-semibold text-[#874A27] tracking-wide mb-4">
              <Sparkles className="w-4 h-4 text-[#D95D39]" />
              <span>A Youth-Led Emotional Wellbeing Initiative • Mumbai</span>
              <span className="hidden sm:inline text-[#D8CCC0]">|</span>
              <span className="hidden sm:inline font-hindi text-[#B54220] font-bold">
                एक नई शुरुआत
              </span>
            </div>

            {/* Hindi Campaign Pillar Chips */}
            <div className="flex flex-wrap items-center gap-2 mb-5">
              <span className="font-hindi text-sm sm:text-base font-bold px-3.5 py-1 rounded-2xl bg-[#FBECE6] text-[#B54220] border border-[#F4CEBF] shadow-xs">
                १. रुकें (Ruko)
              </span>
              <span className="text-[#B54220] font-bold">→</span>
              <span className="font-hindi text-sm sm:text-base font-bold px-3.5 py-1 rounded-2xl bg-[#FEF6DE] text-[#9A7010] border border-[#F4E3AD] shadow-xs">
                २. सोचें (Socho)
              </span>
              <span className="text-[#9A7010] font-bold">→</span>
              <span className="font-hindi text-sm sm:text-base font-bold px-3.5 py-1 rounded-2xl bg-[#EBF2EE] text-[#265E4C] border border-[#C5DDD1] shadow-xs">
                ३. बोलें (Bolo)
              </span>
            </div>

            {/* Main Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-[#25201B] tracking-tight leading-[1.1]">
              <span className="text-[#D95D39] font-hindi font-black tracking-normal block">
                Ruko. Socho. Bolo.
              </span>
              <span className="block text-2xl sm:text-3xl lg:text-4xl font-medium text-[#65574A] mt-2">
                Stop. Think. Speak.
              </span>
            </h1>

            {/* Supporting Headline */}
            <p className="mt-5 text-lg sm:text-xl lg:text-2xl font-serif italic text-[#3F362C] max-w-xl">
              &ldquo;Every feeling has a name. Every child deserves to know it.&rdquo;
            </p>

            {/* Supporting Description */}
            <p className="mt-3 text-sm sm:text-base text-[#5C5044] max-w-xl leading-relaxed">
              MindSaathi makes emotional wellbeing simple, relatable and accessible
              through practical tools in everyday spoken Hindi. Built for children aged
              7–15 in shelter homes.
            </p>

            {/* Call to Action Buttons */}
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a
                href="#journey"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-[#D95D39] text-white font-bold text-sm hover:bg-[#B54220] shadow-md hover:shadow-lg transition-all transform active:scale-95"
              >
                <span>Explore Our Journey</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <a
                href="#toolkit"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-white text-[#3E342B] font-bold text-sm border border-[#D9CABB] hover:bg-[#FAF4EB] hover:border-[#C4B2A0] shadow-xs transition-all"
              >
                <Download className="w-4 h-4 text-[#D95D39]" />
                <span>Download Free Resources</span>
              </a>

              <a
                href="#join"
                className="inline-flex items-center gap-2 px-4 py-3 rounded-full bg-[#FAF3E7] text-[#874A27] font-semibold text-sm border border-[#E6D4BF] hover:bg-[#F3E8D3] transition-all"
              >
                <Heart className="w-4 h-4 text-[#E76F51]" />
                <span>Bring to Your Community</span>
              </a>
            </div>
          </div>

          {/* Right Column: Hero Video */}
          <div className="lg:col-span-5">
            <div className="paper-card rounded-3xl p-4 sm:p-5 border-2 border-[#E8DACB] bg-white shadow-xl">
              <div className="flex items-center justify-between mb-3 px-1">
                <span className="text-xs font-bold uppercase tracking-wider text-[#B54220] bg-[#FBECE6] px-3 py-1 rounded-full">
                  A Safe Circle • सुरक्षित घेरा
                </span>
                <span className="font-hindi text-xs font-bold text-[#457B67]">
                  माइंडसाथी • मुंबई
                </span>
              </div>

              <div className="relative rounded-2xl overflow-hidden bg-[#1E1916] border border-[#EADFD0] shadow-sm">
                <video
                  controls
                  preload="metadata"
                  playsInline
                  className="w-full max-h-[420px] object-contain"
                  aria-label="MindSaathi workshop story video"
                >
                  <source src="/videos/hero-story.mp4" type="video/mp4" />
                  Your browser does not support the video tag.
                </video>
              </div>

              <div className="mt-3 px-1 flex flex-wrap items-center justify-between gap-2 text-xs text-[#7A6C5E]">
                <div className="flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-[#457B67]" />
                  <span>One Feeling Concept Per Workshop</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-[#D95D39]" />
                  <span>One Same-Day Coping Tool</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Visual Storytelling Canvas: Spoken Hindi Approach & Interactive Feeling Explorer */}
        <div className="mt-14 lg:mt-20 relative">
          <div className="paper-card rounded-3xl p-6 sm:p-8 lg:p-10 border border-[#E8DACB] bg-white shadow-xl relative overflow-hidden">
            {/* Background Texture & Subtle Grid Accent */}
            <div
              className="absolute inset-0 opacity-[0.03] bg-[radial-gradient(#D95D39_1px,transparent_1px)] [background-size:16px_16px] pointer-events-none"
              aria-hidden="true"
            />

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              {/* Left Column: Spoken Hindi Philosophy */}
              <div className="lg:col-span-6 flex flex-col justify-center">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-xs font-bold uppercase tracking-widest text-[#B54220] bg-[#FBECE6] px-3 py-1 rounded-full">
                    A Safe Circle for Every Child • सुरक्षित घेरा
                  </span>
                </div>

                <h2 className="text-2xl sm:text-3xl font-extrabold text-[#25201B] leading-tight">
                  No Clinical Jargon. No Lectures. Just Safe, Everyday Hindi.
                </h2>
                <p className="mt-3 text-sm sm:text-base text-[#615447] leading-relaxed">
                  In shelter homes, emotions often run high while words run out.
                  MindSaathi turns abstract psychology into tangible flashcards,
                  interactive story scenarios, and same-day coping habits.
                </p>

                <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="p-4 rounded-2xl bg-[#FAF6EE] border border-[#EBDDCE]">
                    <div className="font-hindi text-sm font-bold text-[#B54220]">
                      बोलचाल की हिंदी
                    </div>
                    <p className="mt-1 text-xs text-[#5C5044]">
                      We say &ldquo;मन का हाल&rdquo; and &ldquo;भरोसा&rdquo; — never heavy textbook clinical terms.
                    </p>
                  </div>
                  <div className="p-4 rounded-2xl bg-[#FAF6EE] border border-[#EBDDCE]">
                    <div className="font-hindi text-sm font-bold text-[#265E4C]">
                      बच्चों की भाषा में उपाय
                    </div>
                    <p className="mt-1 text-xs text-[#5C5044]">
                      Every card gives a body cue and a simple spoken sentence a child can use the same day.
                    </p>
                  </div>
                </div>
              </div>

              {/* Right Column: Interactive "Feelings Explorer" Widget */}
              <div className="lg:col-span-6 bg-[#FAF6EE] rounded-2xl p-5 sm:p-6 border border-[#EBDDCE] flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between pb-3 border-b border-[#EADFD0]">
                    <div className="flex items-center gap-2">
                      <span className="p-1.5 rounded-lg bg-[#D95D39] text-white">
                        <MessageCircle className="w-4 h-4" />
                      </span>
                      <h3 className="font-bold text-base text-[#25201B]">
                        भाव-पहचान (Feeling Explorer)
                      </h3>
                    </div>
                    <span className="text-[11px] font-semibold text-[#874A27] bg-[#FBECE6] px-2 py-0.5 rounded-full">
                      Interactive Tool
                    </span>
                  </div>

                  <p className="mt-3 text-xs sm:text-sm text-[#66584B]">
                    From Workshop 3&apos;s 12 Wall Feeling Cards — click any word below to see body cues,
                    practical tools, and spoken Hindi openers:
                  </p>

                  {/* 12 Feeling Words Selector Pills */}
                  <div className="mt-3 grid grid-cols-3 gap-1.5">
                    {feelingWordsWall.map((item) => {
                      const isSelected = selectedEmotion.id === item.id;
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => setSelectedEmotion(item)}
                          className={`flex flex-col px-2.5 py-1.5 rounded-xl text-xs transition-all text-left cursor-pointer ${
                            isSelected
                              ? "bg-white text-[#25201B] border-2 shadow-sm font-bold"
                              : "bg-[#F3EBE0] text-[#5A4E42] border border-transparent hover:bg-white/80 font-semibold"
                          }`}
                          style={{
                            borderColor: isSelected ? item.color : "transparent",
                          }}
                        >
                          <span className="font-hindi text-sm leading-tight truncate">
                            {item.hindi}
                          </span>
                          <span className="text-[10px] text-[#7A6C5E] truncate">
                            {item.english}
                          </span>
                        </button>
                      );
                    })}
                  </div>

                  {/* Active Emotion Detail Card */}
                  <div
                    className="mt-4 rounded-xl p-4 border transition-all duration-300"
                    style={{
                      backgroundColor: selectedEmotion.bgLight,
                      borderColor: `${selectedEmotion.color}40`,
                    }}
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="font-hindi font-bold text-lg text-[#25201B]">
                          {selectedEmotion.hindi}
                        </div>
                        <div className="text-xs text-[#6A5E52] font-semibold">
                          {selectedEmotion.english} • {selectedEmotion.group}
                        </div>
                      </div>
                      <span
                        className="text-xs font-bold px-2.5 py-1 rounded-md text-white"
                        style={{ backgroundColor: selectedEmotion.color }}
                      >
                        Word #{feelingWordsWall.indexOf(selectedEmotion) + 1} / 12
                      </span>
                    </div>

                    {/* Body Cue */}
                    <div className="mt-3 pt-3 border-t border-black/10">
                      <span className="text-[11px] font-bold uppercase tracking-wider text-[#7A6450] block">
                        कब व शरीर में संकेत (When & Body Signal):
                      </span>
                      <p className="text-xs font-medium text-[#25201B] mt-0.5 font-hindi">
                        {selectedEmotion.bodySignal}
                      </p>
                      <p className="text-[11px] text-[#695C50] italic font-hindi">
                        {selectedEmotion.prompt}
                      </p>
                    </div>

                    {/* Coping Tool */}
                    <div className="mt-2.5 pt-2.5 border-t border-black/10">
                      <span className="text-[11px] font-bold uppercase tracking-wider text-[#7A6450] block">
                        आज का उपाय (Practical Tool):
                      </span>
                      <p className="text-xs font-bold text-[#B54220] mt-0.5 font-hindi">
                        {selectedEmotion.tool}
                      </p>
                    </div>

                    {/* Spoken Hindi Script Quote */}
                    <div className="mt-3 p-2.5 rounded-lg bg-white/90 border border-black/10 text-xs">
                      <div className="text-[10px] font-bold text-[#8E7E70] uppercase">
                        बच्चा कैसे बोल सकता है (Spoken Opener):
                      </div>
                      <p className="mt-1 font-hindi text-[#25201B] font-medium italic">
                        &ldquo;{selectedEmotion.opener}&rdquo;
                      </p>
                    </div>
                  </div>
                </div>

                <div className="mt-4 pt-3 border-t border-[#EBDDCE] flex items-center justify-between text-xs text-[#706254]">
                  <span>12 Wall Feeling Cards in Printable Pack</span>
                  <a
                    href="#toolkit"
                    className="font-bold text-[#D95D39] hover:underline inline-flex items-center gap-1"
                  >
                    <span>Print Wall Cards</span>
                    <ArrowRight className="w-3 h-3" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Small Introduction Section (What is MindSaathi?) */}
        <div id="about" className="mt-16 sm:mt-24 scroll-mt-28">
          <div className="paper-card-warm rounded-3xl p-8 sm:p-12 border border-[#E8DACB]">
            <div className="max-w-4xl mx-auto">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FAF0E4] border border-[#E5D5C2] text-xs font-bold text-[#B54220] uppercase tracking-wider mb-4">
                <Compass className="w-3.5 h-3.5" />
                <span>Our Core Purpose • हमारा उद्देश्य</span>
              </div>

              <h2 className="text-3xl sm:text-4xl font-extrabold text-[#25201B] tracking-tight">
                What is MindSaathi?
              </h2>

              <p className="mt-4 text-lg sm:text-xl text-[#4A3F33] leading-relaxed">
                <strong className="text-[#D95D39] font-semibold">MindSaathi</strong> means{" "}
                <em>&ldquo;companion of the mind&rdquo;</em> (मन का साथी). We conduct
                interactive emotional wellbeing workshops for children aged 7–15 in shelter
                homes, using everyday spoken Hindi, games, stories, flashcards and practical
                group activities rather than dry lectures.
              </p>

              {/* Highlighted Quote Box */}
              <div className="mt-8 relative p-6 sm:p-8 rounded-2xl bg-gradient-to-r from-[#FBECE6] via-[#FFF9EE] to-[#EBF2EE] border-l-4 border-[#D95D39] shadow-xs">
                <div className="text-3xl font-serif text-[#D95D39] select-none -mb-2">
                  &ldquo;
                </div>
                <blockquote className="text-xl sm:text-2xl font-serif italic font-medium text-[#25201B] leading-snug">
                  Every child deserves the words to understand what they feel.
                </blockquote>
                <div className="mt-3 flex items-center justify-between text-xs sm:text-sm text-[#7A6C5E] font-medium">
                  <span className="font-hindi text-sm text-[#B54220] font-semibold">
                    हर बच्चे को अपनी भावना समझने का हक़ है।
                  </span>
                  <span>— The MindSaathi Commitment</span>
                </div>
              </div>

              {/* 3 Core Differentiators */}
              <div className="mt-10 grid grid-cols-1 sm:grid-cols-3 gap-6">
                <div className="p-5 rounded-2xl bg-white border border-[#E8DACB] shadow-xs">
                  <div className="w-10 h-10 rounded-xl bg-[#FBECE6] text-[#D95D39] flex items-center justify-center font-bold text-lg mb-3">
                    १
                  </div>
                  <h3 className="font-bold text-base text-[#25201B]">
                    Spoken Hindi, Not Jargon
                  </h3>
                  <p className="mt-1 text-xs sm:text-sm text-[#66584B]">
                    Words like &lsquo;trauma&rsquo; or &lsquo;dysregulation&rsquo; don&apos;t help a 9-year-old in a shelter.
                    We speak the language children actually speak at home.
                  </p>
                </div>

                <div className="p-5 rounded-2xl bg-white border border-[#E8DACB] shadow-xs">
                  <div className="w-10 h-10 rounded-xl bg-[#FEF6DE] text-[#9A7010] flex items-center justify-center font-bold text-lg mb-3">
                    २
                  </div>
                  <h3 className="font-bold text-base text-[#25201B]">
                    One Concept, One Tool
                  </h3>
                  <p className="mt-1 text-xs sm:text-sm text-[#66584B]">
                    Each 60-minute session teaches exactly one emotional concept and one practical
                    coping mechanism that a child can put to use the very same day.
                  </p>
                </div>

                <div className="p-5 rounded-2xl bg-white border border-[#E8DACB] shadow-xs">
                  <div className="w-10 h-10 rounded-xl bg-[#EBF2EE] text-[#265E4C] flex items-center justify-center font-bold text-lg mb-3">
                    ३
                  </div>
                  <h3 className="font-bold text-base text-[#25201B]">
                    Play-Based & Open Source
                  </h3>
                  <p className="mt-1 text-xs sm:text-sm text-[#66584B]">
                    Everything is taught through games, flashcards and stories. All scripts and
                    tools are 100% free and open for other youth advocates to run.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
