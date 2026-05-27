"use client";

import { useMemo } from "react";
import { useSearchParams } from "next/navigation";

import RightSidebar from "@/app/core/search/RightSidebar";
import { useSearchUI } from "@/app/core/state/SearchUIContext";
import { useCategoryModule } from "@/app/shared/hooks/useCategoryModule";
import { resolveQuery } from "@/lib/query/resolver";

import ProductDetailSidebarSkeleton from "./ProductDetailSidebarSkeleton";
import RightSourcesPanel from "./RightSourcesPanel";
import { buildRightPanelContent } from "./categoryLayoutUtils";

function normalizeMovieProduct(product = null) {
  if (!product) {
    return null;
  }

  return {
    ...product,
    brand: product.source || "Movie",
    subtitle: [product.year, product.runtime].filter(Boolean).join(" • "),
    price: product.platform || product.source || "Recommended",
    reviews: product.platformLabel || product.reviews || "Available now",
  };
}

function normalizeMovieProducts(products = []) {
  return products.map((product) => normalizeMovieProduct(product));
}

export default function RightPanel() {
  const searchParams = useSearchParams();
  const {
    selectedProduct,
    isRightPanelOpen,
    isRightPanelExpanded,
    isRightPanelLoading,
    closeRightPanel,
    openExplorer,
    openRightPanel,
    toggleRightPanelExpanded,
  } = useSearchUI();
  const query = searchParams.get("q") || searchParams.get("query") || "";
  const resolvedQuery = useMemo(() => {
    if (!query.trim()) {
      return null;
    }

    return resolveQuery(query);
  }, [query]);
  const category = resolvedQuery?.category || "generic";
  const categoryModule = useCategoryModule(category);
  const content = useMemo(
    () => categoryModule.getSearchExperienceContent(query, resolvedQuery),
    [categoryModule, query, resolvedQuery]
  );
  const panelContent = useMemo(
    () => buildRightPanelContent(content),
    [content]
  );
  const hasPinnedSourcesPanel =
    category !== "generic" &&
    category !== "clarification" &&
    category !== "insurance" &&
    category !== "debt-relief";
  const DetailSidebarComponent =
    category === "movie"
      ? RightSidebar
      : categoryModule.RightSidebar || RightSidebar;
  const detailProduct =
    category === "movie"
      ? normalizeMovieProduct(selectedProduct)
      : selectedProduct;
  const detailTopRatedProducts =
    category === "movie"
      ? normalizeMovieProducts(content.topRatedProducts || [])
      : content.topRatedProducts;

  const handleClose = () => {
    if (hasPinnedSourcesPanel) {
      openRightPanel(null);
      return;
    }

    closeRightPanel();
  };

  if (!selectedProduct && hasPinnedSourcesPanel) {
    return (
      <RightSourcesPanel
        key={`${category}-${query}`}
        title={panelContent.title}
        countLabel={panelContent.countLabel}
        items={panelContent.items}
        questions={panelContent.questions}
      />
    );
  }

  if (selectedProduct && isRightPanelLoading) {
    return <ProductDetailSidebarSkeleton />;
  }

  return (
    <DetailSidebarComponent
      isOpen={isRightPanelOpen}
      isExpanded={isRightPanelExpanded}
      onClose={handleClose}
      onOpenExplorer={openExplorer}
      onToggleExpand={toggleRightPanelExpanded}
      selectedProduct={detailProduct}
      topRatedProducts={detailTopRatedProducts}
      topWebsites={content.topWebsites}
      recentQueries={content.recentQueries}
      relatedSearches={content.relatedSearches}
      collections={content.collections}
      websitePanelTitle={content.websitePanelTitle}
      query={query}
      content={content}
      showExpandButton={false}
    />
  );
}
