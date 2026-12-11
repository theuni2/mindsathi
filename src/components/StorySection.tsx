"use client";

import React, { useState } from "react";
import Image from "next/image";
import {
  Sparkles,
  Quote,
  GraduationCap,
  Heart,
  MapPin,
  ArrowRight,
  Award,
  FileCheck2,
  X,
  Eye,
} from "lucide-react";

export default function StorySection() {
  const [activeDocModal, setActiveDocModal] = useState<
    "letter" | "certificate" | null
  >(null);
  return (
    <section
      id="story"
      className="py-16 sm:py-24 bg-[#FFFDF9] border-t border-[#EBDDCE] scroll-mt-20"
      aria-label="Our Story and Founder"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#FAF0E4] border border-[#E5D5C2] text-xs font-bold text-[#B54220] uppercase tracking-wider mb-4">
            <Sparkles className="w-4 h-4 text-[#D95D39]" />
            <span>Student-Led Social Impact • हमारी कहानी</span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-extrabold text-[#25201B] tracking-tight leading-tight">
            One Student. One Idea.
            <span className="block text-[#D95D39] font-serif italic font-normal mt-1">
              A Thousand Conversations Waiting to Happen.
            </span>
          </h2>

          <p className="mt-4 text-base sm:text-lg text-[#5A4E42] leading-relaxed">
            MindSaathi began with a simple, urgent observation: why should life-saving
            emotional tools only exist in English, in clinical textbooks, or behind paywalls?
          </p>
        </div>

        {/* Founder Feature Container */}
        <div className="paper-card rounded-3xl p-6 sm:p-10 lg:p-12 border border-[#E8DACB] bg-white shadow-xl relative overflow-hidden">
          {/* Subtle Background Accent */}
          <div
            className="absolute -top-24 -right-24 w-96 h-96 bg-gradient-to-br from-[#FBECE6] to-[#FEF6DE] rounded-full blur-3xl opacity-60 pointer-events-none"
            aria-hidden="true"
          />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Left: Founder Portrait Area & Replaceable Image Placeholder */}
            <div className="lg:col-span-5 flex flex-col items-center">
              <div className="relative w-full max-w-sm">
                {/* Frame with Soft Drop Shadow & Warm Border */}
                <div className="relative aspect-4/5 rounded-3xl overflow-hidden border-4 border-[#FAF2E6] bg-[#F6ECE0] shadow-lg">
                  <Image
                    src="/images/anya-narayan.jpg"
                    alt="Anya Narayan, Founder of MindSaathi"
                    fill
                    sizes="(max-width: 1024px) 100vw, 400px"
                    className="object-cover object-top"
                    priority={false}
                  />
                </div>

                {/* Floating Student-Led Badge */}
                <div className="absolute -bottom-4 -left-4 sm:left-4 px-4 py-2 rounded-2xl bg-white border border-[#E8DACB] shadow-lg flex items-center gap-2">
                  <div className="w-8 h-8 rounded-xl bg-[#FBECE6] text-[#D95D39] flex items-center justify-center">
                    <GraduationCap className="w-4 h-4" />
                  </div>
                  <div className="text-left">
                    <div className="text-[10px] font-bold uppercase tracking-wider text-[#8A7A6E]">
                      Student-Led Initiative
                    </div>
                    <div className="text-xs font-bold text-[#25201B]">
                      Grade 11 IB Student
                    </div>
                  </div>
                </div>

                {/* Floating Location Badge */}
                <div className="absolute top-4 right-4 px-3 py-1.5 rounded-full bg-white/90 backdrop-blur-xs border border-[#E8DACB] shadow-xs flex items-center gap-1.5 text-xs font-semibold text-[#54463A]">
                  <MapPin className="w-3.5 h-3.5 text-[#D95D39]" />
                  <span>Mumbai, India</span>
                </div>
              </div>
            </div>

            {/* Right: Biography & Founder's Story */}
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FAF0E4] text-[#B54220] text-xs font-bold uppercase tracking-wider mb-3">
                <Heart className="w-3.5 h-3.5" />
                <span>Meet the Founder</span>
              </div>

              <h3 className="text-3xl sm:text-4xl font-extrabold text-[#25201B]">
                Anya Narayan
              </h3>

              <p className="mt-1 text-base sm:text-lg font-semibold text-[#8C3F22]">
                Mumbai-based Grade 11 IB student, youth mental health advocate and founder of MindSaathi.
              </p>

              {/* Exact Founder Biography */}
              <div className="mt-6 space-y-4 text-sm sm:text-base text-[#4F4337] leading-relaxed">
                <p>
                  Anya Narayan is a Mumbai-based Grade 11 IB student, youth mental health
                  advocate, and the founder of MindSaathi — an initiative making practical
                  mental health tools accessible in everyday spoken Hindi for underserved children.
                </p>
                <p>
                  After leading wellbeing sessions with <strong>Tribes for Good</strong>, Anya saw that
                  clinical mental health concepts rarely reach children in shelter homes because of
                  language barriers and abstract jargon.
                </p>
                <p>
                  To bridge this gap, she founded MindSaathi at <strong>Caring Hands</strong> in Mumbai,
                  working directly with children aged 7 to 15.
                </p>
                <p>
                  Anya single-handedly created the entire Hindi program, writing original scripts,
                  designing flashcards, and making a takeaway booklet built around one simple idea
                  and one same-day coping tool per session.
                </p>
              </div>

              {/* Founder's Note Section */}
              <div className="mt-8 p-6 rounded-2xl bg-[#FAF5EB] border-l-4 border-l-[#D95D39] border border-[#EADFD0] relative">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#B54220] mb-2">
                  <Quote className="w-4 h-4" />
                  <span>Founder&apos;s Note • आन्या का संदेश</span>
                </div>
                <blockquote className="text-sm sm:text-base font-serif italic text-[#25201B] leading-relaxed">
                  &ldquo;When you sit on the floor of a shelter home with a group of 10-year-olds,
                  you realize they don&apos;t need clinical theories. They need a simple, respectful
                  way to say: &lsquo;Mujhe gussa aa raha hai, aur main samajhna chahta hoon kyun.&rsquo;
                  MindSaathi was built with them, for them, in their everyday words. If one child
                  can pause instead of hurting themselves or someone else, this work has fulfilled its purpose.&rdquo;
                </blockquote>
                <div className="mt-3 text-right text-xs font-bold text-[#6D5E51]">
                  — Anya Narayan, Founder of MindSaathi
                </div>
              </div>

              {/* Action Callout */}
              <div className="mt-6 flex flex-wrap items-center gap-4">
                <a
                  href="#join"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#D95D39] text-white text-xs sm:text-sm font-bold hover:bg-[#B54220] shadow-sm transition-all"
                >
                  <span>Collaborate with Anya</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
                <span className="text-xs text-[#7A6C5E]">
                  Open to school partnerships, NGO workshops & student facilitators.
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Official Recognition, NGO Letter & Fellowship Credentials */}
        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Caring Hands NGO Letter */}
          <div className="paper-card rounded-3xl p-6 bg-white border border-[#E8DACB] shadow-md flex flex-col sm:flex-row gap-5 items-start">
            <button
              type="button"
              onClick={() => setActiveDocModal("letter")}
              className="relative w-full sm:w-32 aspect-3/4 rounded-xl overflow-hidden border border-[#D8C7B5] bg-[#FAF5EB] shrink-0 group cursor-pointer"
              aria-label="View full Caring Hands NGO verification letter"
            >
              <Image
                src="/images/proof/caring-hands-letter.jpg"
                alt="Official letter of appreciation from Caring Hands NGO certifying Anya Narayan's MindSaathi workshops"
                fill
                sizes="150px"
                className="object-cover object-top transition-transform duration-300 group-hover:scale-105"
              />
              <span className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-white text-xs font-bold gap-1">
                <Eye className="w-3.5 h-3.5" />
                View
              </span>
            </button>

            <div className="flex-1">
              <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#FBECE6] text-[#B54220] text-[11px] font-bold uppercase tracking-wider">
                <FileCheck2 className="w-3.5 h-3.5" />
                <span>NGO Verification Letter</span>
              </div>
              <h4 className="mt-2 font-extrabold text-lg text-[#25201B]">
                Caring Hands NGO, Mumbai
              </h4>
              <p className="mt-1 text-xs sm:text-sm text-[#5A4E42] leading-relaxed">
                Official letter certifying that Anya conducted three Hindi wellbeing
                workshops (<em>&ldquo;Mann Ka Mausam&rdquo;</em> series) on{" "}
                <strong>6 Aug, 2 Oct &amp; 13 Nov 2026</strong> for{" "}
                <strong>15–20 children</strong> aged 10–14 years.
              </p>
              <p className="mt-2 text-[11px] text-[#7A6C5E]">
                Signed by Shubham Sambhaji Wandhekar, Project Manager • Caring Hands NGO
              </p>
              <button
                type="button"
                onClick={() => setActiveDocModal("letter")}
                className="mt-3 inline-flex items-center gap-1.5 text-xs font-bold text-[#D95D39] hover:underline cursor-pointer"
              >
                <Eye className="w-3.5 h-3.5" />
                <span>Read Full Letter</span>
              </button>
            </div>
          </div>

          {/* TribesforGOOD Junior Fellow Certificate */}
          <div className="paper-card rounded-3xl p-6 bg-white border border-[#E8DACB] shadow-md flex flex-col sm:flex-row gap-5 items-start">
            <button
              type="button"
              onClick={() => setActiveDocModal("certificate")}
              className="relative w-full sm:w-36 aspect-4/3 rounded-xl overflow-hidden border border-[#D8C7B5] bg-[#FAF5EB] shrink-0 group cursor-pointer"
              aria-label="View full TribesforGOOD Junior Fellow Certificate"
            >
              <Image
                src="/images/proof/tribesforgood-certificate.jpg"
                alt="TribesforGOOD Junior Fellow Certificate of Completion awarded to Anya Narayan"
                fill
                sizes="160px"
                className="object-cover transition-transform duration-300 group-hover:scale-105"
              />
              <span className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-white text-xs font-bold gap-1">
                <Eye className="w-3.5 h-3.5" />
                View
              </span>
            </button>

            <div className="flex-1">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#EBF2EE] text-[#265E4C] text-[11px] font-bold uppercase tracking-wider">
                  <Award className="w-3.5 h-3.5" />
                  <span>Fellowship Credential</span>
                </div>
                <span className="text-[11px] font-semibold text-[#6A5D50]">
                  11 June – 23 July 2026
                </span>
              </div>

              <h4 className="mt-2 font-extrabold text-lg text-[#25201B]">
                TribesforGOOD Junior Fellow
              </h4>

              <p className="mt-1 text-xs sm:text-sm text-[#5A4E42] leading-relaxed">
                Awarded Certificate of Completion for <strong>35 hours of community service</strong>,
                empowering <strong>40+ students</strong> through{" "}
                <em>&ldquo;My Brain, My Way: Understanding ADHD &amp; Learning Differences.&rdquo;</em>
              </p>

              <p className="mt-2 text-[11px] text-[#7A6C5E]">
                Signed by Mandeep Kaur (TribesforGOOD), Santosh Phad &amp; Bharathy Tahiliani
              </p>

              <button
                type="button"
                onClick={() => setActiveDocModal("certificate")}
                className="mt-3 inline-flex items-center gap-1.5 text-xs font-bold text-[#265E4C] hover:underline cursor-pointer"
              >
                <Eye className="w-3.5 h-3.5" />
                <span>View Full Certificate</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Modal for Caring Hands Letter or TribesforGOOD Certificate */}
      {activeDocModal && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={
            activeDocModal === "letter"
              ? "Caring Hands NGO Verification Letter"
              : "TribesforGOOD Junior Fellow Certificate"
          }
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs"
        >
          <div className="bg-white rounded-3xl max-w-3xl w-full max-h-[90vh] overflow-y-auto p-4 sm:p-6 relative shadow-2xl">
            <button
              type="button"
              onClick={() => setActiveDocModal(null)}
              aria-label="Close document preview"
              className="absolute top-4 right-4 z-10 p-2 rounded-full bg-white/90 text-[#25201B] hover:bg-[#FAF0E4] shadow-sm cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
            <div className="relative w-full">
              {activeDocModal === "letter" ? (
                <Image
                  src="/images/proof/caring-hands-letter.jpg"
                  alt="Official letter from Caring Hands NGO certifying Anya Narayan's MindSaathi workshops"
                  width={900}
                  height={1200}
                  className="w-full h-auto rounded-xl"
                />
              ) : (
                <Image
                  src="/images/proof/tribesforgood-certificate.jpg"
                  alt="TribesforGOOD Junior Fellow Certificate of Completion awarded to Anya Narayan"
                  width={1024}
                  height={724}
                  className="w-full h-auto rounded-xl"
                />
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
