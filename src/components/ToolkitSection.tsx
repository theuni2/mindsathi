"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Download,
  FileText,
  Search,
  X,
  FileCheck,
  Eye,
  Printer,
  CheckCircle2,
} from "lucide-react";
import { toolkitResources, type ToolkitResource } from "@/data/toolkitData";

export default function ToolkitSection() {
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [activeModalResource, setActiveModalResource] =
    useState<ToolkitResource | null>(null);

  const categories = [
    { id: "all", label: "All Resources" },
    { id: "scripts", label: "Workshop Scripts" },
    { id: "activities", label: "Printable Packs" },
    { id: "flashcards", label: "Feeling Wall Cards" },
    { id: "booklets", label: "Case & Takeaway Cards" },
    { id: "guides", label: "Facilitator Guides" },
  ];

  const filteredResources = toolkitResources.filter((item) => {
    const matchesCategory =
      selectedCategory === "all" || item.category === selectedCategory;
    const matchesQuery =
      item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.hindiTitle.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.workshopCategory.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesQuery;
  });

  return (
    <section
      id="toolkit"
      className="py-16 sm:py-24 bg-[#FAF5EB] border-t border-[#EBDDCE] scroll-mt-20"
      aria-label="Free Open Toolkit"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading & Description */}
        <div className="text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white border border-[#E5D5C2] text-xs font-bold text-[#B54220] uppercase tracking-wider mb-4 shadow-2xs">
            <Download className="w-4 h-4 text-[#D95D39]" />
            <span>Open-Access Resource Library • मुफ़्त टूलकिट</span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-extrabold text-[#25201B] tracking-tight">
            Tools That Travel Beyond the Workshop.
          </h2>

          <p className="mt-4 text-base sm:text-lg text-[#5A4E42] leading-relaxed">
            Every child deserves access to emotional wellbeing resources. All MindSaathi
            workshop scripts, A4 printable packs, case cards, and wall feeling cards are
            100% free to preview, print, or save as PDF.
          </p>
        </div>

        {/* Search Bar & Category Filter Controls */}
        <div className="mt-10 max-w-4xl mx-auto">
          <div className="flex flex-col sm:flex-row gap-3 items-center justify-between">
            {/* Search Input */}
            <div className="relative w-full sm:w-80">
              <label htmlFor="toolkit-search" className="sr-only">
                Search toolkit resources
              </label>
              <Search className="w-4 h-4 text-[#8E7E70] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                id="toolkit-search"
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search scripts, printables, cards..."
                className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-[#D8C9B9] bg-white text-sm text-[#25201B] placeholder:text-[#9A8B7E] focus:outline-hidden focus:border-[#D95D39] focus:ring-2 focus:ring-[#D95D39]/20"
              />
            </div>

            {/* Quick Helper Note */}
            <div className="text-xs text-[#7A6C5E] font-medium flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-[#457B67]" />
              <span>Plain A4 B&amp;W print-ready • Save as PDF in 1 click</span>
            </div>
          </div>

          {/* Filter Pills */}
          <div className="mt-4 flex flex-wrap gap-2">
            {categories.map((cat) => {
              const isSelected = selectedCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                    isSelected
                      ? "bg-[#D95D39] text-white shadow-xs"
                      : "bg-white text-[#524436] border border-[#D8C9B9] hover:bg-[#FAF0E4]"
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Resources Grid */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredResources.map((res) => (
            <div
              key={res.id}
              className="paper-card paper-card-hover rounded-2xl p-6 flex flex-col justify-between border border-[#E8DACB] bg-white"
            >
              <div>
                {/* Header Tags */}
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span
                    className="text-[11px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full"
                    style={{
                      backgroundColor: `${res.badgeColor}18`,
                      color: res.badgeColor,
                    }}
                  >
                    {res.categoryLabel}
                  </span>
                  <span className="text-[11px] font-semibold text-[#87786B] bg-[#FAF5EB] px-2 py-0.5 rounded-md border border-[#E8DACB]">
                    {res.language}
                  </span>
                </div>

                {/* Resource Title & Hindi Subtitle */}
                <h3 className="font-bold text-base sm:text-lg text-[#25201B] leading-snug">
                  {res.title}
                </h3>
                <h4 className="mt-1 font-hindi text-sm font-semibold text-[#8C3F22]">
                  {res.hindiTitle}
                </h4>

                <p className="mt-3 text-xs sm:text-sm text-[#5C5044] leading-relaxed line-clamp-3">
                  {res.description}
                </p>

                {/* Metadata Pills */}
                <div className="mt-4 pt-3 border-t border-[#F0E5D8] flex items-center justify-between text-xs text-[#7A6C5E]">
                  <span className="font-medium text-[#40352A]">
                    {res.pagesOrCards}
                  </span>
                  <span className="text-[11px] bg-[#FAF5EC] px-2 py-0.5 rounded-sm border border-[#EBDDCE]">
                    {res.workshopCategory}
                  </span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="mt-5 pt-3 border-t border-[#F0E5D8] flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setActiveModalResource(res)}
                  className="flex-1 inline-flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl bg-[#FAF0E4] hover:bg-[#F4E1CE] text-[#8C3F22] text-xs font-bold transition-all border border-[#E8D4BF] cursor-pointer"
                >
                  <Eye className="w-3.5 h-3.5" />
                  <span>Preview</span>
                </button>

                <Link
                  href={`/print/${res.id}`}
                  className="inline-flex items-center justify-center gap-1.5 py-2.5 px-3.5 rounded-xl bg-[#D95D39] hover:bg-[#B54220] text-white text-xs font-bold transition-all shadow-xs"
                  title="Open printable A4 sheet / Save as PDF"
                >
                  <Printer className="w-3.5 h-3.5" />
                  <span>Print / PDF</span>
                </Link>
              </div>
            </div>
          ))}
        </div>

        {filteredResources.length === 0 && (
          <div className="mt-12 text-center py-12 bg-white rounded-2xl border border-[#E8DACB]">
            <p className="text-base text-[#5C5044]">
              No resources matched your search query &ldquo;{searchQuery}&rdquo;.
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedCategory("all");
                setSearchQuery("");
              }}
              className="mt-3 text-xs font-bold text-[#D95D39] hover:underline"
            >
              Reset All Filters
            </button>
          </div>
        )}

        {/* Notice for Print Preparation */}
        <div className="mt-12 p-6 rounded-2xl bg-white border border-[#E8DACB] flex flex-col sm:flex-row items-center justify-between gap-4 shadow-xs">
          <div className="flex items-start gap-3">
            <span className="p-2 rounded-xl bg-[#FBECE6] text-[#D95D39] shrink-0 mt-0.5">
              <FileCheck className="w-5 h-5" />
            </span>
            <div>
              <h4 className="font-bold text-sm sm:text-base text-[#25201B]">
                Facilitator Prep Tip: Cut Cards Before the Session
              </h4>
              <p className="mt-0.5 text-xs sm:text-sm text-[#66584B]">
                Everything in our Printable Packs formats cleanly on plain A4 in black and
                white. Cut case cards, reaction cards, and feedback slips before arriving at
                the shelter — and read every card aloud during the session.
              </p>
            </div>
          </div>
          <a
            href="#join"
            className="shrink-0 px-4 py-2.5 rounded-xl bg-[#FAF0E4] hover:bg-[#F3DECB] text-[#8C3F22] text-xs font-bold border border-[#E8D4BF] transition-all"
          >
            Collaborate With Us
          </a>
        </div>
      </div>

      {/* Accessible Interactive Resource Preview Modal */}
      {activeModalResource && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-resource-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs animate-in fade-in duration-200"
        >
          <div className="bg-[#FFFDF9] rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto border-2 border-[#EBDDCE] p-6 sm:p-8 shadow-2xl relative">
            {/* Close Button */}
            <button
              type="button"
              onClick={() => setActiveModalResource(null)}
              className="absolute top-5 right-5 p-2 rounded-full text-[#6E5F52] hover:bg-[#FAF0E4] hover:text-[#25201B] transition-colors cursor-pointer"
              aria-label="Close resource modal"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Modal Header */}
            <div className="flex items-center gap-2 mb-2">
              <span
                className="text-xs font-bold uppercase tracking-wider px-3 py-0.5 rounded-full"
                style={{
                  backgroundColor: `${activeModalResource.badgeColor}20`,
                  color: activeModalResource.badgeColor,
                }}
              >
                {activeModalResource.categoryLabel}
              </span>
              <span className="text-xs text-[#7A6C5E] font-medium">
                • {activeModalResource.workshopCategory}
              </span>
            </div>

            <h3
              id="modal-resource-title"
              className="text-2xl font-extrabold text-[#25201B] leading-tight"
            >
              {activeModalResource.title}
            </h3>
            <h4 className="mt-1 font-hindi text-base font-bold text-[#8C3F22]">
              {activeModalResource.hindiTitle}
            </h4>

            <p className="mt-3 text-sm text-[#5C5044] leading-relaxed">
              {activeModalResource.description}
            </p>

            {/* Metadata Badges */}
            <div className="mt-4 grid grid-cols-2 sm:grid-cols-3 gap-2 p-3 rounded-xl bg-[#FAF5EB] border border-[#E8DACB] text-xs text-[#524436]">
              <div>
                <span className="text-[10px] uppercase font-bold text-[#87786B] block">
                  Language
                </span>
                <span className="font-bold text-[#25201B]">
                  {activeModalResource.language}
                </span>
              </div>
              <div>
                <span className="text-[10px] uppercase font-bold text-[#87786B] block">
                  Format
                </span>
                <span className="font-bold text-[#25201B]">
                  {activeModalResource.fileFormat}
                </span>
              </div>
              <div>
                <span className="text-[10px] uppercase font-bold text-[#87786B] block">
                  Scope
                </span>
                <span className="font-bold text-[#25201B]">
                  {activeModalResource.pagesOrCards}
                </span>
              </div>
            </div>

            {/* Sample Excerpt Preview */}
            <div className="mt-6">
              <span className="text-xs font-bold uppercase tracking-wider text-[#735A42] flex items-center gap-1.5 mb-2">
                <FileText className="w-4 h-4 text-[#D95D39]" />
                <span>Content Excerpt (Spoken Hindi):</span>
              </span>
              <div className="p-4 rounded-xl bg-white border border-[#EADFD0] text-sm font-hindi text-[#25201B] leading-relaxed shadow-2xs">
                &ldquo;{activeModalResource.sampleExcerpt}&rdquo;
              </div>
            </div>

            {/* Print Note */}
            <div className="mt-5 p-4 rounded-xl bg-[#EBF2EE] border border-[#C5DDD1] flex items-start gap-3">
              <CheckCircle2 className="w-5 h-5 text-[#265E4C] shrink-0 mt-0.5" />
              <div className="text-xs text-[#265E4C]">
                <strong>Print &amp; Facilitation Note:</strong> {activeModalResource.printNotes}
              </div>
            </div>

            {/* Modal Actions */}
            <div className="mt-6 pt-4 border-t border-[#EBDDCE] flex flex-wrap items-center justify-end gap-3">
              <button
                type="button"
                onClick={() => setActiveModalResource(null)}
                className="px-4 py-2.5 rounded-xl border border-[#D8C9B9] text-xs font-semibold text-[#524436] hover:bg-[#FAF4EC] cursor-pointer"
              >
                Close Preview
              </button>

              <Link
                href={`/print/${activeModalResource.id}`}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#D95D39] hover:bg-[#B54220] text-white text-xs font-bold shadow-md transition-all"
              >
                <Printer className="w-4 h-4" />
                <span>Open Printable A4 / Save PDF</span>
              </Link>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
