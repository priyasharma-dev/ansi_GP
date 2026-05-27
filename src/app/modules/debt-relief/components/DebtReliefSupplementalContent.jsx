"use client";

import { ArrowRight, BadgeCheck, CheckCircle2 } from "lucide-react";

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

function SpotlightSection({ section, provider }) {
  if (!provider) {
    return null;
  }

  return (
    <section className="space-y-4">
      <h3 className="text-[20px] font-semibold tracking-[-0.03em] text-[#111827]">
        {section.title}
      </h3>

      <div className="rounded-[24px] border border-[#E3EBF7] bg-white p-5 shadow-[0_18px_52px_rgba(86,123,255,0.05)]">
        <div className="flex flex-col gap-4 min-[700px]:flex-row min-[700px]:items-start">
          <div className="flex h-[78px] w-[96px] shrink-0 items-center justify-center rounded-[20px] bg-[#F5F7FB]">
            <DebtReliefProviderBrand provider={provider} />
          </div>

          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-3">
              <p className="text-[24px] font-semibold tracking-[-0.03em] text-[#111827]">
                {provider.providerName}
              </p>
              <div className="flex flex-wrap items-center gap-2 text-[14px] text-[#667085]">
                <span className="font-semibold text-[#111827]">{provider.rating}</span>
                <StarRow rating={parseFloat(provider.rating)} />
                <span>({provider.reviews})</span>
              </div>
            </div>

            <div className="mt-4 space-y-2.5">
              {section.bullets.map((item) => (
                <div key={item} className="flex items-start gap-2.5 text-[14px] leading-[1.65] text-[#344054]">
                  <span className="mt-[2px] flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[#EEF4FF] text-[#2558D8]">
                    <CheckCircle2 size={12} />
                  </span>
                  <span>{item}</span>
                </div>
              ))}
            </div>

            <div className="mt-4 flex flex-wrap gap-2">
              {section.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full bg-[#F5F7FB] px-2.5 py-1 text-[11px] font-medium text-[#344054]"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function ProcessSection({ steps }) {
  return (
    <section className="space-y-4">
      <div>
        <h3 className="text-[20px] font-semibold tracking-[-0.03em] text-[#111827]">
          How Debt Relief Works
        </h3>
        <p className="mt-1 text-[14px] text-[#667085]">A simple 4-step process.</p>
      </div>

      <div className="rounded-[24px] border border-[#E3EBF7] bg-white p-5 shadow-[0_18px_52px_rgba(86,123,255,0.05)]">
        <div className="grid gap-5 min-[820px]:grid-cols-4">
          {steps.map((step, index) => (
            <div key={step.step} className="relative">
              <div className="flex items-center gap-3">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#93B1FF] bg-[#EEF4FF] text-[13px] font-semibold text-[#2558D8]">
                  {step.step}
                </span>
                {index < steps.length - 1 ? (
                  <span className="hidden h-px flex-1 border-t border-dashed border-[#B7C8F5] min-[820px]:block" />
                ) : null}
              </div>
              <p className="mt-4 text-[16px] font-semibold leading-[1.35] text-[#111827]">
                {step.title}
              </p>
              <p className="mt-2 text-[13px] leading-[1.7] text-[#667085]">
                {step.description}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-5 flex flex-wrap gap-3 rounded-full bg-[#F8FAFF] px-4 py-3 text-[12px] text-[#526071]">
          <span className="inline-flex items-center gap-1.5">
            <BadgeCheck size={13} className="text-[#2558D8]" />
            No upfront fees
          </span>
          <span className="inline-flex items-center gap-1.5">
            <BadgeCheck size={13} className="text-[#2558D8]" />
            Monthly payment plans
          </span>
          <span className="inline-flex items-center gap-1.5">
            <BadgeCheck size={13} className="text-[#2558D8]" />
            Credit impact may vary
          </span>
        </div>
      </div>
    </section>
  );
}

function DecisionGuideSection({ rows, comparisonUrl }) {
  return (
    <section className="space-y-4">
      <div className="flex flex-col gap-3 min-[720px]:flex-row min-[720px]:items-center min-[720px]:justify-between">
        <h3 className="text-[20px] font-semibold tracking-[-0.03em] text-[#111827]">
          Quick Decision Guide
        </h3>
        <a
          href={comparisonUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 self-start rounded-full border border-[#D4DCE9] bg-white px-4 py-2 text-[14px] font-medium text-[#2563EB] transition hover:border-[#BFD2FF] hover:bg-[#F8FBFF]"
        >
          Quick Comparison
          <ArrowRight size={14} />
        </a>
      </div>

      <div className="overflow-hidden rounded-[24px] border border-[#E3EBF7] bg-white shadow-[0_18px_52px_rgba(86,123,255,0.05)]">
        <div className="grid grid-cols-[1.35fr_1fr] gap-4 border-b border-[#EEF2F6] px-5 py-4 text-[11px] font-medium uppercase tracking-[0.12em] text-[#98A2B3]">
          <p>Situation</p>
          <p>Best Option</p>
        </div>
        {rows.map((row, index) => (
          <div
            key={row.situation}
            className={`grid grid-cols-[1.35fr_1fr] gap-4 px-5 py-4 text-[13px] ${
              index < rows.length - 1 ? "border-b border-[#F2F4F7]" : ""
            }`}
          >
            <p className="text-[#344054]">{row.situation}</p>
            <p className="font-medium text-[#111827]">{row.bestOption}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function WarningSection({ columns }) {
  return (
    <section className="space-y-4">
      <h3 className="text-[20px] font-semibold tracking-[-0.03em] text-[#111827]">
        Important Before Choosing Any Debt Relief Company
      </h3>

      <div className="grid gap-4 rounded-[24px] border border-[#E3EBF7] bg-white p-5 shadow-[0_18px_52px_rgba(86,123,255,0.05)] min-[840px]:grid-cols-2">
        <div className="rounded-[18px] bg-[#FAFBFF] p-4">
          <p className="text-[14px] font-semibold text-[#111827]">
            Watch for these red flags:
          </p>
          <div className="mt-4 space-y-2.5">
            {columns.redFlags.map((item) => (
              <div key={item} className="flex items-start gap-2.5 text-[13px] leading-[1.65] text-[#526071]">
                <span className="mt-[6px] h-1.5 w-1.5 shrink-0 rounded-full bg-[#4C7DFF]" />
                <span>{item}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-[18px] bg-[#FAFBFF] p-4">
          <p className="text-[14px] font-semibold text-[#111827]">
            A legitimate debt relief company should:
          </p>
          <div className="mt-4 space-y-2.5">
            {columns.goodSigns.map((item) => (
              <div key={item} className="flex items-start gap-2.5 text-[13px] leading-[1.65] text-[#526071]">
                <span className="mt-[1px] flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[#EEF4FF] text-[#2558D8]">
                  <CheckCircle2 size={11} />
                </span>
                <span>{item}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default function DebtReliefSupplementalContent({
  content,
}) {
  const providers = content.providers || [];

  return (
    <div className="mt-10 w-full min-w-0 space-y-10">
      {(content.spotlightSections || []).map((section) => (
        <SpotlightSection
          key={section.title}
          section={section}
          provider={providers.find((provider) => provider.id === section.providerId)}
        />
      ))}

      <ProcessSection steps={content.processSteps || []} />
      <DecisionGuideSection
        rows={content.decisionGuideRows || []}
        comparisonUrl={content.comparisonUrl}
      />
      <WarningSection columns={content.warningColumns || { redFlags: [], goodSigns: [] }} />
    </div>
  );
}
