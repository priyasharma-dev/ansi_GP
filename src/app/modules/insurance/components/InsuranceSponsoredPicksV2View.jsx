"use client";

import { ArrowRight, Check, Star } from "lucide-react";

import InsuranceProviderBrand from "./InsuranceProviderBrand";
import InsuranceSponsoredPicksView from "./InsuranceSponsoredPicksView";

function StarRow({ rating = 4.4, size = 15 }) {
  return (
    <div className="flex items-center gap-0.5">
      {Array.from({ length: 5 }).map((_, index) => {
        const filled = index < Math.floor(rating);
        const half = !filled && index < rating;

        return (
          <span
            key={index}
            className="relative inline-block leading-none"
            style={{ fontSize: `${size}px` }}
          >
            <span className="text-[#D0D5DD]">★</span>
            {(filled || half) && (
              <span
                className="absolute inset-0 overflow-hidden text-[#F5A623]"
                style={{ width: filled ? "100%" : "50%" }}
              >
                ★
              </span>
            )}
          </span>
        );
      })}
    </div>
  );
}

function ProviderRowCard({ provider, isSelected, onSelectProvider }) {
  const highlightItems = (
    provider.coverageHighlights ||
    provider.highlights ||
    provider.whyChoose ||
    []
  ).slice(0, 3);

  return (
    <article
      role="button"
      tabIndex={0}
      onClick={() => onSelectProvider(provider)}
      onKeyDown={(event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          onSelectProvider(provider);
        }
      }}
      className={`grid w-full cursor-pointer gap-4 rounded-[18px] border bg-white px-4 py-4 text-left shadow-[0_10px_26px_rgba(15,23,42,0.05)] outline-none transition focus-visible:ring-2 focus-visible:ring-[#4D7BFF] sm:gap-5 sm:rounded-[20px] sm:px-5 sm:py-5 md:grid-cols-[minmax(0,1.15fr)_minmax(220px,0.85fr)] md:items-start xl:grid-cols-[220px_minmax(0,1.35fr)_120px_1.1fr_120px_156px] xl:items-center ${
        isSelected
          ? "border-[#4D7BFF] ring-1 ring-[#4D7BFF] bg-[#F0F8FF]"
          : "border-[#E6ECF5] hover:border-[#BFD2FF]"
      }`}
    >
      <div className="min-w-0 md:pr-4 xl:pr-4">
        <InsuranceProviderBrand provider={provider} className="text-[24px] sm:text-[28px]" />
        <div className="mt-3 inline-flex max-w-full rounded-full bg-[#EEF3FF] px-3 py-1 text-[11px] font-semibold text-[#3267EB]">
          {provider.label}
        </div>
      </div>

      <div className="min-w-0 md:pr-4 xl:pr-0">
        <p className="text-[14px] leading-[1.6] text-[#526071]">
          {provider.shortDescription}
        </p>
      </div>

      <div className="md:col-start-2 md:row-start-1 md:self-start xl:col-auto xl:row-auto xl:self-auto xl:pl-1">
        <div className="flex items-end gap-1.5">
          <span className="text-[30px] font-semibold leading-none tracking-[-0.05em] text-[#101828] sm:text-[34px]">
            {provider.priceValue}
          </span>
          <span className="pb-1 text-[15px] text-[#667085] sm:pb-1.5 sm:text-[17px]">
            {provider.priceSuffix}
          </span>
        </div>
        <p className="mt-1 text-[13px] text-[#7C8798]">Est. monthly rate</p>
      </div>

      <div className="space-y-2 md:pr-4 xl:pr-0">
        {highlightItems.map((item) => (
          <div key={item} className="flex items-start gap-2 text-[13px] leading-[1.45] text-[#526071]">
            <span className="mt-[1px] flex h-4 w-4 shrink-0 items-center justify-center text-[#2563EB]">
              <Check size={14} strokeWidth={2.7} />
            </span>
            <span>{item}</span>
          </div>
        ))}
      </div>

      <div className="md:col-start-2 md:row-start-2 md:self-start xl:col-auto xl:row-auto xl:self-auto">
        <span className="text-[28px] font-semibold leading-none tracking-[-0.04em] text-[#101828]">
          {provider.rating}
        </span>
        <div className="mt-2 flex items-center gap-2">
          <StarRow rating={parseFloat(provider.rating || "4.4")} size={15} />
          <span className="text-[12px] text-[#667085] break-words">({provider.reviews})</span>
        </div>
      </div>

      <div className="flex md:col-start-2 md:row-start-3 md:justify-start xl:col-auto xl:row-auto xl:justify-end">
        <button
          type="button"
          onClick={(event) => {
            event.stopPropagation();
            onSelectProvider(provider);
          }}
          className="inline-flex h-[42px] w-full min-w-0 items-center justify-center gap-2 rounded-[10px] border border-[#BFD2FF] bg-white px-4 text-[15px] font-semibold text-[#2563EB] transition hover:bg-[#F8FBFF] sm:w-auto sm:min-w-[146px]"
        >
          View Details
          <ArrowRight size={15} />
        </button>
      </div>
    </article>
  );
}

export default function InsuranceSponsoredPicksV2View(props) {
  return (
    <InsuranceSponsoredPicksView
      {...props}
      renderOtherProvidersSection={({ otherProviders, selectedProviderId, onSelectProvider }) => (
        <div className="mt-4 space-y-3 sm:space-y-4">
          {otherProviders.map((provider) => (
            <ProviderRowCard
              key={provider.id}
              provider={provider}
              isSelected={selectedProviderId === provider.id}
              onSelectProvider={onSelectProvider}
            />
          ))}
        </div>
      )}
    />
  );
}
