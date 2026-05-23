"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Sparkles } from "lucide-react";

import { useSearchUI } from "@/app/core/state/SearchUIContext";

import InsuranceComparisonPage from "./InsuranceComparisonPage";
import InsuranceAnsiHeader from "./InsuranceAnsiHeader";
import InsurancePreferenceSection from "./InsurancePreferenceSection";
import InsuranceProviderCard from "./InsuranceProviderCard";
import InsuranceSponsoredPicksView from "./InsuranceSponsoredPicksView";

function reorderProvidersForPreferences(providers, selectedTags) {
  if (!selectedTags.length) {
    return providers;
  }

  const scoreProvider = (provider) => {
    let score = 0;

    if (
      selectedTags.includes("First-time Driver") &&
      provider.providerName === "State Farm"
    ) {
      score += 6;
    }

    if (
      selectedTags.includes("Already Have Insurance") &&
      provider.providerName === "Progressive"
    ) {
      score += 4;
    }

    if (
      selectedTags.includes("Urgent - Need Coverage") &&
      provider.providerName === "GEICO"
    ) {
      score += 5;
    }

    if (
      selectedTags.includes("Compare") &&
      provider.providerName === "Progressive"
    ) {
      score += 4;
    }

    if (
      selectedTags.includes("Lowest monthly payment") &&
      (provider.providerName === "State Farm" || provider.providerName === "USAA")
    ) {
      score += 4;
    }

    if (
      selectedTags.includes("Fast approval") &&
      provider.providerName === "GEICO"
    ) {
      score += 3;
    }

    if (
      selectedTags.includes("Full coverage") &&
      provider.providerName === "Progressive"
    ) {
      score += 3;
    }

    if (
      selectedTags.includes("Good customer support") &&
      (provider.providerName === "USAA" || provider.providerName === "State Farm")
    ) {
      score += 4;
    }

    return score;
  };

  return [...providers].sort((left, right) => scoreProvider(right) - scoreProvider(left));
}

function SectionHeading({ title, description, helperLabel }) {
  return (
    <div className="space-y-2">
      <InsuranceAnsiHeader
        title={title}
        subtitle={description}
        iconSize={30}
        titleClassName="text-[22px] font-bold leading-[33px] text-[#09090B]"
        subtitleClassName="text-[14px] leading-[21px] text-[#6A7282]"
      />
      {helperLabel ? (
        <div className="flex items-center gap-1 text-[14px] font-semibold text-[#2563EB]">
          <Sparkles size={16} />
          <span>{helperLabel}</span>
        </div>
      ) : null}
    </div>
  );
}

function ProviderGrid({ providers, selectedProviderId, onSelect, query }) {
  return (
    <div className="mt-5 grid min-w-0 grid-cols-1 gap-[14px] md:grid-cols-2 xl:grid-cols-4">
      {providers.map((provider, index) => (
        <InsuranceProviderCard
          key={provider.id}
          product={provider}
          index={index}
          isSelected={selectedProviderId === provider.id}
          onSelect={onSelect}
          query={query}
        />
      ))}
    </div>
  );
}

export default function InsuranceVariationRouter({
  content,
  query,
  onSearch,
}) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { selectedProduct, openRightPanel } = useSearchUI();
  const [preferenceSelections, setPreferenceSelections] = useState([]);
  const pageMode = searchParams.get("insurancePage") || "results";
  const variation = content.variation || "comparison";
  const isSponsoredPicksResult = content.resultMode === "sponsored-picks";
  const sponsoredProviderIds = useMemo(
    () =>
      new Set(
        [
          content.sponsoredTopPick?.id,
          ...(content.sponsoredOtherProviders || []).map((provider) => provider.id),
        ].filter(Boolean)
      ),
    [content.sponsoredOtherProviders, content.sponsoredTopPick]
  );

  const providers = useMemo(() => {
    if (variation !== "preference") {
      return content.providers || content.topRatedProducts || [];
    }

    return reorderProvidersForPreferences(
      content.providers || content.topRatedProducts || [],
      preferenceSelections
    );
  }, [content.providers, content.topRatedProducts, preferenceSelections, variation]);

  useEffect(() => {
    if (!isSponsoredPicksResult || !content.sponsoredTopPick) {
      return;
    }

    if (!selectedProduct || !sponsoredProviderIds.has(selectedProduct.id)) {
      openRightPanel(content.sponsoredTopPick, { expanded: true });
    }
  }, [
    content.sponsoredTopPick,
    isSponsoredPicksResult,
    openRightPanel,
    selectedProduct,
    sponsoredProviderIds,
  ]);

  if (pageMode === "comparison") {
    return (
      <InsuranceComparisonPage
        comparisonRows={content.comparisonRows || []}
        query={query}
        onBack={() => router.push(`/?q=${encodeURIComponent(query)}`)}
      />
    );
  }

  if (isSponsoredPicksResult) {
    return (
      <InsuranceSponsoredPicksView
        content={content}
        query={query}
        onSearch={onSearch}
        selectedProviderId={selectedProduct?.id || null}
        onSelectProvider={(provider) => openRightPanel(provider, { expanded: true })}
      />
    );
  }

  return (
    <div className="w-full min-w-0">
      <SectionHeading
        title={content.sections?.[0]?.title}
        description={content.sections?.[0]?.description}
        helperLabel={content.sections?.[0]?.helperLabel}
      />

      {variation === "preference" ? (
        <div className="mt-6">
          <InsurancePreferenceSection
            title="Which best describes your situation"
            subtitle="Choose the profile that best matches your insurance shopping needs."
            chips={content.situationOptions || []}
            selectionMode="single"
            selected={preferenceSelections}
            onChange={setPreferenceSelections}
            onOptionClick={(option) => onSearch?.(option.prompt || option.label)}
          />
        </div>
      ) : null}

      <ProviderGrid
        providers={providers}
        selectedProviderId={selectedProduct?.id || null}
        onSelect={openRightPanel}
        query={query}
      />

      {variation === "preference" ? (
        <div className="mt-8">
          <InsurancePreferenceSection
            title="What matters most to you?"
            subtitle="These choices can influence which provider feels like the best fit."
            chips={content.priorityOptions || []}
            selectionMode="single"
            selected={preferenceSelections}
            onChange={setPreferenceSelections}
            onOptionClick={(option) => onSearch?.(option.prompt || option.label)}
          />
        </div>
      ) : null}
    </div>
  );
}
