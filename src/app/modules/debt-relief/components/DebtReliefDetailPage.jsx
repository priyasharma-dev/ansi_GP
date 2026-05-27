"use client";

import { useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  BadgeCheck,
  Clock3,
  ExternalLink,
  Phone,
  ShieldCheck,
  Star,
  Wallet,
} from "lucide-react";

import DebtReliefCallModal from "./DebtReliefCallModal";
import DebtReliefProviderBrand from "./DebtReliefProviderBrand";
import { DEBT_RELIEF_COMPARISON_URL } from "../routing/variation.js";

function StarRow({ rating = 4.8, size = 16 }) {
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
  if (icon === "clock") return <Clock3 size={16} className="text-[#2558D8]" />;
  if (icon === "dollar") return <Wallet size={16} className="text-[#2558D8]" />;
  if (icon === "star") return <Star size={16} className="fill-[#F59E0B] text-[#F59E0B]" />;
  return <ShieldCheck size={16} className="text-[#2558D8]" />;
}

function getPhoneHref(phoneNumber) {
  if (typeof phoneNumber !== "string" || !phoneNumber.trim()) {
    return null;
  }

  const digitsOnly = phoneNumber.replace(/\D/g, "");
  return digitsOnly ? `tel:${digitsOnly}` : null;
}

function HeroCard({ provider }) {
  return (
    <section className="relative overflow-hidden rounded-[24px] border border-[#E3EBF7] bg-white px-5 py-5 shadow-[0_20px_56px_rgba(86,123,255,0.06)] sm:px-6 sm:py-6 lg:px-7">
      <div className="pointer-events-none absolute -right-16 top-1/2 h-[260px] w-[260px] -translate-y-1/2 rounded-full bg-[radial-gradient(circle_at_center,rgba(87,127,255,0.16),rgba(87,127,255,0)_72%)] blur-2xl" />

      <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_250px] lg:items-center">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-3">
            <DebtReliefProviderBrand provider={provider} size="lg" />
            <div className="inline-flex items-center rounded-full bg-[#ECF2FF] px-4 py-2 text-[15px] font-semibold text-[#2558D8]">
              {provider.label}
            </div>
          </div>

          <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-2">
            <span className="text-[18px] font-bold leading-none text-[#0F172A] sm:text-[20px]">
              {provider.rating}
            </span>
            <StarRow rating={parseFloat(provider.rating)} size={18} />
            <span className="text-[13px] text-[#667085] sm:text-[14px]">
              ({provider.reviews} reviews)
            </span>
            <span className="inline-flex items-center gap-1 rounded-full bg-[#ECFDF3] px-3 py-1 text-[12px] font-semibold text-[#16A34A] ring-1 ring-inset ring-[#ACE8C5]">
              <BadgeCheck size={12} />
              {provider.status}
            </span>
          </div>

          <p className="mt-4 max-w-[560px] text-[15px] leading-[1.65] text-[#526071] sm:text-[16px]">
            {provider.detailSummary}
          </p>
        </div>

        <div className="flex min-h-[200px] items-center justify-center rounded-[28px] bg-[radial-gradient(circle_at_center,rgba(87,127,255,0.16),rgba(255,255,255,0)_72%)]">
          <DebtReliefProviderBrand provider={provider} size="lg" />
        </div>
      </div>

      <div className="mt-4 flex flex-wrap gap-2.5">
        {provider.trustBadges.map((badge) => (
          <span
            key={badge.label}
            className="inline-flex items-center gap-2 rounded-full border border-[#E4ECF8] bg-white px-4 py-2 text-[12px] font-medium text-[#475467] shadow-[0_8px_24px_rgba(15,23,42,0.03)] sm:text-[13px]"
          >
            <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#EEF4FF] text-[#2558D8]">
              <BadgeCheck size={11} strokeWidth={2.2} />
            </span>
            {badge.label}
          </span>
        ))}
      </div>
    </section>
  );
}

