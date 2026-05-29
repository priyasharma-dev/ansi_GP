"use client";

import { useMemo, useState } from "react";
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
import Image from "next/image";
import { useRouter } from "next/navigation";

import InsuranceProviderBrand from "./InsuranceProviderBrand";
import InsuranceQuickComparisonSection from "./InsuranceQuickComparisonSection";
import { PhoneCallModal } from "./ProsConsSection";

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

function getActiveOptionLabels(options = [], query = "") {
  const matched = options.find((option) => matchesPrompt(option, query));
  return matched ? [matched.label] : [];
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

function getPhoneNumber(provider) {
  return typeof provider?.phoneNumber === "string" && provider.phoneNumber.trim()
    ? provider.phoneNumber.trim()
    : null;
}

function TopPickCard({ provider, isSelected, onSelect, onOpenCallModal }) {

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
      className={`relative mt-4 grid w-full cursor-pointer gap-4 overflow-hidden rounded-[18px] border px-4 pb-5 pt-5 text-left shadow-[0_18px_44px_rgba(68,110,255,0.08)] outline-none transition focus-visible:ring-2 focus-visible:ring-[#4D7BFF] sm:gap-5 sm:rounded-[20px] sm:px-6 sm:pb-6 sm:pt-6 lg:grid-cols-[230px_1fr_1.08fr_228px] lg:items-center lg:px-7 ${
        isSelected
          ? "border-[#4D7BFF] ring-1 ring-[#4D7BFF] bg-[#F0F8FF] "
          : "border-[#D8E3FF] hover:border-[#91B2FF] bg-white"
      }`}
    >
      <div className="absolute left-0 top-0 flex h-9 items-center overflow-hidden rounded-br-[18px] rounded-tl-[18px] bg-[#215CFF] pl-3.5 pr-4.5 text-[12px] font-semibold text-white shadow-[0_12px_28px_rgba(33,92,255,0.22)] sm:h-10 sm:rounded-br-[20px] sm:rounded-tl-[20px] sm:pl-4 sm:pr-5 sm:text-[13px]">
        <Star size={13} className="mr-2 fill-current sm:h-[14px] sm:w-[14px]" />
        <span>Top Pick</span>
        <span className="absolute -right-3 top-0 h-full w-6 skew-x-[-24deg] bg-[#215CFF]" />
      </div>

      <div className="pt-6 sm:pt-7 lg:border-r lg:border-[#E6EDFA] lg:pr-6">
        <InsuranceProviderBrand provider={provider} className="text-[28px] sm:text-[34px] lg:text-[40px]" />
        <div className="mt-4 inline-flex rounded-full bg-[#EEF3FF] px-4 py-1 text-[12px] font-semibold text-[#3267EB]">
          {provider.label}
        </div>
      </div>

      <div className="lg:border-r lg:border-[#E6EDFA] lg:px-6">
        <div className="flex items-end gap-2">
          <span className="text-[44px] font-semibold leading-none tracking-[-0.06em] text-[#101828] sm:text-[50px] lg:text-[56px]">
            {provider.priceValue}
          </span>
          <span className="pb-1.5 text-[16px] text-[#667085] sm:pb-2 sm:text-[18px] lg:text-[20px]">{provider.priceSuffix}</span>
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
            <div key={item} className="flex items-start gap-2.5 text-xs leading-[1.5] text-[#526071]">
              <span className="mt-[1px] flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[#EEF3FF] text-[#3267EB]">
                <Check size={11} strokeWidth={2.7} />
              </span>
              <span>{item}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="lg:border-l lg:border-[#E6EDFA] lg:pl-6">
        <button
          type="button"
          onClick={(event) => {
            event.stopPropagation();
            onOpenCallModal?.(provider);
          }}
          className="inline-flex h-[52px] w-full items-center justify-center gap-2 rounded-[12px] bg-[#215CFF] px-4 text-[16px] font-semibold text-white shadow-[0_16px_30px_rgba(33,92,255,0.24)] transition hover:bg-[#1A52EA] sm:h-[58px] sm:rounded-[14px] sm:text-[17px] lg:h-[64px] lg:text-[18px]"
        >
          <Phone size={17} className="sm:h-[18px] sm:w-[18px]" />
          Call Now
        </button>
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
      className={`flex h-full min-h-[248px] flex-col items-start rounded-[18px] border bg-white px-5 py-4 text-left shadow-[0_10px_24px_rgba(15,23,42,0.04)] transition sm:min-h-[272px] sm:rounded-[20px] sm:px-6 sm:py-5 ${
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
        <span className="text-[30px] font-semibold leading-none tracking-[-0.05em] text-[#101828] sm:text-[34px]">
          {provider.priceValue}
        </span>
        <span className="pb-1 text-[15px] text-[#667085] sm:pb-1.5 sm:text-[17px]">{provider.priceSuffix}</span>
      </div>
      <p className="mt-3 text-[14px] leading-[1.55] text-[#526071]">
        {provider.shortDescription}
      </p>
      <span className="mt-auto inline-flex items-center gap-1.5 pt-5 text-[14px] font-semibold text-[#3267EB] sm:pt-6">
        View Details
        <ArrowRight size={15} />
      </span>
    </button>
  );
}

function AudienceChips({ options, query, selectedLabels = [], onOptionClick }) {
  return (
    <section className="rounded-[28px] border border-[#E3EAF5] bg-[#F4F7FC] px-5 py-5 shadow-[0_10px_24px_rgba(15,23,42,0.03)] sm:px-6 sm:py-6">
      
      {/* Header */}
      <div className="flex items-center gap-2">
    <Image
  src="/iconansi.png"
  alt="ANSI Icon"
  width={20}
  height={20}
  className="h-5 w-5"
/>
        <span className="text-[15px] font-semibold tracking-[-0.02em] text-[#101828] sm:text-[16px]">
          Which best describes you?
        </span>
      </div>

      {/* Chips */}
      <div className="mt-5 flex flex-wrap gap-3">
        {options.map((option) => {
          const isActive = selectedLabels.length
            ? selectedLabels.includes(option.label)
            : matchesPrompt(option, query);

          return (
            <button
              key={option.label}
              type="button"
              aria-pressed={isActive}
              onClick={() => onOptionClick?.(option)}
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
  renderOtherProvidersSection = null,
}) {
  const router = useRouter();
  const topPick = content.sponsoredTopPick;
  const otherProviders = content.sponsoredOtherProviders || [];
  const [activeAudiencePrompt, setActiveAudiencePrompt] = useState(null);
  const [callModalProvider, setCallModalProvider] = useState(null);
  const activeAudienceLabels = useMemo(
    () =>
      activeAudiencePrompt
        ? [activeAudiencePrompt]
        : getActiveOptionLabels(content.sponsoredAudienceOptions || [], query),
    [activeAudiencePrompt, content.sponsoredAudienceOptions, query]
  );

  const handleAudienceChipClick = (option) => {
    const prompt = option?.prompt || option?.label;

    if (!prompt) return;

    setActiveAudiencePrompt(option.label);

    if (onSearch) {
      onSearch(prompt);
      return;
    }

    router.push(`/?q=${encodeURIComponent(prompt)}`);
  };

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
          onOpenCallModal={setCallModalProvider}
        />
      </section>

      <section className="py-5">
        <h3 className="text-[20px] font-semibold tracking-[-0.03em] text-[#1D2433]">
          Other Top Providers
        </h3>
        {renderOtherProvidersSection ? (
          renderOtherProvidersSection({
            otherProviders,
            selectedProviderId,
            onSelectProvider,
          })
        ) : (
          <div className="mt-4 grid min-w-0 auto-cols-[minmax(272px,82vw)] grid-flow-col gap-4 overflow-x-auto overflow-y-hidden pb-2 scrollbar-none md:grid-flow-row md:auto-cols-auto md:grid-cols-2 md:overflow-visible md:pb-0 xl:grid-cols-4">
            {otherProviders.map((provider) => (
              <SecondaryProviderCard
                key={provider.id}
                provider={provider}
                isSelected={selectedProviderId === provider.id}
                onSelect={onSelectProvider}
              />
            ))}
          </div>
        )}
      </section>

      <AudienceChips
        options={content.sponsoredAudienceOptions || []}
        query={query}
        selectedLabels={activeAudienceLabels}
        onOptionClick={handleAudienceChipClick}
      />

      <InsuranceQuickComparisonSection
        rows={content.comparisonRows || []}
        query={query}
        category="insurance"
      />

      <PhoneCallModal
        isOpen={Boolean(callModalProvider)}
        phoneNumber={getPhoneNumber(callModalProvider)}
        phoneHref={getPhoneHref(callModalProvider || {})}
        providerName={callModalProvider?.providerName}
        availabilityText={callModalProvider?.phoneHours || "Available 7 AM – 10 PM (EST)"}
        onClose={() => setCallModalProvider(null)}
      />
    </div>
  );
}
