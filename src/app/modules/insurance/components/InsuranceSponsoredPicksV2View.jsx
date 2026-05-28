"use client";

import { useEffect, useState } from "react";
import {
  ArrowRight,
  BadgeCheck,
  BadgeDollarSign,
  Check,
  CircleDollarSign,
  Clock3,
  Handshake,
  Phone,
  Search,
  ShieldCheck,
  Star,
  UserRound,
  Users,
  Waypoints,
  Zap,
} from "lucide-react";
import { useRouter } from "next/navigation";

import { InsuranceDefaultDetailPanel } from "./InsuranceDetailsPanel";
import InsuranceProviderBrand from "./InsuranceProviderBrand";
import InsuranceQuickComparisonSection from "./InsuranceQuickComparisonSection";
import { getInsuranceDetailUrl } from "../routing/variation";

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
  const iconProps = { size: 14, strokeWidth: 2.15 };

  if (icon === "driver") return <UserRound {...iconProps} />;
  if (icon === "existing") return <ShieldCheck {...iconProps} />;
  if (icon === "price") return <BadgeDollarSign {...iconProps} />;
  if (icon === "coverage") return <Users {...iconProps} />;
  if (icon === "compare") return <Search {...iconProps} />;
  if (icon === "urgent") return <Clock3 {...iconProps} />;
  if (icon === "support") return <Waypoints {...iconProps} />;
  return <Star {...iconProps} />;
}

function WhyReasonIcon({ title }) {
  if (title === "Affordable Rates") return CircleDollarSign;
  if (title === "High Satisfaction") return BadgeCheck;
  if (title === "Great Discounts") return Zap;
  if (title === "Trusted Support") return Handshake;

  return ShieldCheck;
}

function getPhoneHref(provider) {
  if (typeof provider?.phoneNumber !== "string" || !provider.phoneNumber.trim()) {
    return null;
  }

  const digitsOnly = provider.phoneNumber.replace(/\D/g, "");

  return digitsOnly ? `tel:${digitsOnly}` : null;
}

function matchesPrompt(option, query) {
  const normalizedQuery = String(query || "").toLowerCase().trim();
  const prompt = String(option.prompt || option.label || "").toLowerCase().trim();
  const label = String(option.label || "").toLowerCase().trim();

  return normalizedQuery === prompt || normalizedQuery === label;
}

function StatusPill({ children }) {
  return (
    <span className="inline-flex items-center rounded-full bg-[#ECFDF3] px-2 py-0.5 text-[10px] font-semibold text-[#16A34A]">
      {children}
    </span>
  );
}

