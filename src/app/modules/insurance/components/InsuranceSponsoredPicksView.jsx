"use client";

import {
  ArrowRight,
  BadgeDollarSign,
  Check,
  Clock3,
  Phone,
  ShieldCheck,
  Star,
  UserRound,
  Users,
  Waypoints,
  Search,
} from "lucide-react";

import InsuranceProviderBrand from "./InsuranceProviderBrand";
import InsuranceQuickComparisonSection from "./InsuranceQuickComparisonSection";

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

function AudienceChipIcon({ icon }) {
  const iconProps = { size: 14, strokeWidth: 2.2 };

  if (icon === "driver") return <UserRound {...iconProps} />;
  if (icon === "existing") return <ShieldCheck {...iconProps} />;
  if (icon === "price") return <BadgeDollarSign {...iconProps} />;
  if (icon === "coverage") return <ShieldCheck {...iconProps} />;
  if (icon === "family") return <Users {...iconProps} />;
  if (icon === "compare") return <Search {...iconProps} />;
  if (icon === "urgent") return <Star {...iconProps} />;
  if (icon === "support") return <Waypoints {...iconProps} />;
  return <Clock3 {...iconProps} />;
}

function StatusPill({ children }) {
  return (
    <span className="inline-flex items-center rounded-full bg-[#ECFDF3] px-2 py-0.5 text-[10px] font-semibold text-[#16A34A]">
      {children}
    </span>
  );
}

function matchesPrompt(option, query) {
  const normalizedQuery = String(query || "").toLowerCase().trim();
  const prompt = String(option.prompt || option.label || "").toLowerCase().trim();
  const label = String(option.label || "").toLowerCase().trim();

  return normalizedQuery === prompt || normalizedQuery === label;
}

function getAvailabilityLabel(provider) {
  return String(provider.phoneHours || "7 AM – 10 PM (EST)").replace(/^Available\s*/i, "");
}

function getPhoneHref(provider) {
  if (typeof provider.phoneNumber !== "string" || !provider.phoneNumber.trim()) {
    return null;
  }

  const digitsOnly = provider.phoneNumber.replace(/\D/g, "");

  return digitsOnly ? `tel:${digitsOnly}` : null;
}

