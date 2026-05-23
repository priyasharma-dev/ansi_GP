import { mapRecommendations } from "./mapRecommendations";

export function mapCatalogSections(catalogs = []) {
  return catalogs.map((catalog, index) => ({
    id: catalog.catalog_type || `section-${index}`,

    title:
      catalog.catalog_title || "Recommendations",

    type:
      catalog.catalog_type || "default",

    layout:
      catalog.layout || "comparison",

    theme:
      catalog.theme || "minimal",

    totalProducts:
      catalog.total_products || 0,

    score:
      catalog.score || 0,

    products:
  Array.isArray(catalog.products)
    ? mapRecommendations(catalog.products)
    : [],
  }));
}