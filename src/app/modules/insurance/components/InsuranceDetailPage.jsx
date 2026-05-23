"use client";

import { ArrowLeft } from "lucide-react";

import CoverageSummary from "./CoverageSummary";
import FeatureList from "./FeatureList";
import ProsConsSection from "./ProsConsSection";
import ProviderHeroCard from "./ProviderHeroCard";

export default function InsuranceDetailPage({ provider, onBack }) {
  if (!provider) return null;

  return (
    <div className="flex w-full min-w-0 flex-col gap-4 pb-12 pt-2">
      <button
        type="button"
        onClick={onBack}
        className="inline-flex w-fit items-center gap-2 rounded-full px-1 text-[15px] font-medium text-[#2558D8] transition hover:text-[#1F54D4]"
      >
        <ArrowLeft size={17} />
        Back to results
      </button>

      <div className="grid gap-4 xl:grid-cols-[minmax(0,1fr)_360px] xl:items-start 2xl:grid-cols-[minmax(0,1fr)_388px]">
        <div className="min-w-0 space-y-4">
          <ProviderHeroCard provider={provider} />
          <FeatureList provider={provider} />
          <CoverageSummary provider={provider} />
        </div>

        <div className="min-w-0 xl:sticky xl:top-[96px]">
          <ProsConsSection provider={provider} />
        </div>
      </div>
    </div>
  );
}
