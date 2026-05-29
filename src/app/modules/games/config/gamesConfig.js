import { shadows, typography } from "@/app/shared/styles/tokens";

const gamesConfig = {
  team: "games",
  ownership:
    "Games contributors should keep recommendation cards, editorial summaries, and source/sidebar patterns inside the games module.",
  container: {
    closedMaxClass: "max-w-[1020px]",
    openMaxClass: "max-w-[1020px]",
    paddingClass: "px-4 sm:px-6 lg:px-8",
  },
  workspace: {
    mainSurfaceClassName: "bg-white",
    centerContentInset: "42px",
    threadContainerClass: "category-page-top-spacing pb-[110px] lg:pb-[132px]",
    searchFeedMaxWidth: "1196px",
    searchFeedSidePadding: "clamp(22px, 2vw, 30px)",
    threadMaxWidth: "100%",
  },
  conversation: {
    wrapperClass: "gap-6",
    assistantStackClass: "gap-4",
    assistantRowClass: "gap-3.5",
    assistantIconClass: "mt-0.5 flex h-9 w-9",
  },
  stream: {
    contentInset: "42px",
    rootGapClass: "gap-5",
    headerGapClass: "gap-3",
    headerPaddingTopClass: "pt-0.5",
    introMarginTopClass: "mt-2",
    sectionsGapClass: "space-y-8",
    sectionDividerClass:
      "my-8 h-px w-full max-w-[1020px] bg-[linear-gradient(90deg,rgba(203,213,225,0),rgba(203,213,225,0.95),rgba(203,213,225,0))]",
  },
  row: {
    trackClass: "gap-4 lg:gap-5",
  },
  explorer: {
    titleClass: typography.explorerTitle,
    shadowClass: shadows.explorer,
  },
  rightPanel: {
    minDesktopWidth: 280,
    desktopWidth: 311,
    maxDesktopWidth: 520,
    expandedDesktopWidth: 520,
    mobilePanelClass:
      "fixed inset-x-0 bottom-0 top-12 z-50 overflow-hidden rounded-t-[30px] border-t border-[#E6ECF5] bg-white shadow-[0_-24px_60px_rgba(15,23,42,0.16)] backdrop-blur-xl lg:hidden",
    desktopPanelClass:
      "hidden h-screen shrink-0 overflow-hidden border-l border-[#E6ECF5] bg-white shadow-[0_20px_80px_rgba(15,23,42,0.12)] lg:flex",
  },
};

export default gamesConfig;
