"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  ArrowRight,
  BadgeCheck,
  Clock3,
  ExternalLink,
  Phone,
  ShieldCheck,
  Star,
  Wallet,
} from "lucide-react";

import { DEBT_RELIEF_COMPARISON_URL, getDebtReliefDetailUrl } from "../routing/variation.js";
import DebtReliefCallModal from "./DebtReliefCallModal";
import DebtReliefProviderBrand from "./DebtReliefProviderBrand";

function StarRow({ rating = 4.8 }) {
  return (
    <div className="flex items-center gap-0.5">
      {Array.from({ length: 5 }).map((_, index) => {
        const filled = index < Math.floor(rating);
        const half = !filled && index < rating;

        return (
          <span key={index} className="relative inline-block text-[14px] leading-none">
            <span className="text-[#D0D5DD]">★</span>
            {(filled || half) && (
              <span
                className="absolute inset-0 overflow-hidden text-[#F59E0B]"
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

function QuickFactIcon({ icon }) {
  if (icon === "clock") {
    return <Clock3 size={14} className="text-[#2563EB]" />;
  }

  if (icon === "dollar") {
    return <Wallet size={14} className="text-[#2563EB]" />;
  }

  if (icon === "star") {
    return <Star size={14} className="fill-[#F59E0B] text-[#F59E0B]" />;
  }

  return <ShieldCheck size={14} className="text-[#2563EB]" />;
}

function getPhoneHref(phoneNumber) {
  if (typeof phoneNumber !== "string" || !phoneNumber.trim()) {
    return null;
  }

  const digitsOnly = phoneNumber.replace(/\D/g, "");
  return digitsOnly ? `tel:${digitsOnly}` : null;
}

function ResourceCard({ article }) {
  const toneMap = {
    warm: "from-[#FFF4EC] to-[#FFD8BE]",
    green: "from-[#EAFBF1] to-[#CDEFD8]",
    sand: "from-[#FFF7EC] to-[#F4E1C1]",
  };

  return (
    <a
      href={article.url}
      target="_blank"
      rel="noreferrer"
      className="flex items-start gap-3 py-4 first:pt-0 last:pb-0"
    >
      <div className={`h-[72px] w-[72px] shrink-0 rounded-[18px] bg-gradient-to-br ${toneMap[article.imageVariant] || toneMap.warm}`} />
      <div className="min-w-0">
        <p className="text-[18px] font-semibold leading-[1.35] tracking-[-0.03em] text-[#111827]">
          {article.title}
        </p>
        <p className="mt-1 text-[13px] leading-[1.6] text-[#667085]">
          {article.subtitle}
        </p>
        <p className="mt-2 text-[12px] font-medium text-[#344054]">
          {article.source}
        </p>
      </div>
    </a>
  );
}

function ResourcesRail({ content }) {
  return (
    <div className="space-y-6">
      <div className="rounded-[32px] border border-[rgba(15,23,42,0.10)] bg-white px-5 py-5 shadow-[0_4px_20px_rgba(15,23,42,0.03)]">
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#EEF4FF] text-[#2558D8]">
              <ExternalLink size={16} />
            </span>
            <div>
              <p className="text-[13px] font-medium text-[#526071]">
                {content.resourceCountLabel || "Resources"}
              </p>
              <p className="text-[18px] font-semibold tracking-[-0.03em] text-[#111827]">
                Debt relief articles and resources
              </p>
            </div>
          </div>
        </div>

        <div className="mt-4 divide-y divide-[#EEF2F6]">
          {(content.resourceArticles || []).map((article) => (
            <ResourceCard key={article.title} article={article} />
          ))}
        </div>

        <a
          href={DEBT_RELIEF_COMPARISON_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-5 inline-flex h-[44px] w-full items-center justify-center rounded-full border border-[#D0D5DD] px-4 text-[15px] font-medium text-[#2563EB]"
        >
          Show All Resources
        </a>
      </div>

      <div className="rounded-[32px] border border-[rgba(15,23,42,0.10)] bg-white px-5 py-5 shadow-[0_4px_20px_rgba(15,23,42,0.03)]">
        <p className="text-[18px] font-semibold tracking-[-0.03em] text-[#111827]">
          Follow-up questions you can ask
        </p>
        <p className="mt-1 text-[13px] leading-[1.6] text-[#667085]">
          Continue exploring topics related to debt relief.
        </p>

        <div className="mt-4 space-y-2.5">
          {(content.followUpQuestions || []).map((question) => (
            <div
              key={question}
              className="flex items-center justify-between gap-3 rounded-[16px] border border-[#EEF2F6] bg-[#FCFDFF] px-4 py-3 text-[13px] font-medium text-[#344054]"
            >
              <span>{question}</span>
              <ArrowRight size={14} className="shrink-0 text-[#2558D8]" />
            </div>
          ))}
        </div>

        <a
          href={DEBT_RELIEF_COMPARISON_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-5 inline-flex h-[44px] w-full items-center justify-center rounded-full border border-[#D0D5DD] px-4 text-[15px] font-medium text-[#2563EB]"
        >
          View more questions
        </a>
      </div>
    </div>
  );
}

function DetailActions({ provider, onViewFullDetails }) {
  const phoneHref = getPhoneHref(provider.phoneNumber);
  const [isCallModalOpen, setIsCallModalOpen] = useState(false);

  return (
    <>
      <DebtReliefCallModal
        isOpen={isCallModalOpen}
        phoneNumber={provider.phoneNumber}
        phoneHref={phoneHref}
        providerName={provider.providerName}
        onClose={() => setIsCallModalOpen(false)}
      />

      <div className="mt-5 space-y-3">
        <button
          type="button"
          onClick={() => setIsCallModalOpen(true)}
          className="inline-flex h-[50px] w-full items-center justify-center gap-2 rounded-[10px] bg-[#215CFF] px-4 text-[15px] font-semibold text-white shadow-[0_16px_28px_rgba(33,92,255,0.24)] transition hover:bg-[#1A52EA]"
        >
          <Phone size={16} />
          Call Now
        </button>
        <a
          href={provider.websiteUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex h-[50px] w-full items-center justify-center gap-2 rounded-[10px] border border-[#BFD2FF] bg-white px-4 text-[15px] font-semibold text-[#2563EB] transition hover:bg-[#F8FBFF]"
        >
          Visit Website
          <ExternalLink size={15} />
        </a>
        <a
          href={DEBT_RELIEF_COMPARISON_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex h-[50px] w-full items-center justify-center gap-2 rounded-[10px] border border-[#D4DCE9] bg-white px-4 text-[15px] font-semibold text-[#2563EB] transition hover:bg-[#F8FBFF]"
        >
          Quick Comparison
          <ArrowRight size={15} />
        </a>
      </div>

      <p className="mt-4 text-center text-[12px] font-medium text-[#667085]">
        {provider.phoneHours || "Phone availability varies by provider"}
      </p>

      {onViewFullDetails ? (
        <button
          type="button"
          onClick={onViewFullDetails}
          className="mt-7 inline-flex h-[52px] w-full items-center justify-center gap-2 rounded-[10px] border border-[#BFD2FF] bg-white px-4 text-[15px] font-semibold text-[#2563EB] transition hover:bg-[#F8FBFF]"
        >
          View Full Details
          <ArrowRight size={15} />
        </button>
      ) : null}
    </>
  );
}

function DefaultDetailPanel({ provider, onViewFullDetails }) {
  return (
    <div className="rounded-[32px] border border-[rgba(15,23,42,0.10)] bg-white px-6 py-6 shadow-[0_4px_20px_rgba(15,23,42,0.03)]">
      <DebtReliefProviderBrand provider={provider} />

      <div className="mt-4 inline-flex rounded-full bg-[#EEF4FF] px-3 py-1 text-[12px] font-semibold text-[#2563EB]">
        {provider.label}
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-2.5 text-[13px] text-[#667085]">
        <span className="font-semibold text-[#101828]">{provider.rating}</span>
        <StarRow rating={parseFloat(provider.rating || "4.8")} />
        <span>({provider.reviews})</span>
        <span className="inline-flex items-center gap-1 rounded-full bg-[#ECFDF3] px-2 py-0.5 text-[11px] font-semibold text-[#16A34A]">
          <BadgeCheck size={12} />
          {provider.status}
        </span>
      </div>

      <div className="mt-6">
        <p className="text-[12px] font-medium text-[#667085]">{provider.metricLabel}</p>
        <div className="mt-2 flex items-end gap-1.5">
          <p className="text-[38px] font-semibold leading-none tracking-[-0.05em] text-[#101828]">
            {provider.metricValue}
          </p>
        </div>
        <p className="mt-3 text-[14px] leading-[1.55] text-[#667085]">
          {provider.detailSummary}
        </p>
      </div>

      <DetailActions provider={provider} onViewFullDetails={onViewFullDetails} />

      <div className="mt-7 border-t border-[#EDF2F7] pt-6">
        <h3 className="text-[15px] font-semibold text-[#101828]">
          Why Choose {provider.providerName}?
        </h3>
        <div className="mt-4 space-y-3">
          {provider.whyChoose.map((item) => (
            <div key={item} className="flex items-start gap-2.5 text-[14px] leading-[1.55] text-[#344054]">
              <span className="mt-[2px] flex h-4 w-4 shrink-0 items-center justify-center text-[#2563EB]">
                <BadgeCheck size={15} strokeWidth={2.4} />
              </span>
              <span>{item}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-6 border-t border-[#EDF2F7] pt-6">
        <h3 className="text-[15px] font-semibold text-[#101828]">Quick Facts</h3>
        <div className="mt-4 space-y-4">
          {provider.quickFacts.map((fact) => (
            <div key={`${provider.id}-${fact.label}`} className="flex items-start gap-3">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#EEF4FF] text-[#2563EB]">
                <QuickFactIcon icon={fact.icon} />
              </span>
              <div className="min-w-0">
                <p className="text-[11px] text-[#94A3B8]">{fact.label}</p>
                <p className="mt-0.5 text-[14px] font-semibold leading-[1.45] text-[#1D2433]">
                  {fact.value}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function DebtReliefDetailsPanel({
  selectedProduct,
  content,
  query = "",
}) {
  const router = useRouter();

  if (selectedProduct) {
    return (
      <DefaultDetailPanel
        provider={selectedProduct}
        onViewFullDetails={() =>
          router.push(getDebtReliefDetailUrl(query, selectedProduct.id))
        }
      />
    );
  }

  return <ResourcesRail content={content || {}} />;
}
