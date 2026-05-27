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
    <section className="rounded-[24px] border border-[#E3EBF7] bg-white px-5 py-4 shadow-[0_18px_52px_rgba(86,123,255,0.05)] sm:px-6 sm:py-5">
      <div className="flex items-center gap-3">
        <Image
          src="/iconansi.svg"
          alt="ANSI"
          width={28}
          height={28}
          className="h-7 w-7 object-contain"
          priority={false}
        />
        <h2 className="text-[18px] font-semibold tracking-[-0.03em] text-[#111827] sm:text-[19px]">
          Why ANSI Recommends {provider.providerName}
        </h2>
      </div>

      <div className="mt-4 grid gap-x-3 gap-y-2 md:grid-cols-2 xl:grid-cols-4">
        {features.map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={`${provider.id}-${item.title}`}
              className="flex h-full items-start gap-3 rounded-[16px] px-2 py-2"
            >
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
