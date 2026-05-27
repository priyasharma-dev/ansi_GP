const movieConfig = {
  team: "movie",
  ownership:
    "Movie contributors should keep recommendation cards, editorial summaries, and source/sidebar patterns inside the movie module.",
  workspace: {
    mainSurfaceClassName: "bg-white min-[1320px]:overflow-y-hidden",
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
    rootGapClass: "gap-6",
    headerGapClass: "gap-3",
    introMarginTopClass: "mt-2",
    sectionsGapClass: "space-y-8",
  },
  rightPanel: {
    minDesktopWidth: 280,
    desktopWidth: 311,
    maxDesktopWidth: 520,
    desktopPanelClass:
      "hidden h-screen shrink-0 overflow-hidden bg-transparent lg:flex",
  },
};

export default movieConfig;
