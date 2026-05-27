"use client";

import { ChartNoAxesCombined } from "lucide-react";

export default function FashionInsights({ content }) {
  if (!content?.insight) {
    return null;
  }

  return (
    <div className="mb-8 w-full">
      <div className="overflow-hidden rounded-[24px] border border-[#E3EBF7] bg-white px-6 py-6 shadow-[0_18px_44px_rgba(86,123,255,0.06)]">
        <div className="flex min-w-0 items-start gap-4">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#F4F7FF] text-[#4F6EF7] shadow-[0_8px_22px_rgba(79,110,247,0.08)]">
            <ChartNoAxesCombined size={18} />
          </div>
          <div className="min-w-0">
            <h3 className="text-[18px] font-semibold tracking-[-0.02em] text-[#1F2937]">
              {content.insight.title}
            </h3>
            <p className="mt-2 max-w-[760px] text-[15px] leading-7 text-[#556070]">
              {content.insight.body}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
