"use client";

import {
  ArrowRight,
  CarFront,
  Gauge,
  GraduationCap,
  House,
  MessageCircle,
  ShieldCheck,
  Ship,
  Star,
  Store,
} from "lucide-react";

function getCoverageOptions(provider) {
  if (provider.coverageOptions?.length) return provider.coverageOptions;

  return [
    {
      label: "Auto",
      value: "Protect your car and yourself on the road.",
      icon: CarFront,
    },
    {
      label: "Homeowners",
      value: "Protect your home and personal belongings.",
      icon: House,
    },
    {
      label: "Renters",
      value: "Affordable coverage for your apartment or rental.",
      icon: Store,
    },
    {
      label: "Motorcycle / Off-Road",
      value: "Coverage for bikes, ATVs, and more.",
      icon: Gauge,
    },
    {
      label: "Boat",
      value: "Protection for your boat and water adventures.",
      icon: Ship,
    },
    {
      label: "Commercial Auto",
      value: "Coverage for your business vehicles.",
      icon: ShieldCheck,
    },
  ];
}

function getDiscounts(provider) {
  if (provider.discountItems?.length) return provider.discountItems;

  return [
    { label: "Safe Driver", value: "Up to 25%", icon: ShieldCheck },
    { label: "Multi-Policy", value: "Up to 25%", icon: House },
    { label: "Good Student", value: "Up to 15%", icon: GraduationCap },
    { label: "Military", value: "Up to 15%", icon: Star },
    { label: "Low Mileage", value: "Up to 20%", icon: Gauge },
  ];
}

function SectionHeading({ children }) {
  return (
    <h2 className="text-[18px] font-semibold tracking-[-0.03em] text-[#111827] sm:text-[19px]">
      {children}
    </h2>
  );
}

export default function CoverageSummary({ provider }) {
  const coverageOptions = getCoverageOptions(provider);
  const discounts = getDiscounts(provider);

  return (
    <section className="space-y-4">
      <div>
        <SectionHeading>Coverage Options</SectionHeading>
        <div className="mt-3 rounded-[24px] border border-[#E3EBF7] bg-white p-4 shadow-[0_18px_52px_rgba(86,123,255,0.05)]">
          <div className="grid gap-2.5 sm:grid-cols-2 xl:grid-cols-6">
            {coverageOptions.map((item) => {
              const Icon = item.icon;

              return (
                <div
                  key={`${provider.id}-${item.label}`}
                  className="rounded-[16px] border border-[#EEF2F8] bg-white px-3 py-3.5 text-center"
                >
                  <span className="mx-auto flex h-9 w-9 items-center justify-center text-[#2558D8]">
                    <Icon size={24} strokeWidth={1.9} />
                  </span>
                  <p className="mt-2 text-[13px] font-semibold text-[#101828]">
                    {item.label}
                  </p>
                  <p className="mt-1 text-[11px] leading-[1.55] text-[#526071]">
                    {item.value}
                  </p>
                </div>
              );
            })}
          </div>

          <a
            href={provider.websiteUrl}
            target="_blank"
            rel="noreferrer"
            className="mt-3 inline-flex w-full items-center justify-center gap-1.5 text-[14px] font-semibold text-[#2558D8] transition hover:text-[#1F54D4]"
          >
            View all coverage options
            <ArrowRight size={15} />
          </a>
        </div>
      </div>

      <div>
        <SectionHeading>Discounts You Could Get</SectionHeading>
        <div className="mt-3 rounded-[24px] border border-[#E3EBF7] bg-white p-4 shadow-[0_18px_52px_rgba(86,123,255,0.05)]">
          <div className="flex flex-wrap items-center gap-2.5 xl:flex-nowrap">
            {discounts.map((item) => {
              const Icon = item.icon;

              return (
                <div
                  key={`${provider.id}-${item.label}`}
                  className="flex w-[104px] shrink-0 items-center gap-2.5 rounded-[16px] border border-[#EAF2EC] bg-[#FBFEFC] px-3 py-3 min-[1320px]:w-[118px]"
                >
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#EAF8EF] text-[#46A66D]">
                    <Icon size={16} />
                  </span>
                  <div className="min-w-0">
                    <p className="text-[11px] font-semibold leading-[1.3] text-[#101828] min-[1320px]:text-[12px]">
                      {item.label}
                    </p>
                    <p className="mt-0.5 text-[11px] text-[#667085] min-[1320px]:text-[12px]">
                      {item.value}
                    </p>
                  </div>
                </div>
              );
            })}

            <a
              href={provider.websiteUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-[52px] items-center justify-center gap-1.5 rounded-[16px] px-3 text-[13px] font-semibold text-[#2558D8] transition hover:text-[#1F54D4] xl:ml-auto"
            >
              View all discounts
              <ArrowRight size={15} />
            </a>
          </div>
        </div>
      </div>

      <div className="flex flex-col gap-3 rounded-[20px] border border-[#D8E3FF] bg-[#EFF4FF] p-4 shadow-[0_16px_44px_rgba(86,123,255,0.08)] sm:flex-row sm:items-center sm:justify-between sm:px-5">
        <div className="flex items-center gap-3">
          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#DCE8FF] text-[#2558D8]">
            <MessageCircle size={20} />
          </span>
          <div>
            <p className="text-[15px] font-semibold text-[#0F172A] sm:text-[16px]">
              Need help choosing the right coverage?
            </p>
            <p className="mt-0.5 text-[13px] text-[#526071] sm:text-[14px]">
              Talk to a {provider.providerName} expert and get personalized recommendations.
            </p>
          </div>
        </div>

        <a
          href={provider.websiteUrl}
          target="_blank"
          rel="noreferrer"
          className="inline-flex h-[46px] shrink-0 items-center justify-center gap-2 rounded-[14px] border border-[#BFD2FF] bg-white px-6 text-[15px] font-semibold text-[#2558D8] transition hover:bg-[#F6F9FF]"
        >
          Talk to an Expert
          <ArrowRight size={16} />
        </a>
      </div>

      <p className="text-[12px] text-[#94A3B8]">
        Rates are estimates based on 2024 data and may vary based on your location and driving history.
      </p>
    </section>
  );
}
