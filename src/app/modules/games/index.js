import ExpandedProductExplorer from "@/app/core/search/ExpandedProductExplorer";

import gamesConfig from "./config/gamesConfig";
import gamesData from "./data/gamesData";
import GamesLayout from "./layouts/GamesLayout";
import GamesResponse from "./components/GamesResponse";
import GamesResultsView from "./components/GamesResultsView";
import GamesRightSidebar from "./components/GamesRightSidebar";

const gamesModule = {
  id: "games",
  label: "Games",
  ProductCard: null,
  Explorer: ExpandedProductExplorer,
  DefaultSidebar: GamesRightSidebar,
  ProductSidebar: GamesRightSidebar,
  ResponseComponent: GamesResponse,
  ContentComponent: GamesResultsView,
  Filters: null,
  Layout: GamesLayout,
  config: gamesConfig,
  data: gamesData,
  getHeroSuggestions: gamesData.getHeroSuggestions,
  getSearchExperienceContent: gamesData.getSearchExperienceContent,
};

export default gamesModule;
