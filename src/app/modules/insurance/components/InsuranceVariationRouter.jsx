"use client";

import { useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { BadgeCheck } from "lucide-react";

import { useSearchUI } from "@/app/core/state/SearchUIContext";

import InsuranceComparisonPage from "./InsuranceComparisonPage";
import InsurancePreferenceSection from "./InsurancePreferenceSection";
import InsuranceProviderCard from "./InsuranceProviderCard";
import InsuranceSponsoredPicksView from "./InsuranceSponsoredPicksView";
import InsuranceSponsoredPicksV2View from "./InsuranceSponsoredPicksV2View";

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
    <div className="max-w-[760px] space-y-1.5">
      <div className="flex min-w-0 flex-wrap items-center gap-[8px]">
        <h2 className="text-[22px] font-semibold leading-[30px] tracking-[-0.03em] text-[#101828]">
          {title}
        </h2>
        {helperLabel ? (
          <div className="inline-flex items-center gap-[6px] text-[13px] font-semibold leading-5 text-[#2563EB]">
            <BadgeCheck size={16} strokeWidth={2} />
            <span>{helperLabel}</span>
          </div>
        ) : null}
      </div>
      {description ? (
        <p className="text-[14px] leading-6 text-[#667085]">
          {description}
        </p>
      ) : null}
    </div>
  );
}

function ProviderGrid({ providers, selectedProviderId, onSelect }) {
  return (
    <div className="mt-6 grid w-full min-w-0 auto-cols-[minmax(272px,82vw)] grid-flow-col gap-4 overflow-x-auto overflow-y-hidden pb-2 scrollbar-none md:grid-flow-row md:auto-cols-auto md:grid-cols-2 md:overflow-visible md:pb-0 xl:grid-cols-4">
      {providers.map((provider, index) => (
        <InsuranceProviderCard
          key={provider.id}
          product={provider}
          index={index}
          isSelected={selectedProviderId === provider.id}
          onSelect={onSelect}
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
  const isSponsoredPicksV2Result =
    isSponsoredPicksResult && content.sponsoredPicksVariant === "v2";

  const providers = useMemo(() => {
    if (variation !== "preference") {
      return content.providers || content.topRatedProducts || [];
    }

    return reorderProvidersForPreferences(
      content.providers || content.topRatedProducts || [],
      preferenceSelections
    );
  }, [content.providers, content.topRatedProducts, preferenceSelections, variation]);

  if (pageMode === "comparison") {
    return (
      <InsuranceComparisonPage
        comparisonRows={content.comparisonRows || []}
        query={query}
        onBack={() => router.push(`/?q=${encodeURIComponent(query)}`)}
      />
    );
  }

  if (isSponsoredPicksV2Result) {
    return (
      <InsuranceSponsoredPicksV2View
        content={content}
        query={query}
        onSearch={onSearch}
        selectedProviderId={selectedProduct?.id || null}
        onSelectProvider={(provider) => openRightPanel(provider, { expanded: true })}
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
