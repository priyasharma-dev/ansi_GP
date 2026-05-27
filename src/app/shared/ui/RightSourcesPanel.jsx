"use client";

import { useState } from "react";
import { ChevronRight, Sparkles } from "lucide-react";

import SourceCard from "./SourceCard";

const DEFAULT_VISIBLE_COUNT = 3;

export default function RightSourcesPanel({
  title = "Top sources",
  countLabel = "Sources",
  items = [],
  questions = [],
}) {
  const [isExpanded, setIsExpanded] = useState(false);
  const visibleItems = isExpanded
    ? items
    : items.slice(0, DEFAULT_VISIBLE_COUNT);
  const shouldShowToggle = items.length > DEFAULT_VISIBLE_COUNT;

  return (
    <div className="flex h-full w-full min-w-0 flex-col overflow-hidden bg-transparent px-5 py-5">
      <div
        className={`flex-1 overflow-x-hidden pr-1 ${
          isExpanded ? "overflow-y-auto overscroll-contain" : "overflow-hidden"
        }`}
      >
        <div className="flex min-w-0 flex-col gap-0">
          <section className="pb-6">
            <div className="mb-4 flex min-w-0 items-center gap-2">
              <span className="inline-flex items-center gap-2 rounded-full bg-[#F2F5FB] px-3 py-1.5 text-[12px] font-medium text-[#344054]">
                <Sparkles size={14} className="text-[#4F6EF7]" />
                {countLabel}
              </span>
            </div>

            <p className="mb-4 text-[16px] font-semibold tracking-[-0.03em] text-[#111827]">
              {title}
            </p>

            <div className="divide-y divide-[#EEF2F6]">
              {visibleItems.map((item) => (
                <SourceCard key={item.id} item={item} />
              ))}
            </div>

            {shouldShowToggle ? (
              <button
                type="button"
                onClick={() => setIsExpanded((value) => !value)}
                className="mt-4 inline-flex w-full items-center justify-center rounded-full bg-[#F3F4F6] px-4 py-3 text-[13px] font-medium text-[#344054] transition-colors duration-200 hover:bg-[#ECEEF2]"
              >
                {isExpanded ? "Show Less" : "Show All"}
              </button>
            ) : null}
          </section>

          {questions.length > 0 ? (
            <section className="border-t border-[#EEF2F6] pt-6">
              <div className="mb-4 flex min-w-0 items-center gap-2">
                <Sparkles size={14} className="text-[#4F6EF7]" />
                <p className="text-[14px] font-semibold text-[#111827]">
                  Follow-up questions you can ask
                </p>
              </div>

              <div className="divide-y divide-[#EEF2F6]">
                {questions.map((question) => (
                  <div
                    key={question}
                    className="flex min-w-0 items-center justify-between gap-3 px-0 py-3 text-left first:pt-0 last:pb-0"
                  >
                    <p className="line-clamp-2 text-[12px] leading-5 text-[#344054]">
                      {question}
                    </p>
                    <ChevronRight
                      size={14}
                      className="shrink-0 text-[#98A2B3]"
                    />
                  </div>
                ))}
              </div>
            </section>
          ) : null}
        </div>
      </div>
    </div>
  );
}
