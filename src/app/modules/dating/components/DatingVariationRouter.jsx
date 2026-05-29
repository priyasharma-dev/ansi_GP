"use client";

import { motion } from "framer-motion";
import {
  ArrowRight,
  BadgeCheck,
  Heart,
  MessageCircle,
  ShieldCheck,
  Sparkles,
  Star,
  Users,
} from "lucide-react";

import { useSearchUI } from "@/app/core/state/SearchUIContext";
import { fadeUpTransition, fadeUpVariants } from "@/app/shared/motion/fadeUp";

function HighlightIcon({ icon }) {
  if (icon === "shield") {
    return <ShieldCheck size={16} className="text-[#E11D48]" />;
  }

  if (icon === "message") {
    return <MessageCircle size={16} className="text-[#E11D48]" />;
  }

  if (icon === "users") {
    return <Users size={16} className="text-[#E11D48]" />;
  }

  return <Heart size={16} className="text-[#E11D48]" />;
}

function QuickFactIcon({ icon }) {
  if (icon === "sparkles") {
    return <Sparkles size={14} className="text-[#E11D48]" />;
  }

  if (icon === "users") {
    return <Users size={14} className="text-[#E11D48]" />;
  }

  if (icon === "shield") {
    return <ShieldCheck size={14} className="text-[#E11D48]" />;
  }

  if (icon === "heart") {
    return <Heart size={14} className="text-[#E11D48]" />;
  }

  return <MessageCircle size={14} className="text-[#E11D48]" />;
}

function ProviderBadge({ provider }) {
  return (
    <div className="flex h-[72px] w-[72px] shrink-0 items-center justify-center rounded-[22px] bg-[linear-gradient(135deg,#FFF1F4,#FCE7F3)] text-[20px] font-semibold tracking-[-0.03em] text-[#BE123C] shadow-[inset_0_1px_0_rgba(255,255,255,0.6)]">
      {provider.brandMark || provider.providerName.slice(0, 2)}
    </div>
  );
}

function SectionHeading({ title, description, helperLabel }) {
  return (
    <div className="max-w-[760px] space-y-1.5">
      <div className="flex min-w-0 flex-wrap items-center gap-[8px]">
        <h2 className="text-[22px] font-semibold leading-[30px] tracking-[-0.03em] text-[#101828]">
          {title}
        </h2>
        {helperLabel ? (
          <div className="inline-flex items-center gap-[6px] text-[13px] font-semibold leading-5 text-[#E11D48]">
            <BadgeCheck size={16} strokeWidth={2} />
            <span>{helperLabel}</span>
          </div>
        ) : null}
      </div>
      {description ? (
        <p className="text-[14px] leading-6 text-[#667085]">{description}</p>
      ) : null}
    </div>
  );
}

