"use client";

import { useState } from "react";
import { ArrowLeft } from "lucide-react";

import SearchAxisContainer from "@/app/core/layout/SearchAxisContainer";

import insuranceConfig from "../config/insuranceConfig";
import CoverageSummary from "./CoverageSummary";
import FeatureList from "./FeatureList";
import ProsConsSection, { PhoneCallModal } from "./ProsConsSection";
import ProviderHeroCard from "./ProviderHeroCard";

function getPhoneNumber(provider) {
  return typeof provider?.phoneNumber === "string" && provider.phoneNumber.trim()
    ? provider.phoneNumber.trim()
    : null;
}

function getPhoneHref(provider) {
  const phoneNumber = getPhoneNumber(provider);

  if (!phoneNumber) {
    return null;
  }

  const digitsOnly = phoneNumber.replace(/\D/g, "");

  return digitsOnly ? `tel:${digitsOnly}` : null;
}

export default function InsuranceDetailPage({ provider, onBack }) {
  if (!provider) return null;

  const contentInset = insuranceConfig.workspace?.centerContentInset ?? "";
  const phoneNumber = getPhoneNumber(provider);
  const phoneHref = getPhoneHref(provider);
  const [isCallModalOpen, setIsCallModalOpen] = useState(false);
  const detailFrameStyle = contentInset
    ? {
        paddingInline: `calc(var(--search-feed-side-padding, 24px) + ${contentInset})`,
      }
    : undefined;

  return (
    <SearchAxisContainer className="min-h-0 pb-[118px] sm:pb-[124px] lg:pb-[132px]">
      <div
        className={`flex w-full min-h-0 min-w-0 flex-col gap-3 transition-[filter,opacity] duration-200 sm:gap-4 min-[1320px]:flex-row min-[1320px]:items-start min-[1320px]:gap-6 ${
          isCallModalOpen ? "pointer-events-none blur-[6px]" : ""
        }`}
        aria-hidden={isCallModalOpen}
      >
        <div className="min-h-0 min-w-0 flex-1 min-[1320px]:pr-2">
          <div className="content-frame min-w-0" style={detailFrameStyle}>
            <div className="flex w-full min-w-0 flex-col gap-4">
              <button
                type="button"
                onClick={onBack}
                className="inline-flex w-fit items-center gap-2 rounded-full px-1 text-[15px] font-medium text-[#2558D8] transition hover:text-[#1F54D4]"
              >
                <ArrowLeft size={17} />
                Back to results
              </button>

              <ProviderHeroCard provider={provider} />
              <FeatureList provider={provider} />
              <CoverageSummary provider={provider} />
            </div>
          </div>
        </div>

        <div className="min-w-0 min-[1320px]:w-[311px] min-[1320px]:shrink-0">
          <div className="min-w-0 min-[1320px]:sticky min-[1320px]:top-[105px]">
            <ProsConsSection
              provider={provider}
              onOpenCallModal={() => setIsCallModalOpen(true)}
            />
          </div>
        </div>
      </div>

      <PhoneCallModal
        isOpen={isCallModalOpen}
        phoneNumber={phoneNumber}
        phoneHref={phoneHref}
        providerName={provider.providerName}
        onClose={() => setIsCallModalOpen(false)}
      />
    </SearchAxisContainer>
  );
}
