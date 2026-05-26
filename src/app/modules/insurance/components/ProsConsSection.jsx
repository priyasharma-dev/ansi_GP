"use client";

import {
  BadgeCheck,
  Coins,
  MessageCircle,
  Phone,
  Shield,
  Timer,
} from "lucide-react";

function StarRow({ rating = 4.4, size = 14 }) {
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

function ReviewBadgeRow({ rating = 4 }) {
  return (
    <div className="flex items-center gap-1">
      {Array.from({ length: 5 }).map((_, index) => (
        <span
          key={index}
          className={`flex h-[12px] w-[12px] items-center justify-center rounded-[2px] text-[8px] ${
            index < rating ? "bg-[#23B26D] text-white" : "bg-[#DCEEE6] text-[#23B26D]"
          }`}
        >
          ★
        </span>
      ))}
    </div>
  );
}

function getPhoneNumber(provider) {
  return provider.phoneNumber || "(800) 947-8282";
}

function getPhoneHref(provider) {
  return `tel:${getPhoneNumber(provider).replace(/\D/g, "")}`;
}

function getQuickFactValue(provider, labelMatcher, fallback) {
  const match = provider.quickFacts?.find((fact) => labelMatcher(fact.label));
  return match?.value || fallback;
}

function ReviewsPanel({ provider }) {
  const reviews = provider.customerReviews || [
    {
      name: "Michelle R.",
      rating: 4,
      date: "2 days ago",
      text: "Easy to get a quote and great rates. The app makes managing my policy so convenient!",
    },
    {
      name: "James T.",
      rating: 5,
      date: "1 week ago",
      text: "Excellent customer service and fast claims process. Highly recommend GEICO.",
    },
    {
      name: "Sarah K.",
      rating: 4,
      date: "2 weeks ago",
      text: "Saved a lot by switching to GEICO. Very happy with the experience!",
    },
  ];

  return (
    <div className="rounded-[24px] border border-[#E3EBF7] bg-white p-5 shadow-[0_18px_52px_rgba(86,123,255,0.05)] sm:p-6">
      <h3 className="text-[18px] font-semibold text-[#0F172A]">Customer Reviews</h3>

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
        {reviews.map((review) => (
          <article key={review.name} className="py-4 first:pt-0 last:pb-0">
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <ReviewBadgeRow rating={review.rating} />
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

      <a
        href={provider.websiteUrl}
        target="_blank"
        rel="noreferrer"
        className="mt-4 inline-flex items-center gap-1.5 text-[14px] font-semibold text-[#2558D8] transition hover:text-[#1F54D4]"
      >
        View all reviews
      </a>
    </div>
  );
}

function QuickFactsPanel({ provider }) {
  const facts = [
    {
      label: "AM Best Rating",
      value: getQuickFactValue(provider, (label) => /am best/i.test(label), "A++ (Superior)"),
      icon: Shield,
    },
    {
      label: "Quote Speed",
      value: getQuickFactValue(provider, (label) => /quote speed/i.test(label), "2 mins"),
      icon: Timer,
    },
    {
      label: "Claims Satisfaction",
      value: getQuickFactValue(
        provider,
        (label) => /claims satisfaction/i.test(label),
        "4.4 / 5 (22K+)"
      ),
      icon: BadgeCheck,
    },
    {
      label: "Discounts",
      value: getQuickFactValue(provider, (label) => /discount/i.test(label), "13+ Available"),
      icon: Coins,
    },
  ];

  return (
    <div className="rounded-[24px] border border-[#E3EBF7] bg-white p-5 shadow-[0_18px_52px_rgba(86,123,255,0.05)] sm:p-6">
      <h3 className="text-[18px] font-semibold text-[#0F172A]">Quick Facts</h3>

      <div className="mt-4 grid grid-cols-2 gap-4">
        {facts.map((fact) => {
          const Icon = fact.icon;

          return (
            <div key={fact.label} className="flex items-start gap-2.5">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#EEF4FF] text-[#2558D8]">
                <Icon size={16} />
              </span>
              <div className="min-w-0">
                <p className="text-[11px] text-[#94A3B8]">{fact.label}</p>
                <p className="mt-1 text-[13px] font-semibold leading-[1.4] text-[#0F172A]">
                  {fact.value}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default function ProsConsSection({ provider }) {
  return (
    <div className="space-y-4">
      <div className="rounded-[24px] border border-[#E3EBF7] bg-white p-5 shadow-[0_18px_52px_rgba(86,123,255,0.05)] sm:p-6">
        <p className="text-[18px] font-semibold text-[#0F172A]">
          Get a Quote or Call {provider.providerName}
        </p>

        <div className="mt-4 flex items-center gap-4">
          <span className="flex h-[58px] w-[58px] items-center justify-center rounded-full bg-[#EEF4FF] text-[#2558D8]">
            <Phone size={24} />
          </span>
          <div>
            <p className="text-[20px] font-bold tracking-[-0.04em] text-[#2558D8] sm:text-[22px]">
              {getPhoneNumber(provider)}
            </p>
            <p className="mt-1 text-[12px] text-[#94A3B8]">
              {provider.phoneHours || "Available 7 AM – 10 PM (EST)"}
            </p>
          </div>
        </div>

        <div className="mt-5 space-y-3">
          <a
            href={getPhoneHref(provider)}
            className="inline-flex h-[52px] w-full items-center justify-center gap-2 rounded-[16px] bg-[#2558D8] text-[15px] font-semibold text-white transition hover:bg-[#1F54D4]"
          >
            <Phone size={16} />
            Call Now
          </a>
          <a
            href={provider.websiteUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex h-[50px] w-full items-center justify-center gap-2 rounded-[16px] border border-[#C7D7FF] bg-white text-[15px] font-medium text-[#2558D8] transition hover:bg-[#F4F7FF]"
          >
            <MessageCircle size={16} />
            Talk to a {provider.providerName} Expert
          </a>
        </div>

        <p className="mt-4 text-center text-[12px] text-[#94A3B8]">
          No obligation · 100% free consultation
        </p>
      </div>

      <ReviewsPanel provider={provider} />
      <QuickFactsPanel provider={provider} />
    </div>
  );
}
