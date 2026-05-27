export const DEBT_RELIEF_COMPARISON_URL =
  "https://www.debt.org/settlement/companies/";

export function getDebtReliefDetailUrl(query, providerId) {
  return `/debt-relief/providers/${encodeURIComponent(providerId)}?q=${encodeURIComponent(query)}`;
}
