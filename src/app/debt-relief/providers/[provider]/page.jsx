"use client";

import { Suspense, useLayoutEffect, useMemo } from "react";
import { useParams, useRouter, useSearchParams } from "next/navigation";

import { useSearchUI } from "@/app/core/state/SearchUIContext";
import DebtReliefDetailPage from "@/app/modules/debt-relief/components/DebtReliefDetailPage";
import {
  getDebtReliefProviderById,
  getSearchExperienceContent,
} from "@/app/modules/debt-relief/data/debtReliefData";
import DebtReliefLayout from "@/app/modules/debt-relief/layouts/DebtReliefLayout";
import { resolveQuery } from "@/lib/query/resolver";

function DebtReliefProviderRouteContent() {
  const params = useParams();
  const router = useRouter();
  const searchParams = useSearchParams();
  const { setActiveCategory, resetRightPanel } = useSearchUI();
  const query = searchParams.get("q") || "debt relief services in usa";
  const providerId = params?.provider;
  const resolvedQuery = useMemo(() => resolveQuery(query), [query]);
  const content = useMemo(
    () => getSearchExperienceContent(query, resolvedQuery),
    [query, resolvedQuery]
  );

  useLayoutEffect(() => {
    setActiveCategory("debt-relief");
    resetRightPanel();
  }, [resetRightPanel, setActiveCategory]);

  const provider =
    getDebtReliefProviderById(providerId) ||
    content.providers?.[0] ||
    null;

  return (
    <DebtReliefLayout title={content.promptTitle || query}>
      <DebtReliefDetailPage
        provider={provider}
        onBack={() => router.push(`/?q=${encodeURIComponent(query)}`)}
      />
    </DebtReliefLayout>
  );
}

export default function DebtReliefProviderRoute() {
  return (
    <Suspense fallback={null}>
      <DebtReliefProviderRouteContent />
    </Suspense>
  );
}
