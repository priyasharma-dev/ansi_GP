"use client";

import { useSearchUI } from "@/app/core/state/SearchUIContext";
import ProductDetailSidebarSkeleton from "@/app/shared/ui/ProductDetailSidebarSkeleton";

import DebtReliefDetailsPanel from "./DebtReliefDetailsPanel";

export default function DebtReliefResultsSidebar({
  content,
  query = "",
}) {
  const { isRightPanelLoading, selectedProduct } = useSearchUI();

  return (
    <aside className="hidden self-start min-[1320px]:block min-[1320px]:w-[311px] min-[1320px]:shrink-0 ">
      
    
      
      <div
        className={`min-[1320px]:fixed min-[1320px]:top-[105px] min-[1320px]:z-30 min-[1320px]:w-[311px] ${
          selectedProduct || isRightPanelLoading ? "min-[1320px]:h-[calc(100vh-129px)]" : ""
        }`}
        style={{
          right: "var(--search-feed-side-padding, 24px)",
        }}
      >
        <div className={`relative z-10 w-full min-w-0 bg-white ${selectedProduct || isRightPanelLoading ? "h-full" : ""}`}>
          {selectedProduct && isRightPanelLoading ? (
            <div className="h-full overflow-y-auto overflow-x-hidden overscroll-y-contain pr-1">
              <ProductDetailSidebarSkeleton />
            </div>
          ) : (
            <div className="h-full overflow-y-auto overflow-x-hidden overscroll-y-contain pr-1">
              <DebtReliefDetailsPanel
                selectedProduct={selectedProduct}
                content={content}
                query={query}
              />
            </div>
          )}
        </div>
      </div>
    </aside>
  );
}
