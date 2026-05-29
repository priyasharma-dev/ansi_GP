"use client";

import { useMemo } from "react";
import { useSearchParams } from "next/navigation";

import RightSidebar from "@/app/core/search/RightSidebar";
import { useSearchUI } from "@/app/core/state/SearchUIContext";
import { useCategoryModule } from "@/app/shared/hooks/useCategoryModule";
import { resolveQuery } from "@/lib/query/resolver";

import ProductDetailSidebarSkeleton from "./ProductDetailSidebarSkeleton";
import RightSourcesPanel from "./RightSourcesPanel";
import UniversalSidebarShell from "./UniversalSidebarShell";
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

export default function RightPanel({
  placement = "panel",
  query: queryProp,
  resolvedQuery: resolvedQueryProp,
  content: contentProp,
}) {
  const searchParams = useSearchParams();
  const {
    selectedProduct,
    isRightPanelOpen,
    isRightPanelExpanded,
    isRightPanelLoading,
    closeRightPanel,
    openExplorer,
    toggleRightPanelExpanded,
  } = useSearchUI();
  const query =
    queryProp ?? searchParams.get("q") ?? searchParams.get("query") ?? "";
  const resolvedQuery = useMemo(() => {
    if (resolvedQueryProp) {
      return resolvedQueryProp;
    }

    if (!query.trim()) {
      return null;
    }

    return resolveQuery(query);
  }, [query, resolvedQueryProp]);
  const category = resolvedQuery?.category || "generic";
  const categoryModule = useCategoryModule(category);
  const content = useMemo(
    () =>
      contentProp || categoryModule.getSearchExperienceContent(query, resolvedQuery),
    [categoryModule, contentProp, query, resolvedQuery],
  );
  const panelContent = useMemo(
    () => buildRightPanelContent(content),
    [content],
  );
  const panelConfig = categoryModule.config?.rightPanel || {};
  const DefaultSidebar = categoryModule.DefaultSidebar || null;
  const ProductSidebar = categoryModule.ProductSidebar || null;
  const detailProduct =
    category === "movie"
      ? normalizeMovieProduct(selectedProduct)
      : selectedProduct;
  const detailTopRatedProducts =
    category === "movie"
      ? normalizeMovieProducts(content.topRatedProducts || [])
      : content.topRatedProducts;
  const sharedSidebarProps = {
    isOpen: isRightPanelOpen,
    isExpanded: isRightPanelExpanded,
    onClose: closeRightPanel,
    onOpenExplorer: openExplorer,
    onToggleExpand: toggleRightPanelExpanded,
    product: detailProduct,
    selectedProduct: detailProduct,
    topRatedProducts: detailTopRatedProducts,
    topSources: content.topSources,
    topWebsites: content.topWebsites,
    recentQueries: content.recentQueries,
    relatedSearches: content.relatedSearches,
    collections: content.collections,
    websitePanelTitle: content.websitePanelTitle,
    query,
    content,
    title: panelContent.title,
    countLabel: panelContent.countLabel,
    items: panelContent.items,
    questions: panelContent.questions,
    showExpandButton: false,
  };
  const fallbackDefaultSidebar = (
    <RightSourcesPanel
      key={`${category}-${query}`}
      title={panelContent.title}
      countLabel={panelContent.countLabel}
      items={panelContent.items}
      questions={panelContent.questions}
    />
  );
  const sidebarNode =
    detailProduct && isRightPanelLoading ? (
      <ProductDetailSidebarSkeleton />
    ) : detailProduct ? (
      ProductSidebar ? (
        <ProductSidebar {...sharedSidebarProps} />
      ) : (
        <RightSidebar {...sharedSidebarProps} />
      )
    ) : DefaultSidebar ? (
      <DefaultSidebar {...sharedSidebarProps} />
    ) : (
      fallbackDefaultSidebar
    );

  return (
    <UniversalSidebarShell
      placement={placement}
      desktopWidth={panelConfig.desktopWidth || 311}
      fillHeight={Boolean(detailProduct || isRightPanelLoading)}
      surfaceClassName="bg-transparent"
    >
      {sidebarNode}
    </UniversalSidebarShell>
  );
}
