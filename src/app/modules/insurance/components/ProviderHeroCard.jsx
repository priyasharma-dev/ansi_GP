"use client";

import Image from "next/image";
import { BadgeCheck, Headphones, ShieldCheck } from "lucide-react";

import InsuranceProviderBrand from "./InsuranceProviderBrand";

const DEFAULT_TRUST_BADGES = [
  { label: "A++ AM Best Rating", icon: ShieldCheck },
  { label: "Licensed in all 50 states", icon: BadgeCheck },
  { label: "24/7 Customer Support", icon: Headphones },
];

function StarRow({ rating = 4.4, size = 18, className = "" }) {
  return (
    <div className={`flex items-center gap-0.5 ${className}`}>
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

function TrustPill({ label, icon: Icon }) {
  return (
    <div className="inline-flex items-center gap-2 rounded-full border border-[#E4ECF8] bg-white px-4 py-2 text-[#475467] shadow-[0_8px_24px_rgba(15,23,42,0.03)]">
      <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#EEF4FF] text-[#2558D8]">
        <Icon size={11} strokeWidth={2.2} />
      </span>
      <span className="text-[12px] font-medium sm:text-[13px]">{label}</span>
    </div>
  );
}

function HeroIllustration({ provider }) {
  return (
    <div className="relative flex min-h-[180px] items-center justify-center lg:min-h-[220px]">
      <div className="absolute h-[180px] w-[180px] rounded-full bg-[#ECF2FF] sm:h-[210px] sm:w-[210px]" />
      <div className="absolute h-[220px] w-[220px] rounded-full bg-[radial-gradient(circle_at_center,rgba(87,127,255,0.18),rgba(87,127,255,0)_72%)] blur-[10px]" />
      <Image
        src="/detail.png"
        alt={provider.providerName}
        width={276}
        height={276}
        priority
        className="relative z-10 h-auto w-[180px] object-contain sm:w-[210px] lg:w-[240px]"
      />
    </div>
  );
}

export default function ProviderHeroCard({ provider }) {
  const trustBadges = provider.trustBadges?.length
    ? provider.trustBadges.map((item, index) => ({
        label: item.label,
        icon: DEFAULT_TRUST_BADGES[index]?.icon || ShieldCheck,
      }))
    : DEFAULT_TRUST_BADGES;
  const detailLabel =
    provider.id === "insurance-geico" ? "Best Overall" : provider.label;
  const detailSummary =
    provider.id === "insurance-geico"
      ? "GEICO offers affordable rates, a smooth digital experience, and reliable coverage options trusted by millions of drivers."
      : provider.detailSummary;

  return (
    <section className="relative overflow-hidden rounded-[24px] border border-[#E3EBF7] bg-white px-5 py-5 shadow-[0_20px_56px_rgba(86,123,255,0.06)] sm:px-6 sm:py-6 lg:px-7">
      <div className="pointer-events-none absolute -right-16 top-1/2 h-[260px] w-[260px] -translate-y-1/2 rounded-full bg-[radial-gradient(circle_at_center,rgba(87,127,255,0.16),rgba(87,127,255,0)_72%)] blur-2xl" />

      <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_250px] lg:items-center xl:grid-cols-[minmax(0,1fr)_290px]">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-3">
            <InsuranceProviderBrand provider={provider} className="sm:text-[48px]" />
            <div className="inline-flex items-center rounded-full bg-[#ECF2FF] px-4 py-2 text-[15px] font-semibold text-[#2558D8]">
              {detailLabel}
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
            {detailSummary}
          </p>
        </div>

        <HeroIllustration provider={provider} />
      </div>

      <div className="mt-4 flex flex-wrap gap-2.5">
        {trustBadges.map((badge) => (
          <TrustPill key={badge.label} label={badge.label} icon={badge.icon} />
        ))}
      </div>
    </section>
  );
}
