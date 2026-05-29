import ExpandedProductExplorer from "@/app/core/search/ExpandedProductExplorer";

import {
  DebtReliefDefaultSidebar,
  DebtReliefProductSidebar,
} from "./components/DebtReliefDetailsPanel";
import DebtReliefProviderCard from "./components/DebtReliefProviderCard";
import DebtReliefResponseBlock from "./components/DebtReliefResponseBlock";
import DebtReliefSupplementalContent from "./components/DebtReliefSupplementalContent";
import DebtReliefVariationRouter from "./components/DebtReliefVariationRouter";
import debtReliefConfig from "./config/debtReliefConfig";
import debtReliefData from "./data/debtReliefData";
import useDebtReliefSearch from "./hooks/useDebtReliefSearch";
import DebtReliefLayout from "./layouts/DebtReliefLayout";

const debtReliefModule = {
  id: "debt-relief",
  label: "Debt Relief",
  ProductCard: DebtReliefProviderCard,
  Explorer: ExpandedProductExplorer,
  DefaultSidebar: DebtReliefDefaultSidebar,
  ProductSidebar: DebtReliefProductSidebar,
  ResponseComponent: DebtReliefResponseBlock,
  ContentComponent: DebtReliefVariationRouter,
  Filters: null,
  Layout: DebtReliefLayout,
  RecommendationSection: null,
  Insights: null,
  PostSections: DebtReliefSupplementalContent,
  config: debtReliefConfig,
  data: debtReliefData,
  useCategorySearch: useDebtReliefSearch,
  getHeroSuggestions: debtReliefData.getHeroSuggestions,
  getSearchExperienceContent: debtReliefData.getSearchExperienceContent,
};

export default debtReliefModule;
