"use client"

import { IconPrinter } from "./Icons"

export default function PrintButton() {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      className="inline-flex items-center gap-2 px-5 py-3 min-h-[48px] border border-white/[.18] text-[#ede9e3] font-display font-semibold text-sm rounded-[4px] transition-all duration-300 hover:border-gold hover:text-gold hover:-translate-y-0.5 cursor-pointer"
    >
      <IconPrinter className="w-4 h-4" />
      Print / Save PDF
    </button>
  )
}