function SponsoredTopPickCard({ provider, isSelected, onSelect }) {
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
      className={`grid w-full cursor-pointer gap-4 rounded-[20px] border bg-white px-5 py-5 text-left shadow-[0_12px_28px_rgba(15,23,42,0.04)] outline-none transition focus-visible:ring-2 focus-visible:ring-[#4D7BFF] md:px-6 lg:grid-cols-[240px_1fr_1.2fr_220px] lg:items-center ${
        isSelected
          ? "border-[#4D7BFF] ring-1 ring-[#4D7BFF]"
          : "border-[#DCE5F2] hover:border-[#BFD3FF]"
      }`}
    >
      <div className="lg:pr-6 lg:border-r lg:border-[#E9EFF8]">
        <InsuranceProviderBrand provider={provider} className="text-[32px] sm:text-[38px]" />
        <div className="mt-5 flex flex-wrap items-center gap-2">
          <span className="inline-flex rounded-full bg-[#EEF4FF] px-3 py-1 text-[12px] font-semibold text-[#2563EB]">
            {provider.label}
          </span>
          <span className="inline-flex items-center gap-1 rounded-full bg-[#ECFDF3] px-3 py-1 text-[12px] font-semibold text-[#16A34A]">
            <ShieldCheck size={13} />
            Top Pick
          </span>
        </div>
        <div className="mt-5 flex flex-wrap items-center gap-2.5 text-[13px] text-[#667085]">
          <span className="font-semibold text-[#101828]">{provider.rating}</span>
          <StarRow rating={parseFloat(provider.rating || "4.4")} size={17} />
          <span>({provider.reviews})</span>
          <StatusPill>{provider.status}</StatusPill>
        </div>
      </div>

      <div className="lg:px-6 lg:border-r lg:border-[#E9EFF8]">
        <div className="flex items-end gap-1.5">
          <p className="text-[54px] font-semibold leading-none tracking-[-0.06em] text-[#101828]">
            {provider.priceValue}
          </p>
          <p className="pb-[7px] text-[22px] text-[#667085]">{provider.priceSuffix}</p>
        </div>
        <p className="mt-2 text-[14px] text-[#7C8798]">Estimated monthly rate</p>
        <p className="mt-4 text-[14px] leading-[1.6] text-[#526071]">
          {provider.subtitle}
        </p>
      </div>

      <div className="lg:px-6 lg:border-r lg:border-[#E9EFF8]">
        <h3 className="text-[15px] font-semibold text-[#101828]">
          Why ANSI picked {provider.providerName}
        </h3>
        <div className="mt-3 space-y-2.5">
          {provider.whyChoose.map((item) => (
            <div key={item} className="flex items-start gap-2.5 text-[13px] leading-[1.55] text-[#526071]">
              <span className="mt-[1px] flex h-4 w-4 shrink-0 items-center justify-center text-[#2563EB]">
                <Check size={15} strokeWidth={2.7} />
              </span>
              <span>{item}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="lg:pl-6">
        {phoneHref ? (
          <a
            href={phoneHref}
            onClick={(event) => event.stopPropagation()}
            className="inline-flex h-[50px] w-full items-center justify-center gap-2 rounded-[12px] bg-[#215CFF] px-4 text-[18px] font-semibold text-white shadow-[0_16px_30px_rgba(33,92,255,0.20)] transition hover:bg-[#1A52EA]"
          >
            <Phone size={18} />
            Call Now
          </a>
        ) : (
          <button
            type="button"
            disabled
            aria-disabled="true"
            className="inline-flex h-[50px] w-full items-center justify-center gap-2 rounded-[12px] bg-[#B9CCFF] px-4 text-[18px] font-semibold text-white opacity-70"
          >
            <Phone size={18} />
            Call Now
          </button>
        )}
        <p className="mt-4 text-center text-[14px] leading-[1.45] text-[#677489]">
          {provider.phoneHours || "Available 7 AM – 10 PM (EST)"}
        </p>
      </div>
    </article>
  );
}

function ProviderRowCard({ provider, isSelected, onSelect, onViewDetails }) {
  const highlightItems = (provider.coverageHighlights || provider.highlights || []).slice(0, 3);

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
      className={`grid w-full cursor-pointer gap-4 rounded-[18px] border bg-white px-5 py-4 text-left shadow-[0_8px_22px_rgba(15,23,42,0.03)] outline-none transition focus-visible:ring-2 focus-visible:ring-[#4D7BFF] lg:grid-cols-[250px_minmax(0,1.25fr)_120px_1.1fr_120px_150px] lg:items-center ${
        isSelected
          ? "border-[#4D7BFF] ring-1 ring-[#4D7BFF]"
          : "border-[#E6ECF5] hover:border-[#C6D7FF]"
      }`}
    >
      <div className="min-w-0 lg:pr-5">
        <InsuranceProviderBrand provider={provider} className="text-[24px] sm:text-[28px]" />
        <span className="mt-3 inline-flex rounded-full bg-[#EEF4FF] px-3 py-1 text-[11px] font-semibold text-[#2563EB]">
          {provider.label}
        </span>
      </div>

      <p className="text-[14px] leading-[1.6] text-[#526071]">{provider.shortDescription}</p>

      <div className="lg:pl-2">
        <div className="flex items-end gap-1">
          <span className="text-[36px] font-semibold leading-none tracking-[-0.05em] text-[#101828]">
            {provider.priceValue}
          </span>
          <span className="pb-[5px] text-[18px] text-[#667085]">{provider.priceSuffix}</span>
        </div>
        <p className="mt-1 text-[13px] text-[#7C8798]">Est. monthly rate</p>
      </div>

      <div className="space-y-2">
        {highlightItems.map((item) => (
          <div key={item} className="flex items-start gap-2 text-[13px] leading-[1.45] text-[#526071]">
            <span className="mt-[1px] flex h-4 w-4 shrink-0 items-center justify-center text-[#2563EB]">
              <Check size={14} strokeWidth={2.7} />
            </span>
            <span>{item}</span>
          </div>
        ))}
      </div>

      <div>
        <span className="text-[28px] font-semibold leading-none tracking-[-0.04em] text-[#101828]">
          {provider.rating}
        </span>
        <div className="mt-2 flex items-center gap-2">
          <StarRow rating={parseFloat(provider.rating || "4.4")} size={15} />
          <span className="text-[12px] text-[#667085]">({provider.reviews})</span>
        </div>
      </div>

      <div className="flex lg:justify-end">
        <button
          type="button"
          onClick={(event) => {
            event.stopPropagation();
            onViewDetails(provider);
          }}
          className="inline-flex h-[42px] min-w-[146px] items-center justify-center gap-2 rounded-[10px] border border-[#BFD2FF] bg-white px-4 text-[15px] font-semibold text-[#2563EB] transition hover:bg-[#F8FBFF]"
        >
          View Details
          <ArrowRight size={15} />
        </button>
      </div>
    </article>
  );
}

function AudienceChips({ options, query, onSearch }) {
  return (
    <section className="rounded-[24px] border border-[#E3EAF5] bg-[#F4F7FC] px-5 py-4 shadow-[0_10px_24px_rgba(15,23,42,0.03)] sm:px-6">
      <div className="flex items-center gap-3">
        <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#EEF3FF] text-[#3267EB]">
          <Users size={16} />
        </span>
        <span className="text-[16px] font-semibold tracking-[-0.02em] text-[#101828]">
          Which best describes you?
        </span>
      </div>

      <div className="mt-4 flex flex-wrap gap-3">
        {options.map((option) => {
          const isActive = matchesPrompt(option, query);

          return (
            <button
              key={option.label}
              type="button"
              aria-pressed={isActive}
              onClick={() => onSearch?.(option.prompt || option.label)}
              className={`inline-flex min-h-[40px] items-center justify-center gap-2 rounded-full border px-4 py-2.5 text-[13px] font-medium transition ${
                isActive
                  ? "border-[#97B7FF] bg-[#ECF3FF] text-[#0B57D0] shadow-[0_0_0_2px_rgba(37,99,235,0.08)]"
                  : "border-[#D4DDF0] bg-white text-[#2563EB] hover:border-[#BCD0F7] hover:bg-[#F9FBFF]"
              }`}
            >
              <AudienceChipIcon icon={option.icon} />
              <span className="whitespace-nowrap leading-none">{option.label}</span>
            </button>
          );
        })}
      </div>
    </section>
  );
}

function WhyAnsiPickedCompact({ reasons = [] }) {
  return (
    <section className="mt-10 rounded-[24px] border border-[#E6EBF2] bg-white px-5 py-5 shadow-[0_8px_24px_rgba(15,23,42,0.03)] sm:px-6">
      <h3 className="text-[22px] font-semibold tracking-[-0.03em] text-[#111827]">
        Why ANSI picked these providers
      </h3>

      <div className="mt-6 grid gap-6 md:grid-cols-2">
        {reasons.map((reason) => {
          const Icon = WhyReasonIcon(reason.title);

          return (
            <div key={reason.title} className="flex items-start gap-4">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#EEF4FF] text-[#2563EB]">
                <Icon size={22} strokeWidth={2.1} />
              </div>
              <div className="min-w-0">
                <h4 className="text-[16px] font-semibold leading-6 text-[#111827]">
                  {reason.title}
                </h4>
                <p className="mt-1 text-[14px] leading-6 text-[#4B5563]">
                  {reason.body}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

export default function InsuranceSponsoredPicksV2View({
  content,
  query,
  onSearch,
}) {
  const router = useRouter();
  const topPick = content.sponsoredTopPick;
  const otherProviders = content.sponsoredOtherProviders || [];
  const [selectedProvider, setSelectedProvider] = useState(topPick);

  useEffect(() => {
    setSelectedProvider(topPick);
  }, [topPick?.id]);

  if (!topPick) {
    return null;
  }

  const activeProvider = selectedProvider || topPick;

  return (
    <div className="w-full min-w-0">
      <div className="grid gap-8 min-[1320px]:grid-cols-[minmax(0,1fr)_392px] min-[1320px]:items-start">
        <div className="min-w-0">
          <section>
            <h2 className="text-[22px] font-semibold tracking-[-0.03em] text-[#1D2433]">
              Top Pick by ANSI
            </h2>
            <div className="mt-3">
              <SponsoredTopPickCard
                provider={topPick}
                isSelected={activeProvider?.id === topPick.id}
                onSelect={setSelectedProvider}
              />
            </div>
          </section>

          <section className="mt-5">
            <h3 className="text-[22px] font-semibold tracking-[-0.03em] text-[#1D2433]">
              Other Top Providers
            </h3>
            <div className="mt-4 space-y-3">
              {otherProviders.map((provider) => (
                <ProviderRowCard
                  key={provider.id}
                  provider={provider}
                  isSelected={activeProvider?.id === provider.id}
                  onSelect={setSelectedProvider}
                  onViewDetails={(product) =>
                    router.push(getInsuranceDetailUrl(query, product.id))
                  }
                />
              ))}
            </div>
          </section>

          <div className="mt-6">
            <AudienceChips
              options={content.sponsoredAudienceOptions || []}
              query={query}
              onSearch={onSearch}
            />
          </div>

          <div className="mt-10 grid gap-10 xl:grid-cols-[minmax(0,1.55fr)_minmax(320px,1fr)] xl:items-start">
            <div className="[&>section]:mt-0">
              <InsuranceQuickComparisonSection rows={content.comparisonRows || []} />
            </div>
            <div className="xl:pt-[52px]">
              <WhyAnsiPickedCompact reasons={content.ansiReasons || []} />
            </div>
          </div>
        </div>

        <div className="min-w-0 min-[1320px]:sticky min-[1320px]:top-[105px]">
          <InsuranceDefaultDetailPanel
            selectedProduct={activeProvider}
            onClose={() => setSelectedProvider(topPick)}
            onViewFullDetails={() =>
              router.push(getInsuranceDetailUrl(query, activeProvider.id))
            }
          />
        </div>
      </div>
    </div>
  );
}