function TopPickCard({ provider, isSelected, onSelect }) {
  const phoneHref = getPhoneHref(provider);

  return (
    <article
      role="button"
      tabIndex={0}
      onClick={() => onSelect(provider)}
      onKeyDown={(event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          onSelect(provider);
        }
      }}
      className={`relative mt-4 grid w-full cursor-pointer gap-5 overflow-hidden rounded-[20px] border  px-5 pb-6 pt-6 text-left shadow-[0_18px_44px_rgba(68,110,255,0.08)] outline-none transition focus-visible:ring-2 focus-visible:ring-[#4D7BFF] sm:px-7 lg:grid-cols-[230px_1fr_1.08fr_228px] lg:items-center ${
        isSelected
          ? "border-[#4D7BFF] ring-1 ring-[#4D7BFF] bg-[#F0F8FF] "
          : "border-[#D8E3FF] hover:border-[#91B2FF] bg-white"
      }`}
    >
      <div className="absolute left-0 top-0 flex h-10 items-center overflow-hidden rounded-br-[20px] rounded-tl-[20px] bg-[#215CFF] pl-4 pr-5 text-[13px] font-semibold text-white shadow-[0_12px_28px_rgba(33,92,255,0.22)]">
        <Star size={14} className="mr-2 fill-current" />
        <span>Top Pick</span>
        <span className="absolute -right-3 top-0 h-full w-6 skew-x-[-24deg] bg-[#215CFF]" />
      </div>

      <div className="pt-7 lg:border-r lg:border-[#E6EDFA] lg:pr-6">
        <InsuranceProviderBrand provider={provider} className="text-[34px] sm:text-[40px]" />
        <div className="mt-4 inline-flex rounded-full bg-[#EEF3FF] px-4 py-1 text-[12px] font-semibold text-[#3267EB]">
          {provider.label}
        </div>
      </div>

      <div className="lg:border-r lg:border-[#E6EDFA] lg:px-6">
        <div className="flex items-end gap-2">
          <span className="text-[56px] font-semibold leading-none tracking-[-0.06em] text-[#101828]">
            {provider.priceValue}
          </span>
          <span className="pb-2 text-[20px] text-[#667085]">{provider.priceSuffix}</span>
        </div>
        <p className="mt-2 text-[14px] text-[#7C8798]">Estimated monthly rate</p>

        <div className="mt-4 flex flex-wrap items-center gap-2">
          <StarRow rating={Number(provider.rating)} size={18} />
          <span className="text-[13px] font-semibold text-[#475467]">
            {provider.rating}
          </span>
          <span className="text-[13px] text-[#667085]">({provider.reviews})</span>
        </div>
        <div className="mt-3">
          <StatusPill>{provider.status}</StatusPill>
        </div>
      </div>

      <div className="lg:px-6">
        <p className="text-[15px] font-semibold text-[#1D2433]">
          Why ANSI picked {provider.providerName}
        </p>
        <div className="mt-3 space-y-2">
          {provider.whyChoose.map((item) => (
            <div key={item} className="flex items-start gap-2.5 text-[13px] leading-[1.5] text-[#526071]">
              <span className="mt-[1px] flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[#EEF3FF] text-[#3267EB]">
                <Check size={11} strokeWidth={2.7} />
              </span>
              <span>{item}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="lg:border-l lg:border-[#E6EDFA] lg:pl-6">
        {phoneHref ? (
          <a
            href={phoneHref}
            onClick={(event) => event.stopPropagation()}
            className="inline-flex h-[64px] w-full items-center justify-center gap-2 rounded-[14px] bg-[#215CFF] px-4 text-[18px] font-semibold text-white shadow-[0_16px_30px_rgba(33,92,255,0.24)] transition hover:bg-[#1A52EA]"
          >
            <Phone size={18} />
            Call Now
          </a>
        ) : (
          <button
            type="button"
            disabled
            aria-disabled="true"
            className="inline-flex h-[64px] w-full items-center justify-center gap-2 rounded-[14px] bg-[#B9CCFF] px-4 text-[18px] font-semibold text-white opacity-70"
          >
            <Phone size={18} />
            Call Now
          </button>
        )}
        <p className="mt-4 text-center text-[14px] leading-[1.45] text-[#677489]">
          Available
          <br />
          {getAvailabilityLabel(provider)}
        </p>
      </div>
    </article>
  );
}

function SecondaryProviderCard({ provider, isSelected, onSelect }) {
  return (
    <button
      type="button"
      onClick={() => onSelect(provider)}
      className={`flex h-full  min-h-[272px] flex-col items-start rounded-[20px] border bg-white px-6 py-5 text-left shadow-[0_10px_24px_rgba(15,23,42,0.04)] transition ${
        isSelected
          ? "border-[#4D7BFF] ring-1 ring-[#4D7BFF]"
          : "border-[#E6ECF5] hover:border-[#BFD2FF]"
      }`}
    >
      <InsuranceProviderBrand provider={provider} className="text-[24px] sm:text-[28px]" />
      <div className="mt-4 inline-flex rounded-full bg-[#EEF3FF] px-3 py-1 text-[11px] font-semibold text-[#3267EB]">
        {provider.label}
      </div>
      <div className="mt-5 flex items-end gap-1.5">
        <span className="text-[34px] font-semibold leading-none tracking-[-0.05em] text-[#101828]">
          {provider.priceValue}
        </span>
        <span className="pb-1.5 text-[17px] text-[#667085]">{provider.priceSuffix}</span>
      </div>
      <p className="mt-3 text-[14px] leading-[1.55] text-[#526071]">
        {provider.shortDescription}
      </p>
      <span className="mt-auto inline-flex items-center gap-1.5 pt-6 text-[14px] font-semibold text-[#3267EB]">
        View Details
        <ArrowRight size={15} />
      </span>
    </button>
  );
}

function AudienceChips({ options, query, onSearch }) {
  return (
    <section className="rounded-[28px] border border-[#E3EAF5] bg-[#F4F7FC] px-5 py-5 shadow-[0_10px_24px_rgba(15,23,42,0.03)] sm:px-6 sm:py-6">
      
      {/* Header */}
      <div className="flex items-center gap-2">
        <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#EEF3FF] text-[#3267EB]">
          <Users size={16} />
        </span>
        <span className="text-[15px] font-semibold tracking-[-0.02em] text-[#101828] sm:text-[16px]">
          Which best describes you?
        </span>
      </div>

      {/* Chips */}
      <div className="mt-5 flex flex-wrap gap-3">
        {options.map((option) => {
          const isActive = matchesPrompt(option, query);

          return (
            <button
              key={option.label}
              type="button"
              aria-pressed={isActive}
              onClick={() => onSearch?.(option.prompt || option.label)}
              className={`inline-flex min-h-[44px] w-fit shrink-0 items-center justify-center whitespace-nowrap gap-2 rounded-full border px-4 py-3 text-[13px] font-medium transition-all duration-150 ${
                isActive
                  ? "border-[#97B7FF] bg-[#ECF3FF] text-[#0B57D0] shadow-[0_0_0_2px_rgba(37,99,235,0.08)]"
                  : "border-[#D4DDF0] bg-white text-[#2563EB] hover:border-[#BCD0F7] hover:bg-[#F9FBFF]"
              }`}
            >
              <span className="shrink-0">
                <AudienceChipIcon icon={option.icon} />
              </span>
              <span className="whitespace-nowrap leading-none">{option.label}</span>
            </button>
          );
        })}
      </div>
    </section>
  );
}

export default function InsuranceSponsoredPicksView({
  content,
  query,
  onSearch,
  onSelectProvider,
  selectedProviderId,
}) {
  const topPick = content.sponsoredTopPick;
  const otherProviders = content.sponsoredOtherProviders || [];

  return (
    <div className="w-full min-w-0">
      <section>
        <h2 className="text-[20px] font-semibold tracking-[-0.03em] text-[#1D2433]">
          Top Pick by ANSI
        </h2>
        <TopPickCard
          provider={topPick}
          isSelected={selectedProviderId === topPick?.id}
          onSelect={onSelectProvider}
        />
      </section>

      <section className="py-5">
        <h3 className="text-[20px] font-semibold tracking-[-0.03em] text-[#1D2433]">
          Other Top Providers
        </h3>
        <div className="mt-4 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {otherProviders.map((provider) => (
            <SecondaryProviderCard
              key={provider.id}
              provider={provider}
              isSelected={selectedProviderId === provider.id}
              onSelect={onSelectProvider}
            />
          ))}
        </div>
      </section>

      <AudienceChips
        options={content.sponsoredAudienceOptions || []}
        query={query}
        onSearch={onSearch}
      />

      <InsuranceQuickComparisonSection
        rows={content.comparisonRows || []}
        query={query}
        category="insurance"
      />
    </div>
  );
}
