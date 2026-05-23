"use client";

import Image from "next/image";
import {
  BadgeDollarSign,
  Coins,
  Shield,
  Smartphone,
} from "lucide-react";

function getFeatures(provider) {
  if (provider.features?.length) return provider.features;

  return [
    {
      title: "Affordable Rates",
      description: "Some of the lowest average rates in the industry.",
      icon: BadgeDollarSign,
    },
    {
      title: "High Satisfaction",
      description: "High customer satisfaction and claims experience.",
      icon: Shield,
    },
    {
      title: "Easy & Fast",
      description: "Quick quotes, easy online process, and mobile app.",
      icon: Smartphone,
    },
    {
      title: "Great Discounts",
      description: "Multiple discount opportunities to help you save more.",
      icon: Coins,
    },
  ];
}

export default function FeatureList({ provider }) {
  const features = getFeatures(provider);

  return (
    <section className="rounded-[24px] border border-[#E3EBF7] bg-white px-5 py-5 shadow-[0_18px_52px_rgba(86,123,255,0.05)] sm:px-6">
      <div className="flex items-center gap-3">
        <Image
          src="/iconansi.svg"
          alt="ANSI"
          width={28}
          height={28}
          className="h-7 w-7 object-contain"
          priority={false}
        />
        <h2 className="text-[20px] font-semibold tracking-[-0.03em] text-[#111827] sm:text-[22px]">
          Why ANSI Recommends {provider.providerName}
        </h2>
      </div>

      <div className="mt-5 grid gap-3 md:grid-cols-2 xl:grid-cols-4">
        {features.map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={`${provider.id}-${item.title}`}
              className="flex h-full gap-3 rounded-[18px] border border-[#EEF2F8] bg-[#FCFDFF] px-4 py-4"
            >
              <span className="mt-0.5 flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#EEF4FF] text-[#2558D8]">
                <Icon size={18} />
              </span>
              <div className="min-w-0">
                <p className="text-[14px] font-semibold text-[#101828] sm:text-[15px]">
                  {item.title}
                </p>
                <p className="mt-1 text-[12px] leading-[1.7] text-[#526071] sm:text-[13px]">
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
