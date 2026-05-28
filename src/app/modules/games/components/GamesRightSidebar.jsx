"use client";

import { Sparkles, ShieldCheck } from "lucide-react";

export default function GamesRightSidebar({
  selectedProduct,
  topSources = [],
}) {
  if (!selectedProduct) {
    return (
      <div className="max-h-[calc(100vh-2rem)] overflow-y-auto pr-2">
        <div className="rounded-[24px] border border-[#E5E7EB] bg-white p-5 shadow-[0_8px_20px_rgba(15,23,42,0.04)]">
          <h3 className="text-lg font-semibold text-[#111827]">Game details</h3>
          <p className="mt-2 text-sm text-[#6B7280]">
            Select a game to see its ratings, platform notes, and trusted
            sources.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="max-h-[calc(100vh-2rem)] overflow-y-auto pr-2">
      <div className="p-5">
        <img
          src={selectedProduct.image}
          alt={selectedProduct.title}
          className="h-48 w-full rounded-[18px] object-cover"
        />

        <div className="mt-4 flex items-center justify-between gap-3">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#A78BFA]">
              {selectedProduct.source}
            </p>
            <h3 className="mt-1 text-xl font-bold text-[#111827]">
              {selectedProduct.title}
            </h3>
          </div>

          <span className="rounded-full bg-[#F5F3FF] px-2.5 py-1 text-[11px] font-semibold text-[#6D28D9]">
            {selectedProduct.rating?.toFixed?.(1) || selectedProduct.rating}
          </span>
        </div>

        <p className="mt-3 text-[14px] leading-[1.6] text-[#4B5563]">
          {selectedProduct.description}
        </p>

        <div className="mt-4 flex flex-wrap gap-2">
          {(selectedProduct.tags || []).map((tag) => (
            <span
              key={tag}
              className="rounded-full bg-[#FFF7ED] px-2.5 py-1 text-[10px] font-semibold text-[#EA580C]"
            >
              {tag}
            </span>
          ))}
        </div>

        <div className="mt-5 grid gap-3">
          <div className="rounded-[18px] bg-[#F8FAFF] p-3">
            <div className="flex items-center gap-2 text-[#4F46E5]">
              <Sparkles size={16} />
              <p className="text-[12px] font-semibold uppercase tracking-[0.16em]">
                Highlights
              </p>
            </div>
            <p className="mt-2 text-sm text-[#4B5563]">
              {selectedProduct.ansiReason || selectedProduct.description}
            </p>
          </div>

          <div className="rounded-[18px] bg-[#F7FDF9] p-3">
            <div className="flex items-center gap-2 text-[#059669]">
              <ShieldCheck size={16} />
              <p className="text-[12px] font-semibold uppercase tracking-[0.16em]">
                Rating
              </p>
            </div>
            <p className="mt-2 text-sm text-[#4B5563]">
              ⭐ {selectedProduct.rating} player rating
            </p>
          </div>
        </div>

        <div className="mt-6 border-t border-[#F3F4F6] pt-4">
          <h4 className="text-sm font-semibold text-[#111827]">Top sources</h4>
          <ul className="mt-2 space-y-2 text-sm text-[#6B7280]">
            {topSources.map((source) => (
              <li key={source.title}>• {source.title}</li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
