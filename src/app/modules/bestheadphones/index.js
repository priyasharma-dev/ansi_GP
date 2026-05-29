import ExpandedProductExplorer from "@/app/core/search/ExpandedProductExplorer";

import bestHeadphonesConfig from "./config/bestHeadphonesConfig";
import bestHeadphonesData from "./data/bestHeadphonesData";
import BestHeadphonesLayout from "./layouts/BestHeadphonesLayout";
import BestHeadphonesResponseBlock from "./components/BestHeadphonesResponseBlock";
import BestHeadphonesResultsView from "./components/BestHeadphonesResultsView";
import BestHeadphonesRightSidebar from "./components/BestHeadphonesRightSidebar";

const bestHeadphonesModule = {
  id: "bestheadphones",
  label: "Best Headphones",
  ProductCard: null,
  Explorer: ExpandedProductExplorer,
  DefaultSidebar: BestHeadphonesRightSidebar,
  ProductSidebar: BestHeadphonesRightSidebar,
  ResponseComponent: BestHeadphonesResponseBlock,
  ContentComponent: BestHeadphonesResultsView,
  Filters: null,
  Layout: BestHeadphonesLayout,
  config: bestHeadphonesConfig,
  data: bestHeadphonesData,
  getHeroSuggestions: bestHeadphonesData.getHeroSuggestions,
  getSearchExperienceContent: bestHeadphonesData.getSearchExperienceContent,
};

export default bestHeadphonesModule;
