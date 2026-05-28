"use client";

import { useMemo } from "react";
import { useRouter } from "next/navigation";

import { useSearchUI } from "@/app/core/state/SearchUIContext";
import ProductDetailSidebarSkeleton from "@/app/shared/ui/ProductDetailSidebarSkeleton";

import AutoInsuranceWebsitesPanel from "./AutoInsuranceWebsitesPanel";
import {
  InsuranceDefaultDetailPanel,
  InsuranceSponsoredDetailPanel,
} from "./InsuranceDetailsPanel";
import { getInsuranceDetailUrl } from "../routing/variation.js";

function getDisplayWebsites(websites = []) {
  if (!Array.isArray(websites) || websites.length === 0) {
    return [];
  }

  const trimmedWebsites = websites.length > 5 ? websites.slice(2, 7) : websites.slice(0, 5);

  return trimmedWebsites.map((website, index) => ({
    ...website,
    rank: index + 1,
  }));
}

export default function InsuranceResultsSidebar({
  content,
  query = "",
}) {
  const router = useRouter();
  const {
    closeRightPanel,
    isRightPanelLoading,
    selectedProduct,
  } = useSearchUI();
  const isSponsoredPicks = String(content?.resultMode || "").startsWith("sponsored-picks");
  const isDetailRail = Boolean(selectedProduct) || isRightPanelLoading;
  const displayWebsites = useMemo(
    () => getDisplayWebsites(content?.topWebsites || []),
    [content?.topWebsites]
  );

  return (
    <aside className="hidden self-start min-[1320px]:block min-[1320px]:w-[311px] min-[1320px]:shrink-0">
      <div
        className={`min-[1320px]:fixed min-[1320px]:top-[105px] min-[1320px]:z-30 min-[1320px]:w-[311px] ${
          isDetailRail ? "min-[1320px]:h-[calc(100vh-129px)]" : ""
        }`}
        style={{
          right: "var(--search-feed-side-padding, 24px)",
        }}
      >
        <div className={`relative z-10 w-full min-w-0 bg-white ${isDetailRail ? "h-full" : ""}`}>
          {selectedProduct && isRightPanelLoading ? (
            <div className="h-full overflow-y-auto overflow-x-hidden overscroll-y-contain pr-1">
              <ProductDetailSidebarSkeleton />
            </div>
          ) : selectedProduct ? (
            isSponsoredPicks ? (
              <div className="h-full overflow-y-auto overflow-x-hidden overscroll-y-contain pr-1">
                <InsuranceSponsoredDetailPanel
                  selectedProduct={selectedProduct}
                  onCollapse={closeRightPanel}
                  onViewFullDetails={() =>
                    router.push(getInsuranceDetailUrl(query, selectedProduct.id))
                  }
                />
              </div>
            ) : (
              <div className="h-full overflow-y-auto overflow-x-hidden overscroll-y-contain pr-1">
                <InsuranceDefaultDetailPanel
                  selectedProduct={selectedProduct}
                  onClose={closeRightPanel}
                  onViewFullDetails={() =>
                    router.push(getInsuranceDetailUrl(query, selectedProduct.id))
                  }
                />
              </div>
            )
          ) : (
            <AutoInsuranceWebsitesPanel
              title={content?.websitePanelTitle}
              websites={displayWebsites}
            />
          )}
        </div>
      </div>
    </aside>
  );
}
