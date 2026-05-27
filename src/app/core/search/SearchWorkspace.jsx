"use client";

import { useEffect, useLayoutEffect, useMemo, useRef } from "react";

import ConversationalSearchLayout from "@/app/core/layout/ConversationalSearchLayout";
import SearchAxisContainer from "@/app/core/layout/SearchAxisContainer";
import { useSearchUI } from "@/app/core/state/SearchUIContext";
import { useCategoryModule } from "@/app/shared/hooks/useCategoryModule";
import ResultsPageHeader from "@/app/shared/ui/ResultsPageHeader";
import { resolveCategoryPageTitle } from "@/app/shared/ui/categoryLayoutUtils";

import SearchConversation from "./SearchConversation";

export default function SearchWorkspace({
  activeQuery,
  resolvedQuery,
  query,
  setQuery,
  onSearch,
  loading,
}) {
  const hasQuery = Boolean(activeQuery?.trim());
  const activeCategory = resolvedQuery?.category || "generic";
  const {
    resetRightPanel,
    setActiveCategory,
    setDefaultRightPanelVisible,
  } = useSearchUI();
  const categoryModule = useCategoryModule(activeCategory);
  const categoryContent = useMemo(
    () =>
      hasQuery
        ? categoryModule.getSearchExperienceContent(activeQuery, resolvedQuery)
        : null,
    [activeQuery, categoryModule, hasQuery, resolvedQuery]
  );
  const heroSuggestions = useMemo(
    () => categoryModule.getHeroSuggestions(),
    [categoryModule]
  );
  const searchWorkspaceConfig = categoryModule.config?.workspace || {};
  const shouldUseInsuranceWorkspaceDefaults =
    activeCategory !== "generic" && activeCategory !== "clarification";
  const shouldUseDefaultRightSidebar =
    hasQuery &&
    activeCategory !== "generic" &&
    activeCategory !== "clarification";
  const threadContainerClass =
    searchWorkspaceConfig.threadContainerClass ||
    "category-page-top-spacing pb-[110px] lg:pb-[132px]";
  const centerContentInset =
    searchWorkspaceConfig.centerContentInset ??
    (shouldUseInsuranceWorkspaceDefaults ? "42px" : "");
  const pageTitle = useMemo(
    () =>
      resolveCategoryPageTitle({
        query: activeQuery,
        contentTitle: categoryContent?.promptTitle,
        categoryLabel: categoryModule.label,
      }),
    [activeQuery, categoryContent?.promptTitle, categoryModule.label]
  );
  const hasSeenLoadingForQueryRef = useRef(false);

  useLayoutEffect(() => {
    setActiveCategory(activeCategory);
    hasSeenLoadingForQueryRef.current = false;
    setDefaultRightPanelVisible(false);
    resetRightPanel();
  }, [
    activeCategory,
    activeQuery,
    resetRightPanel,
    setActiveCategory,
    setDefaultRightPanelVisible,
  ]);

  useEffect(() => {
    if (!shouldUseDefaultRightSidebar) {
      hasSeenLoadingForQueryRef.current = false;
      setDefaultRightPanelVisible(false);
      return;
    }

    if (loading) {
      hasSeenLoadingForQueryRef.current = true;
      setDefaultRightPanelVisible(false);
      return;
    }

    if (hasSeenLoadingForQueryRef.current) {
      setDefaultRightPanelVisible(true);
    }
  }, [loading, setDefaultRightPanelVisible, shouldUseDefaultRightSidebar]);

  return (
    <ConversationalSearchLayout
      hasQuery={hasQuery}
      query={query}
      setQuery={setQuery}
      onSearch={onSearch}
      floatingSearchContentInset={centerContentInset}
      header={
        hasQuery ? (
          <ResultsPageHeader
            title={pageTitle}
            contentInset={centerContentInset}
          />
        ) : null
      }
      hero={
        <SearchAxisContainer className="pt-8">
          <div className="flex w-full min-w-0 flex-col gap-6">
            <div className="flex min-w-0 flex-wrap items-center justify-center gap-2">
              {heroSuggestions.map((item) => (
                <button
                  key={item}
                  onClick={() => onSearch(item)}
                  className="rounded-full border border-[#E6EAF2] bg-white px-4 py-2 text-sm text-[#4B5568] transition hover:border-[#CFE0FF] hover:text-[#3267EB]"
                >
                  {item}
                </button>
              ))}
            </div>
          </div>
        </SearchAxisContainer>
      }
      thread={
        <SearchAxisContainer className={`${threadContainerClass} min-h-0`}>
          <SearchConversation
            query={activeQuery}
            resolvedQuery={resolvedQuery}
            content={categoryContent}
            loading={loading}
          />
        </SearchAxisContainer>
      }
    />
  );
}
