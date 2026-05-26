"use client";

import { BadgeCheck, CircleDollarSign, Handshake, ShieldCheck, Zap } from "lucide-react";

const ICONS = {
  "Affordable Rates": CircleDollarSign,
  "High Satisfaction": BadgeCheck,
  "Great Discounts": Zap,
  "Trusted Support": Handshake,
};

export default function WhyAnsiPickedSection({ reasons = [] }) {
  return (
    <section className="mt-10">
      <h3 className="text-[22px] font-semibold text-[#111827]">
        Why ANSI picked these providers
      </h3>

      <div className="mt-8 grid gap-8 md:grid-cols-2 xl:grid-cols-4">
        {reasons.map((reason) => {
          const Icon = ICONS[reason.title] || ShieldCheck;

          return (
            <div key={reason.title} className="flex items-start gap-5">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-blue-100 text-blue-700">
                <Icon size={24} strokeWidth={2.2} />
              </div>

              <div className="min-w-0">
                <h4 className="text-base font-semibold leading-6 text-[#111827]">
                  {reason.title}
                </h4>
                <p className="mt-1 text-sm leading-7 text-[#4B5563]">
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