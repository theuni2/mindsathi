"use client";

import React from "react";
import Link from "next/link";
import { Printer, ArrowLeft } from "lucide-react";

export default function PrintToolbar({ title }: { title: string }) {
  return (
    <div className="print:hidden sticky top-0 z-40 bg-[#FAF5EB] border-b border-[#E8DACB] px-4 py-3">
      <div className="max-w-4xl mx-auto flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <Link
            href="/#toolkit"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white border border-[#D8C9B9] text-xs font-semibold text-[#4A3C2F] hover:bg-[#FAF0E4] transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Toolkit</span>
          </Link>
          <span className="text-xs font-bold text-[#25201B] truncate max-w-[220px] sm:max-w-md">
            {title}
          </span>
        </div>

        <button
          type="button"
          onClick={() => window.print()}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#D95D39] hover:bg-[#B54220] text-white text-xs font-bold shadow-sm transition-all cursor-pointer"
        >
          <Printer className="w-4 h-4" />
          <span>Print / Save as PDF (A4)</span>
        </button>
      </div>
    </div>
  );
}
