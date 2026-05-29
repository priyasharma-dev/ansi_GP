import ExpandedProductExplorer from "@/app/core/search/ExpandedProductExplorer";

import BabyShampooProductCard from "./components/BabyShampooProductCard";
import BabyShampooDefaultSidebar from "./components/BabyShampooDefaultSidebar";
import BabyShampooProductSidebar from "./components/BabyShampooProductSidebar";
import BabyShampooResponse from "./components/BabyShampooResponse";
import BabyShampooSearchExperience from "./components/BabyShampooSearchExperience";
import babyShampooConfig from "./config/babyShampooConfig";
import babyShampooData from "./data/babyShampooData";
import useBabyShampooSearch from "./hooks/useBabyShampooSearch";
import BabyShampooLayout from "./layouts/BabyShampooLayout";

const babyShampooModule = {
  id: "baby-shampoo",
  label: "Baby Shampoo",
  ProductCard: BabyShampooProductCard,
  Explorer: ExpandedProductExplorer,
  DefaultSidebar: BabyShampooDefaultSidebar,
  ProductSidebar: BabyShampooProductSidebar,
  ResponseComponent: BabyShampooResponse,
  ContentComponent: BabyShampooSearchExperience,
  Filters: null,
  Layout: BabyShampooLayout,
  RecommendationSection: null,
  Insights: null,
  PostSections: null,
  config: babyShampooConfig,
  data: babyShampooData,
  useCategorySearch: useBabyShampooSearch,
  getHeroSuggestions: babyShampooData.getHeroSuggestions,
  getSearchExperienceContent: babyShampooData.getSearchExperienceContent,
};

export default babyShampooModule;
