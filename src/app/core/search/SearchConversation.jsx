"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";

import { useCategoryModule } from "@/app/shared/hooks/useCategoryModule";
import RightPanel from "@/app/shared/ui/RightPanel";

import AnsiTypingLoader from "./AnsiTypingLoader";
import SearchResultStream from "./SearchResultStream";

export default function SearchConversation({
  query,
  resolvedQuery,
  content,
  loading,
}) {
  const activeCategory = resolvedQuery?.category || "generic";
  const categoryModule = useCategoryModule(activeCategory);
  const conversationConfig = categoryModule.config?.conversation || {};
  const workspaceConfig = categoryModule.config?.workspace || {};
  const panelConfig = categoryModule.config?.rightPanel || {};
  const conversationRowClass = conversationConfig.rowClass || "";
  const contentColumnClass = conversationConfig.contentColumnClass || "";
  const usesIntegratedResultSidebar =
    content?.resultMode === "sponsored-picks-v2";
  const usesInlineSidebarRail = panelConfig.useDesktopShellPanel === false;
  const shouldAlignLoaderToContent =
    activeCategory !== "generic" && activeCategory !== "clarification";
  const loaderContentInset =
    workspaceConfig.centerContentInset ??
    (shouldAlignLoaderToContent ? "42px" : "");
  const loaderFrameStyle = shouldAlignLoaderToContent
    ? {
        maxWidth: "min(80vw, var(--search-feed-max-width, 1060px))",
        paddingInline: `calc(var(--search-feed-side-padding, 24px) + ${loaderContentInset})`,
      }
    : {
        maxWidth: "min(80vw, 960px)",
      };
  const [messageTime, setMessageTime] = useState("");

  useEffect(() => {
    const formattedTime = new Date().toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
    });

    setMessageTime(formattedTime);
  }, [query]);

  return (
    <div
      className={`mx-auto flex w-full min-h-0 min-w-0 flex-col ${conversationConfig.wrapperClass || "gap-5"}`}
    >
      <div
        className={`flex w-full min-h-0 min-w-0 flex-col min-[1320px]:flex-row min-[1320px]:items-start min-[1320px]:gap-6 ${conversationRowClass}`}
      >
        <div className={`min-h-0 min-w-0 flex-1 ${contentColumnClass}`}>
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
                  {messageTime}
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
            <div
              className={`flex min-w-0 items-start ${conversationConfig.assistantRowClass || "gap-3"}`}
            >
              {loading ? (
                <div
                  className="content-frame min-w-0 flex-1 pt-1"
                  style={loaderFrameStyle}
                >
                  <AnsiTypingLoader />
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

        {!loading &&
        !usesIntegratedResultSidebar &&
        usesInlineSidebarRail &&
        content ? (
          <RightPanel
            placement="inline"
            query={query}
            resolvedQuery={resolvedQuery}
            content={content}
          />
        ) : null}
      </div>
    </div>
  );
}