function FeatureList({ provider }) {
  const iconMap = {
    clock: Clock3,
    wallet: Wallet,
    support: BadgeCheck,
    shield: ShieldCheck,
    guide: ArrowRight,
    star: Star,
  };

  return (
    <section className="rounded-[24px] border border-[#E3EBF7] bg-white px-5 py-4 shadow-[0_18px_52px_rgba(86,123,255,0.05)] sm:px-6 sm:py-5">
      <h2 className="text-[18px] font-semibold tracking-[-0.03em] text-[#111827] sm:text-[19px]">
        Why ANSI Recommends {provider.providerName}
      </h2>

      <div className="mt-4 grid gap-x-3 gap-y-2 md:grid-cols-2 xl:grid-cols-4">
        {provider.features.map((item) => {
          const Icon = iconMap[item.icon] || ShieldCheck;

          return (
            <div key={item.title} className="flex h-full items-start gap-3 rounded-[16px] px-2 py-2">
              <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#EEF4FF] text-[#2558D8]">
                <Icon size={17} />
              </span>
              <div className="min-w-0">
                <p className="text-[14px] font-semibold text-[#101828]">
                  {item.title}
                </p>
                <p className="mt-1 text-[12px] leading-[1.55] text-[#526071]">
                  {item.description}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

function ProgramSummary({ provider }) {
  return (
    <section className="space-y-4">
      <div>
        <h2 className="text-[18px] font-semibold tracking-[-0.03em] text-[#111827] sm:text-[19px]">
          Program Types
        </h2>
        <div className="mt-3 rounded-[24px] border border-[#E3EBF7] bg-white p-4 shadow-[0_18px_52px_rgba(86,123,255,0.05)]">
          <div className="grid gap-2.5 sm:grid-cols-2 xl:grid-cols-4">
            {provider.programTypes.map((item) => (
              <div
                key={item}
                className="rounded-[16px] border border-[#EEF2F8] bg-white px-3 py-3.5 text-[13px] font-medium text-[#344054]"
              >
                {item}
              </div>
            ))}
          </div>
        </div>
      </div>

      <div>
        <h2 className="text-[18px] font-semibold tracking-[-0.03em] text-[#111827] sm:text-[19px]">
          What You Should Know
        </h2>
        <div className="mt-3 rounded-[24px] border border-[#E3EBF7] bg-white p-4 shadow-[0_18px_52px_rgba(86,123,255,0.05)]">
          <div className="space-y-3">
            {provider.considerations.map((item) => (
              <div key={item} className="flex items-start gap-3 text-[13px] leading-[1.7] text-[#526071]">
                <span className="mt-[2px] flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#EEF4FF] text-[#2558D8]">
                  <BadgeCheck size={12} />
                </span>
                <span>{item}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="flex flex-col gap-3 rounded-[20px] border border-[#D8E3FF] bg-[#EFF4FF] p-4 shadow-[0_16px_44px_rgba(86,123,255,0.08)] sm:flex-row sm:items-center sm:justify-between sm:px-5">
        <div className="flex items-center gap-3">
          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#DCE8FF] text-[#2558D8]">
            <ExternalLink size={20} />
          </span>
          <div>
            <p className="text-[15px] font-semibold text-[#0F172A] sm:text-[16px]">
              Compare debt relief with other payoff strategies
            </p>
            <p className="mt-0.5 text-[13px] text-[#526071] sm:text-[14px]">
              Review settlement, management plans, consolidation, and bankruptcy side by side.
            </p>
          </div>
        </div>

        <a
          href={DEBT_RELIEF_COMPARISON_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex h-[46px] shrink-0 items-center justify-center gap-2 rounded-[14px] border border-[#BFD2FF] bg-white px-6 text-[15px] font-semibold text-[#2558D8] transition hover:bg-[#F6F9FF]"
        >
          Quick Comparison
          <ArrowRight size={16} />
        </a>
      </div>
    </section>
  );
}

function RightRail({ provider }) {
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

      <div className="space-y-4">
        <div className="rounded-[24px] border border-[#E3EBF7] bg-white p-5 shadow-[0_18px_52px_rgba(86,123,255,0.05)] sm:p-6">
          <p className="text-[18px] font-semibold text-[#0F172A]">
            Visit or Call {provider.providerName}
          </p>

          <div className="mt-4 flex items-center gap-4">
            <span className="flex h-[58px] w-[58px] items-center justify-center rounded-full bg-[#EEF4FF] text-[#2558D8]">
              <Phone size={24} />
            </span>
            <div>
              <p className="text-[20px] font-bold tracking-[-0.04em] text-[#2558D8] sm:text-[22px]">
                {provider.phoneNumber || "Phone number unavailable"}
              </p>
              <p className="mt-1 text-[12px] text-[#94A3B8]">
                {provider.phoneHours || "Availability varies by provider"}
              </p>
            </div>
          </div>

          <div className="mt-5 space-y-3">
            <button
              type="button"
              onClick={() => setIsCallModalOpen(true)}
              className="inline-flex h-[52px] w-full items-center justify-center gap-2 rounded-[16px] bg-[#2558D8] text-[15px] font-semibold text-white transition hover:bg-[#1F54D4]"
            >
              <Phone size={16} />
              Call Now
            </button>
            <a
              href={provider.websiteUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-[50px] w-full items-center justify-center gap-2 rounded-[16px] border border-[#C7D7FF] bg-white text-[15px] font-medium text-[#2558D8] transition hover:bg-[#F4F7FF]"
            >
              Visit Website
              <ExternalLink size={16} />
            </a>
            <a
              href={DEBT_RELIEF_COMPARISON_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-[50px] w-full items-center justify-center gap-2 rounded-[16px] border border-[#D4DCE9] bg-white text-[15px] font-medium text-[#2558D8] transition hover:bg-[#F4F7FF]"
            >
              Quick Comparison
              <ArrowRight size={16} />
            </a>
          </div>

          <p className="mt-4 text-center text-[12px] text-[#94A3B8]">
            No obligation consultation
          </p>
        </div>

        <div className="rounded-[24px] border border-[#E3EBF7] bg-white p-5 shadow-[0_18px_52px_rgba(86,123,255,0.05)] sm:p-6">
          <h3 className="text-[18px] font-semibold text-[#0F172A]">Ratings & Reviews</h3>

          <div className="mt-4 flex items-end justify-between gap-3">
            <div className="flex items-center gap-2">
              <span className="text-[28px] font-bold leading-none text-[#0F172A]">
                {provider.rating}
              </span>
              <StarRow rating={parseFloat(provider.rating)} size={16} />
            </div>
            <span className="text-[12px] text-[#667085]">({provider.reviews} reviews)</span>
          </div>

          <div className="mt-4 divide-y divide-[#EEF2F6]">
            {provider.customerReviews.map((review) => (
              <article key={review.name} className="py-4 first:pt-0 last:pb-0">
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <StarRow rating={review.rating} size={12} />
                      <span className="text-[14px] font-semibold text-[#0F172A]">
                        {review.name}
                      </span>
                    </div>
                    <p className="mt-2 text-[13px] leading-[1.7] text-[#526071]">
                      {review.text}
                    </p>
                  </div>
                  <span className="shrink-0 text-[12px] text-[#98A2B3]">{review.date}</span>
                </div>
              </article>
            ))}
          </div>
        </div>

        <div className="rounded-[24px] border border-[#E3EBF7] bg-white p-5 shadow-[0_18px_52px_rgba(86,123,255,0.05)] sm:p-6">
          <h3 className="text-[18px] font-semibold text-[#0F172A]">Quick Facts</h3>

          <div className="mt-4 grid grid-cols-2 gap-4">
            {provider.quickFacts.map((fact) => (
              <div key={fact.label} className="flex items-start gap-2.5">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#EEF4FF] text-[#2558D8]">
                  <QuickFactIcon icon={fact.icon} />
                </span>
                <div className="min-w-0">
                  <p className="text-[11px] text-[#94A3B8]">{fact.label}</p>
                  <p className="mt-1 text-[13px] font-semibold leading-[1.4] text-[#0F172A]">
                    {fact.value}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}

export default function DebtReliefDetailPage({ provider, onBack }) {
  if (!provider) {
    return null;
  }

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

      <div className="grid gap-6 min-[1320px]:grid-cols-[minmax(0,1fr)_311px] min-[1320px]:items-start">
        <div className="min-w-0 space-y-4">
          <HeroCard provider={provider} />
          <FeatureList provider={provider} />
          <ProgramSummary provider={provider} />
        </div>

        <div className="min-w-0 min-[1320px]:sticky min-[1320px]:top-[105px]">
          <RightRail provider={provider} />
        </div>
      </div>
    </div>
  );
}
