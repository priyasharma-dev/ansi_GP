"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { useEffect, useMemo, useState } from "react";

import StreamingResponse from "@/app/core/engine/StreamingResponse";
import { useSearchUI } from "@/app/core/state/SearchUIContext";
import { useCategoryModule } from "@/app/shared/hooks/useCategoryModule";
import { fadeUpTransition, fadeUpVariants } from "@/app/shared/motion/fadeUp";

import ExpandedProductExplorer from "./ExpandedProductExplorer";
import ScrollableRecommendationRow from "./ScrollableRecommendationRow";

import QuickPicksRow from "@/app/modules/skincare/components/QuickPicksRows";

import AllRecommendations from "@/app/modules/skincare/components/AllRecommendations";

export default function SearchResultStream({
  query,
  resolvedQuery,
}) {
  const [currentTime, setCurrentTime] = useState("");

  useEffect(() => {
    const timer = window.setTimeout(() => {
      const formattedTime = new Date().toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      });

      setCurrentTime(formattedTime);
    }, 0);

    return () => window.clearTimeout(timer);
  }, []);

  const category = resolvedQuery?.category || "generic";
  const categoryModule = useCategoryModule(category);
  const content = useMemo(
    () => categoryModule.getSearchExperienceContent(query, resolvedQuery),
    [categoryModule, query, resolvedQuery],
  );
  const { activeExplorer, openRightPanel, closeExplorer } = useSearchUI();
  const ExplorerComponent = categoryModule.Explorer || ExpandedProductExplorer;
  const InsightsComponent = categoryModule.Insights;
  const PostSectionsComponent = categoryModule.PostSections;
  const ResponseComponent = categoryModule.ResponseComponent;
  const ContentComponent = categoryModule.ContentComponent;
  const streamConfig = categoryModule.config?.stream || {};
  const streamContentInset = streamConfig.contentInset || "";
  const shouldAlignToSearchFrame =
    category !== "generic" && category !== "clarification";
  const alignedContentFrameStyle = streamContentInset
    ? {
        paddingInline: `calc(var(--search-feed-side-padding, 24px) + ${streamContentInset})`,
      }
    : undefined;

  const introText =
    content.conversationalReply?.intro ||
    `I found relevant ${category} results for "${query}".`;

  const contentSections = (
    <>
      {InsightsComponent ? <InsightsComponent content={content} /> : null}

      {activeExplorer ? (
        <div className="mb-8">
          <ExplorerComponent
            key={`${activeExplorer.type}-${activeExplorer.payload?.title || "explorer"}`}
            explorer={activeExplorer}
            onClose={closeExplorer}
            onSelectProduct={openRightPanel}
          />
        </div>
      ) : null}

      {ContentComponent ? (
        <ContentComponent
          content={content}
          query={query}
          resolvedQuery={resolvedQuery}
          onSelectProduct={openRightPanel}
        />
      ) : (
        <div className={`w-full ${streamConfig.sectionsGapClass || "space-y-9"}`}>
          {content.sections.map((section, index) => (
            <div key={section.id} className="w-full min-w-0">
              <motion.div
                variants={fadeUpVariants}
                initial="initial"
                animate="animate"
                transition={fadeUpTransition(index * 0.08)}
              >
                <ScrollableRecommendationRow
                  category={category}
                  title={section.title}
                  description={section.description}
                  products={section.products}
                  onSelectCard={openRightPanel}
                />
              </motion.div>
              {streamConfig.sectionDividerClass && index < content.sections.length - 1 ? (
                <div className={streamConfig.sectionDividerClass} />
              ) : null}
            </div>
          ))}
        </div>
      )}
    </>
  );

  return (
    <div
      className={`flex w-full min-w-0 flex-col ${streamConfig.rootGapClass || "gap-6"}`}
    >
      <motion.div
        variants={fadeUpVariants}
        initial="initial"
        animate="animate"
        className={`flex min-w-0 items-start ${streamConfig.headerGapClass || "gap-2"}`}
      >
        <Image
          src="/iconansi.png"
          alt="ANSI"
          width={30}
          height={30}
          className="mt-0.5 shrink-0 object-contain"
        />

        <div className={`min-w-0 flex-1 ${streamConfig.headerPaddingTopClass || "pt-0"}`}>
          {ResponseComponent ? (
            <ResponseComponent
              text={introText}
              currentTime={currentTime}
              content={content}
            />
          ) : (
            <>
              <div className={`${streamConfig.introMarginTopClass || "mt-1"} min-w-0 max-w-[980px]`}>
                <StreamingResponse text={introText} />
              </div>

              <p className="mt-2 text-[14px] text-[#A1A9B7]">
                {currentTime}
              </p>
            </>
          )}
        </div>
      </motion.div>

      <div className="mt-8 w-full min-w-0">
        {shouldAlignToSearchFrame ? (
          <div
            className="content-frame min-w-0"
            style={alignedContentFrameStyle}
          >
            {contentSections}
          </div>
        ) : null}

        {category === "skincare" ? (
          <div className="space-y-10">
            <QuickPicksRow
              products={
                content.sections?.flatMap((section) => section.products) || []
              }
              onSelectProduct={openRightPanel}
            />

            <AllRecommendations
              products={content.recommendations || []}
              onSelectProduct={openRightPanel}
            />
          </div>
        ) : (
          <div
            className={`w-full ${streamConfig.sectionsGapClass || "space-y-9"}`}
          >
            {content.sections.map((section, index) => (
              <div key={section.id} className="w-full min-w-0">
                <motion.div
                  variants={fadeUpVariants}
                  initial="initial"
                  animate="animate"
                  transition={fadeUpTransition(index * 0.08)}
                >
                  <ScrollableRecommendationRow
                    category={category}
                    title={section.title}
                    description={section.description}
                    products={section.products}
                    onSelectCard={openRightPanel}
                  />
                </motion.div>
                {streamConfig.sectionDividerClass &&
                index < content.sections.length - 1 ? (
                  <div className={streamConfig.sectionDividerClass} />
                ) : null}
              </div>
            ))}
          </div>
        )}

        {/* {PostSectionsComponent ? (
          <PostSectionsComponent content={content} query={query} />
        ) : null}
        ) : (
          <div
            className="w-full min-w-0"
            style={{
              paddingInline: streamContentInset || undefined,
            }}
          >
            {contentSections}
          </div>
        )} */}
      </div>

      {PostSectionsComponent ? (
        shouldAlignToSearchFrame ? (
          <div
            className="content-frame min-w-0"
            style={alignedContentFrameStyle}
          >
            <PostSectionsComponent content={content} query={query} />
          </div>
        ) : (
          <div
            style={{
              paddingInline: streamContentInset || undefined,
            }}
          >
            <PostSectionsComponent content={content} query={query} />
          </div>
        )
      ) : null}
    </div>
  );
}
