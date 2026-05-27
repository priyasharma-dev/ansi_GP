const insuranceConfig = {
  team: "insurance",
  ownership:
    "Insurance contributors should keep provider ranking, card presentation, and details-panel logic inside this module.",
  workspace: {
    mainSurfaceClassName: "bg-white min-[1320px]:overflow-y-hidden",
    centerContentInset: "42px",
    threadContainerClass: "category-page-top-spacing pb-[110px] lg:pb-[132px]",
    searchFeedMaxWidth: "1196px",
    searchFeedSidePadding: "clamp(22px, 2vw, 30px)",
    threadMaxWidth: "100%",
    floatingSearchRightOffset: "var(--insurance-inline-rail-offset, 0px)",
  },
  conversation: {
    wrapperClass: "gap-6",
    rowClass: "min-[1320px]:h-[calc(100vh-129px)]",
    contentColumnClass: "min-[1320px]:h-[calc(100vh-129px)] min-[1320px]:overflow-y-auto min-[1320px]:overscroll-y-contain min-[1320px]:pr-2",
    assistantStackClass: "gap-4",
    assistantRowClass: "gap-3.5",
    assistantIconClass: "mt-0.5 flex h-9 w-9",
  },
  stream: {
    contentInset: "42px",
    rootGapClass: "gap-6",
    headerGapClass: "gap-3",
    introMarginTopClass: "mt-2",
    sectionsGapClass: "space-y-8",
    showAssistantLabel: false,
    sectionDividerClass:
      "my-8 h-px w-full max-w-[1020px] bg-[linear-gradient(90deg,rgba(203,213,225,0),rgba(203,213,225,0.95),rgba(203,213,225,0))]",
  },
  row: {},
  rightPanel: {
    useDesktopShellPanel: false,
    minDesktopWidth: 280,
    desktopWidth: 311,
    maxDesktopWidth: 520,
    mobilePanelClass:
      "fixed inset-x-0 bottom-0 top-auto z-50 max-h-[84vh] overflow-hidden rounded-t-[32px] border-t border-[#DCE5F2] bg-white shadow-[0_-24px_60px_rgba(15,23,42,0.16)] backdrop-blur-xl lg:hidden",
    desktopPanelClass:
      "hidden sticky top-3 h-[calc(100vh-24px)] self-start shrink-0 overflow-hidden rounded-l-[32px] border border-[#E6ECF5] bg-white shadow-[0_18px_44px_rgba(15,23,42,0.08)] transition-all duration-300 ease-in-out lg:flex",
  },
};

export default insuranceConfig;
