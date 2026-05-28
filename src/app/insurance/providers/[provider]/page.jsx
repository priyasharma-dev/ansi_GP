"use client";

import { Suspense, useLayoutEffect, useMemo } from "react";
import { useParams, useRouter, useSearchParams } from "next/navigation";

import { useSearchUI } from "@/app/core/state/SearchUIContext";
import InsuranceDetailPage from "@/app/modules/insurance/components/InsuranceDetailPage";
import {
  getInsuranceProviderById,
  getSearchExperienceContent,
} from "@/app/modules/insurance/data/insuranceData";
import InsuranceLayout from "@/app/modules/insurance/layouts/InsuranceLayout";
import { resolveQuery } from "@/lib/query/resolver";

function InsuranceProviderRouteContent() {
  const params = useParams();
  const router = useRouter();
  const searchParams = useSearchParams();
  const { setActiveCategory, resetRightPanel } = useSearchUI();
  const query =
    searchParams.get("q") || "best cheap auto insurance in USA";
  const providerId = params?.provider;
  const resolvedQuery = useMemo(() => resolveQuery(query), [query]);
  const experienceContent = useMemo(
    () => getSearchExperienceContent(query, resolvedQuery),
    [query, resolvedQuery]
  );

  useLayoutEffect(() => {
    setActiveCategory("insurance");
    resetRightPanel();
  }, [resetRightPanel, setActiveCategory]);

  const provider =
    getInsuranceProviderById(providerId) ||
    experienceContent.providers?.[0] ||
    null;

  return (
    <InsuranceLayout
      title={experienceContent.promptTitle || query}
      contentWrapperClassName="w-full min-w-0 break-words"
      contentWrapperStyle={null}
    >
      <InsuranceDetailPage
        provider={provider}
        onBack={() => router.push(`/?q=${encodeURIComponent(query)}`)}
      />
    </InsuranceLayout>
  );
}

export default function InsuranceProviderRoute() {
  return (
    <Suspense fallback={null}>
      <InsuranceProviderRouteContent />
    </Suspense>
  );
}
