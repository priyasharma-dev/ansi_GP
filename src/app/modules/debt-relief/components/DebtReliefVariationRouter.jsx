"use client";

import { ExternalLink } from "lucide-react";

import { useSearchUI } from "@/app/core/state/SearchUIContext";

import DebtReliefProviderCard from "./DebtReliefProviderCard";

function SectionHeading({ title, description, comparisonUrl }) {
  return (
    <div className="flex flex-col gap-3 min-[860px]:flex-row min-[860px]:items-start min-[860px]:justify-between">
      <div className="max-w-[760px] space-y-1.5">
        <h2 className="text-[22px] font-semibold leading-[30px] tracking-[-0.03em] text-[#101828]">
          {title}
        </h2>
        {description ? (
          <p className="text-[14px] leading-6 text-[#667085]">
            {description}
          </p>
        ) : null}
      </div>

      <a
        href={comparisonUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex h-11 items-center justify-center gap-2 self-start rounded-full border border-[#D4DCE9] bg-white px-4 text-[14px] font-medium text-[#2563EB] shadow-[0_6px_18px_rgba(15,23,42,0.04)] transition hover:border-[#BFD2FF] hover:bg-[#F8FBFF]"
      >
        Quick Comparison
        <ExternalLink size={15} />
      </a>
    </div>
  );
}

export default function DebtReliefVariationRouter({
  content,
}) {
  const { selectedProduct, openRightPanel } = useSearchUI();
  const providers = (content.providers || []).slice(0, 3);
  const section = content.sections?.[0];

  return (
    <div className="w-full min-w-0">
      <SectionHeading
        title={section?.title}
        description={section?.description}
        comparisonUrl={content.comparisonUrl}
      />

      <div className="mt-6 grid w-full min-w-0 grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
        {providers.map((provider, index) => (
          <DebtReliefProviderCard
            key={provider.id}
            product={provider}
            index={index}
            isSelected={selectedProduct?.id === provider.id}
            onSelect={openRightPanel}
          />
        ))}
      </div>
    </div>
  );
}
