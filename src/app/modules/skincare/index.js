import DynamicResultCard from "@/app/core/engine/DynamicResultCard";
import ExpandedProductExplorer from "@/app/core/search/ExpandedProductExplorer";

import skincareConfig from "./config/skincareConfig";
import skincareData from "./data/skincareData";
import useSkincareSearch from "./hooks/useSkincareSearch";
import SkincareLayout from "./layouts/SkincareLayout";
import SkincareDefaultSidebar from "./components/SkincareDefaultSidebar";
import SkincareProductSidebar from "./components/SkincareProductSidebar";
import SkincareExpandedExplorer from "./components/SkincareExpandedExplorer";

const skincareModule = {
  id: "skincare",
  label: "Skincare",
  ProductCard: DynamicResultCard,
  Explorer: SkincareExpandedExplorer,
  DefaultSidebar: SkincareDefaultSidebar,
  ProductSidebar: SkincareProductSidebar,
  Filters: null,
  Layout: SkincareLayout,
  RecommendationSection: null,
  Insights: null,
  PostSections: null,

   ResponseComponent: skincareData.ResponseComponent,

  ContentComponent: skincareData.ContentComponent,

  config: skincareConfig,
  data: skincareData,
  useCategorySearch: useSkincareSearch,
  getHeroSuggestions: skincareData.getHeroSuggestions,
  getSearchExperienceContent: skincareData.getSearchExperienceContent,
};

export default skincareModule;
