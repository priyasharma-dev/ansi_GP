"use client";

import { ExternalLink } from "lucide-react";
import { useRouter } from "next/navigation";

function getComparisonRoute(category = "insurance", query = "") {
  const baseRoute =
    category && category !== "generic" ? `/${category}/comparison` : "/comparison";

  return query ? `${baseRoute}?q=${encodeURIComponent(query)}` : baseRoute;
}

function providerToneClass(logoStyle) {
  if (logoStyle === "statefarm") return "text-[#DA291C]";
  if (logoStyle === "progressive") return "text-[#2456D8]";
  if (logoStyle === "usaa") return "text-[#173F9F]";
  return "text-[#1E40AF]";
}

export default function InsuranceQuickComparisonSection({
  rows = [],
  query = "",
  category = "insurance",
}) {
  const router = useRouter();

  return (
    <section className="mt-10">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h3 className="text-[22px] font-semibold tracking-[-0.03em] text-[#111827]">
            Quick Comparison
          </h3>
          <p className="mt-1 text-[14px] text-[#6A7282]">
            A side-by-side look at our top picks.
          </p>
        </div>

        <button
          type="button"
          onClick={() => router.push(getComparisonRoute(category, query))}
          aria-label="Open full comparison page"
          className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#D7DEE9] bg-white text-[#2563EB] shadow-[0_6px_16px_rgba(15,23,42,0.04)] transition hover:border-[#BFD0EC] hover:bg-[#F8FBFF]"
        >
          <ExternalLink size={16} />
        </button>
      </div>

      <div className="mt-5 overflow-x-auto rounded-[24px] border border-[#E6EBF2] bg-white shadow-[0_6px_20px_rgba(15,23,42,0.03)]">
        <div className="min-w-[720px]">
          <div className="grid grid-cols-[1.2fr_1fr_1fr_2fr] gap-4 border-b border-[#EDF2F7] px-5 py-4 text-[10.5px] font-semibold uppercase tracking-[0.16em] text-[#98A2B3]">
            <p>Provider</p>
            <p>Best For</p>
            <p>Est. Monthly Rate</p>
            <p>Highlights</p>
          </div>

          {rows.map((row, index) => (
            <div
              key={row.providerId || row.provider}
              className={`grid grid-cols-[1.2fr_1fr_1fr_2fr] gap-4 px-5 py-4 text-[13px] leading-[1.5] ${
                index < rows.length - 1 ? "border-b border-[#F1F4F8]" : ""
              }`}
            >
              <p className={`font-bold ${providerToneClass(row.logoStyle)}`}>
                {row.provider}
              </p>
              <p className="text-[#475467]">{row.bestFor}</p>
              <p className="font-semibold text-[#111827]">
                {row.rate}
                <span className="ml-1 text-[11px] font-normal text-[#6B7280]">/mo</span>
              </p>
              <p className="text-[#667085]">{row.highlights}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
