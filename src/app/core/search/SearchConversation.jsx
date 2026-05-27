"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

import { useCategoryModule } from "@/app/shared/hooks/useCategoryModule";

import AIThinkingSteps from "./AIThinkingSteps";
import SearchProgress from "./SearchProgress";
import SearchResultStream from "./SearchResultStream";

const thinkingSteps = [
  "Understanding query",
  "Analyzing trends",
  "Scanning 12+ platforms",
  "Ranking results",
  "Preparing response",
];

export default function SearchConversation({
  query,
  resolvedQuery,
  content,
  loading,
}) {
  const activeCategory = resolvedQuery?.category || "generic";
  const categoryModule = useCategoryModule(activeCategory);
  const conversationConfig = categoryModule.config?.conversation || {};
  const InlineSidebarComponent = categoryModule.InlineSidebar;
  const conversationRowClass = conversationConfig.rowClass || "";
  const contentColumnClass = conversationConfig.contentColumnClass || "";
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    if (!loading) {
      queueMicrotask(() => {
        setActiveIndex(thinkingSteps.length);
      });
      return;
    }

    queueMicrotask(() => {
      setActiveIndex(0);
    });

    const interval = setInterval(() => {
      setActiveIndex((current) =>
        current >= thinkingSteps.length - 1 ? current : current + 1
      );
    }, 700);

    return () => clearInterval(interval);
  }, [loading]);

  return (
    <div className={`mx-auto flex w-full min-w-0 flex-col ${conversationConfig.wrapperClass || "gap-5"}`}>
      <div className={`flex w-full min-w-0 flex-col min-[1320px]:flex-row min-[1320px]:items-start min-[1320px]:gap-6 ${conversationRowClass}`}>
        <div className={`min-w-0 flex-1 ${contentColumnClass}`}>
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex w-full min-w-0 justify-end"
          >
            <div className="flex w-full min-w-0 items-start justify-end gap-2">
              <div className="flex min-w-0 flex-col items-end">
                <div
                  className={`
                    min-w-0
                    max-w-[460px]
                    rounded-[32px]
                    rounded-tr-[4px]
                    bg-[#ECF2FF]
                    px-8
                    py-4
                    text-[#172133]
                    ${conversationConfig.userBubbleClass || ""}
                  `}
                >
                  <p className="break-words text-[15px] font-medium leading-[1.5] tracking-[-0.02em]">
                    {query}
                  </p>
                </div>

                <p className="mt-2 text-right text-[11px] font-normal leading-[1.5] text-[#64748B]">
                  10:30 AM
                </p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.05 }}
            className={`flex w-full min-w-0 flex-col ${conversationConfig.assistantStackClass || "gap-5"}`}
          >
            <div className={`flex min-w-0 items-start ${conversationConfig.assistantRowClass || "gap-3"}`}>
              {loading ? (
                <div className="min-w-0 flex-1 space-y-4">
                  <SearchProgress
                    currentStep={Math.min(activeIndex + 1, thinkingSteps.length)}
                    totalSteps={thinkingSteps.length}
                    label="ANSI is thinking..."
                  />
                  <AIThinkingSteps
                    steps={thinkingSteps}
                    activeIndex={activeIndex}
                  />
                </div>
              ) : (
                <SearchResultStream
                  query={query}
                  resolvedQuery={resolvedQuery}
                />
              )}
            </div>
          </motion.div>
        </div>

        {!loading && InlineSidebarComponent && content ? (
          <InlineSidebarComponent
            content={content}
            query={query}
          />
        ) : null}
      </div>
    </div>
  );
}