function DatingProviderCard({
  provider,
  index = 0,
  onSelect,
  isSelected = false,
}) {
  return (
    <motion.article
      variants={fadeUpVariants}
      initial="initial"
      animate="animate"
      transition={fadeUpTransition(index * 0.05, 0.28)}
      onClick={() => onSelect?.(provider)}
      data-selected={isSelected ? "true" : "false"}
      className={`group relative flex min-h-[376px] min-w-0 cursor-pointer flex-col rounded-[26px] border bg-white px-5 pb-5 pt-4 transition-[border-color,box-shadow,transform] duration-200 ${
        isSelected
          ? "border-[#F472B6] shadow-[0_14px_34px_rgba(244,114,182,0.14)]"
          : "border-[rgba(15,23,42,0.10)] shadow-[0_4px_12px_rgba(15,23,42,0.03)] hover:border-[#F9A8D4] hover:shadow-[0_12px_24px_rgba(15,23,42,0.06)]"
      }`}
    >
      <div className="flex items-start justify-between gap-3">
        <span className="inline-flex rounded-full bg-[#FFF1F4] px-3 py-1 text-[11px] font-semibold leading-[16px] text-[#BE123C]">
          {provider.badge}
        </span>
        <span className="rounded-full border border-[#FBCFE8] bg-[#FFFBFD] px-2.5 py-1 text-[11px] font-semibold text-[#9F1239]">
          {provider.pricing}
        </span>
      </div>

      <div className="mt-5 flex items-center gap-4">
        <ProviderBadge provider={provider} />
        <div className="min-w-0">
          <p className="text-[21px] font-semibold tracking-[-0.03em] text-[#111827]">
            {provider.providerName}
          </p>
          <p className="mt-1 text-[13px] font-medium text-[#9F1239]">
            {provider.metricValue}
          </p>
          <div className="mt-2 flex flex-wrap items-center gap-2 text-[13px] text-[#667085]">
            <span className="inline-flex items-center gap-1 font-semibold text-[#111827]">
              <Star size={13} className="fill-[#FDB022] text-[#FDB022]" />
              {provider.rating}
            </span>
            <span>{provider.reviews} reviews</span>
          </div>
        </div>
      </div>

      <p className="mt-5 text-[13px] leading-[1.72] text-[#526071]">
        {provider.shortDescription}
      </p>

      <div className="mt-5 grid grid-cols-2 gap-2.5">
        {(provider.quickFacts || []).slice(0, 4).map((fact) => (
          <div
            key={fact.label}
            className="rounded-[18px] border border-[#F2E8EE] bg-[#FFFCFD] px-3 py-3"
          >
            <div className="flex items-center gap-2 text-[12px] font-medium text-[#8D5065]">
              <QuickFactIcon icon={fact.icon} />
              <span>{fact.label}</span>
            </div>
            <p className="mt-2 text-[13px] font-semibold leading-[1.45] text-[#111827]">
              {fact.value}
            </p>
          </div>
        ))}
      </div>

      <div className="mt-5 flex flex-wrap gap-2">
        {(provider.bestForTags || []).slice(0, 3).map((tag) => (
          <span
            key={tag}
            className="rounded-full bg-[#FFF5F7] px-2.5 py-1 text-[11px] font-medium text-[#9F1239]"
          >
            {tag}
          </span>
        ))}
      </div>

      <button
        type="button"
        onClick={(event) => {
          event.stopPropagation();
          onSelect?.(provider);
        }}
        className={`mt-auto inline-flex h-[44px] w-full items-center justify-center gap-2 rounded-[14px] border text-[15px] font-semibold transition ${
          isSelected
            ? "border-[#F472B6] bg-[#FFF7FB] text-[#BE123C]"
            : "border-[#F9A8D4] bg-white text-[#BE123C] hover:bg-[#FFF7FB]"
        }`}
      >
        View Details
        <ArrowRight size={15} strokeWidth={2} />
      </button>
    </motion.article>
  );
}

function CategoryHighlights({ items = [] }) {
  if (!items.length) {
    return null;
  }

  return (
    <div className="mt-6 grid gap-3 lg:grid-cols-3">
      {items.map((item) => (
        <div
          key={item.title}
          className="rounded-[22px] border border-[#F2E8EE] bg-[#FFFCFD] px-4 py-4"
        >
          <div className="inline-flex rounded-full bg-[#FFF1F4] p-2">
            <HighlightIcon icon={item.icon} />
          </div>
          <h3 className="mt-4 text-[16px] font-semibold tracking-[-0.02em] text-[#111827]">
            {item.title}
          </h3>
          <p className="mt-2 text-[13px] leading-[1.7] text-[#667085]">
            {item.description}
          </p>
        </div>
      ))}
    </div>
  );
}

export default function DatingVariationRouter({
  content,
  onSelectProduct,
}) {
  const { selectedProduct, openRightPanel } = useSearchUI();
  const providers = content.providers || [];
  const section = content.sections?.[0];
  const handleSelect = onSelectProduct || openRightPanel;

  return (
    <div className="w-full min-w-0">
      <SectionHeading
        title={section?.title}
        description={section?.description}
        helperLabel={section?.helperLabel}
      />

      <div className="mt-6 grid w-full min-w-0 grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
        {providers.map((provider, index) => (
          <DatingProviderCard
            key={provider.id}
            provider={provider}
            index={index}
            isSelected={selectedProduct?.id === provider.id}
            onSelect={handleSelect}
          />
        ))}
      </div>

      <CategoryHighlights items={content.categoryHighlights || []} />
    </div>
  );
}
