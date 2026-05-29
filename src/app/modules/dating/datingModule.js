import ExpandedProductExplorer from "@/app/core/search/ExpandedProductExplorer";
import InsuranceLayout from "@/app/modules/insurance/layouts/InsuranceLayout";

import DatingResponseBlock from "./components/DatingResponseBlock";
import {
  DatingDefaultSidebar,
  DatingProductSidebar,
} from "./components/DatingResultsSidebar";
import DatingSupplementalContent from "./components/DatingSupplementalContent";
import DatingVariationRouter from "./components/DatingVariationRouter";
import datingConfig from "./config/datingConfig";
import datingData from "./data/datingData";
import useDatingSearch from "./hooks/useDatingSearch";

const datingModule = {
  id: "dating",
  label: "Dating",
  ProductCard: null,
  Explorer: ExpandedProductExplorer,
  DefaultSidebar: DatingDefaultSidebar,
  ProductSidebar: DatingProductSidebar,
  ResponseComponent: DatingResponseBlock,
  ContentComponent: DatingVariationRouter,
  Filters: null,
  Layout: InsuranceLayout,
  RecommendationSection: null,
  Insights: null,
  PostSections: DatingSupplementalContent,
  config: datingConfig,
  data: datingData,
  useCategorySearch: useDatingSearch,
  getHeroSuggestions: datingData.getHeroSuggestions,
  getSearchExperienceContent: datingData.getSearchExperienceContent,
};

export default datingModule;
