"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { usePathname } from "next/navigation";

import { useSearchUI } from "@/app/core/state/SearchUIContext";
import { mobileRightPanelVariants, panelBackdropVariants } from "@/app/shared/motion/slidePanel";
import { useCategoryModule } from "@/app/shared/hooks/useCategoryModule";

export default function AppShell({
  sidebar,
  children,
  rightPanel,
}) {
  const [isDesktop, setIsDesktop] = useState(false);
  const mainScrollRef = useRef(null);
  const desktopPanelRef = useRef(null);
  const {
    activeCategory,
    isDefaultRightPanelVisible,
    isRightPanelOpen,
    closeRightPanel,
  } = useSearchUI();
  const pathname = usePathname();
  const shellCategory = pathname.startsWith("/insurance")
    ? "insurance"
    : activeCategory;
  const categoryModule = useCategoryModule(shellCategory);
  const workspaceConfig = categoryModule.config?.workspace || {};
  const panelConfig = categoryModule.config?.rightPanel || {};
  const shouldUseInsuranceWorkspaceDefaults =
    shellCategory !== "generic" && shellCategory !== "clarification";
  const useDesktopShellPanel = panelConfig.useDesktopShellPanel !== false;
  const desktopPanelWidth = 311;
  const desktopPanelGap = 24;

  useEffect(() => {
    const mediaQuery = window.matchMedia("(min-width: 1024px)");
    const syncDesktop = () => setIsDesktop(mediaQuery.matches);

    syncDesktop();
    mediaQuery.addEventListener("change", syncDesktop);

    return () => mediaQuery.removeEventListener("change", syncDesktop);
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    let scrollTimeoutId = null;

    const markScrollActivity = () => {
      root.setAttribute("data-scroll-active", "true");

      if (scrollTimeoutId) {
        window.clearTimeout(scrollTimeoutId);
      }

      scrollTimeoutId = window.setTimeout(() => {
        root.removeAttribute("data-scroll-active");
        scrollTimeoutId = null;
      }, 180);
    };

    document.addEventListener("scroll", markScrollActivity, {
      passive: true,
      capture: true,
    });

    return () => {
      document.removeEventListener("scroll", markScrollActivity, true);

      if (scrollTimeoutId) {
        window.clearTimeout(scrollTimeoutId);
      }

      root.removeAttribute("data-scroll-active");
    };
  }, []);

  const shouldShowDesktopPanel =
    isDesktop &&
    Boolean(rightPanel) &&
    useDesktopShellPanel &&
    shellCategory !== "generic" &&
    shellCategory !== "clarification" &&
    (isDefaultRightPanelVisible || isRightPanelOpen);
  const shouldShowMobilePanel = !isDesktop && isRightPanelOpen;
  const mobilePanelClass =
    panelConfig.mobilePanelClass ||
    "fixed inset-x-3 bottom-3 top-16 z-50 overflow-hidden rounded-[28px] border border-[#E6ECF5] bg-white/95 shadow-[0_20px_80px_rgba(15,23,42,0.12)] backdrop-blur-xl lg:hidden";
  const hasSharedShellSidebar =
    pathname === "/" || pathname.startsWith("/chat");
  const leftOffset =
    isDesktop && hasSharedShellSidebar ? "120px" : "0px";
  const rightOffset = shouldShowDesktopPanel
    ? `calc(${desktopPanelWidth}px + ${desktopPanelGap}px)`
    : "0px";
  const floatingSearchRightOffset = isDesktop
    ? workspaceConfig.floatingSearchRightOffset || rightOffset
    : "0px";
  const mainSurfaceClassName =
    workspaceConfig.mainSurfaceClassName ||
    (shouldUseInsuranceWorkspaceDefaults
      ? "bg-white"
      : "");
  const searchFeedSidePadding =
    workspaceConfig.searchFeedSidePadding ||
    (shouldUseInsuranceWorkspaceDefaults
      ? "clamp(22px, 2vw, 30px)"
      : undefined);
  const searchFeedMaxWidth =
    shellCategory === "generic"
      ? "950px"
      : workspaceConfig.searchFeedMaxWidth || "1196px";
  const searchThreadMaxWidth =
    workspaceConfig.threadMaxWidth ||
    (shouldUseInsuranceWorkspaceDefaults ? "100%" : searchFeedMaxWidth);

  const canAncestorConsumeWheel = useCallback((startNode, boundaryNode, deltaY) => {
    let currentNode = startNode;

    while (currentNode && currentNode !== boundaryNode) {
      const { overflowY } = window.getComputedStyle(currentNode);
      const isScrollableY =
        (overflowY === "auto" || overflowY === "scroll") &&
        currentNode.scrollHeight > currentNode.clientHeight + 1;

      if (isScrollableY) {
        const canScrollDown =
          currentNode.scrollTop + currentNode.clientHeight <
          currentNode.scrollHeight - 1;
        const canScrollUp = currentNode.scrollTop > 0;

        if ((deltaY > 0 && canScrollDown) || (deltaY < 0 && canScrollUp)) {
          return true;
        }
      }

      currentNode = currentNode.parentElement;
    }

    return false;
  }, []);

  const handleDesktopPanelWheel = useCallback((event) => {
    if (!isDesktop || !desktopPanelRef.current || !mainScrollRef.current) {
      return;
    }

    const { deltaY } = event;

    if (!deltaY) {
      return;
    }

    const currentNode = event.target instanceof HTMLElement
      ? event.target
      : null;

    if (
      currentNode &&
      canAncestorConsumeWheel(currentNode, desktopPanelRef.current, deltaY)
    ) {
      return;
    }

    event.preventDefault();
    mainScrollRef.current.scrollBy({
      top: deltaY,
      behavior: "auto",
    });
  }, [canAncestorConsumeWheel, isDesktop]);

  return (
    <div
      data-right-panel-open={
        shouldShowDesktopPanel || shouldShowMobilePanel ? "true" : "false"
      }
      className="flex h-screen min-h-0 w-full overflow-hidden bg-[#FAFAFC]"
      style={{
        "--shell-left-offset": leftOffset,
        "--shell-right-offset": rightOffset,
        "--floating-search-right-offset": floatingSearchRightOffset,
        "--search-feed-max-width": searchFeedMaxWidth,
        "--search-thread-max-width": searchThreadMaxWidth,
        "--search-feed-side-padding": searchFeedSidePadding,
      }}
    >
      {hasSharedShellSidebar ? (
        <aside className="hidden h-screen w-[120px] shrink-0 overflow-hidden border-r border-[rgba(15,23,42,0.06)] bg-[#F7F8FA] lg:block">
          {sidebar}
        </aside>
      ) : null}

      <main
        ref={mainScrollRef}
        className={`scrollbar-none relative z-0 h-full min-h-0 flex-1 min-w-0 overflow-x-visible overflow-y-auto overscroll-y-contain ${mainSurfaceClassName}`}
      >
        <div className="flex min-h-full w-full min-w-0 flex-col overflow-x-visible transition-all duration-300 ease-out">
          {children}
        </div>
      </main>

      <AnimatePresence initial={false}>
        {shouldShowMobilePanel ? (
          <>
            <motion.div
              key="right-panel-mobile-backdrop"
              variants={panelBackdropVariants}
              initial="initial"
              animate="animate"
              exit="exit"
              transition={{ duration: 0.24, ease: "easeOut" }}
              className="fixed inset-0 z-40 bg-slate-950/16 backdrop-blur-md lg:hidden"
              onClick={closeRightPanel}
            />

            <motion.aside
              key="right-panel-mobile"
              variants={mobileRightPanelVariants}
              initial="initial"
              animate="animate"
              exit="exit"
              transition={{ duration: 0.32, ease: "easeOut" }}
              className={mobilePanelClass}
            >
              <div className="h-full min-w-0 overflow-hidden bg-white">
                {rightPanel}
              </div>
            </motion.aside>
          </>
        ) : null}
      </AnimatePresence>

      {shouldShowDesktopPanel ? (
        <aside
          ref={desktopPanelRef}
          onWheel={handleDesktopPanelWheel}
          className="sticky top-[105px] z-20 mt-[105px] ml-6 hidden h-[calc(100vh-129px)] w-[311px] self-start shrink-0 overflow-hidden rounded-[32px] border border-[rgba(15,23,42,0.10)] bg-white shadow-[0_4px_20px_rgba(15,23,42,0.03)] isolate lg:block"
        >
          <div className="relative z-10 h-full w-full min-w-0 overflow-hidden bg-transparent">
            {rightPanel}
          </div>
        </aside>
      ) : null}
    </div>
  );
}
