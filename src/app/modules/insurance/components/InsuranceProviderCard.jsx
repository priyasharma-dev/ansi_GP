"use client";

import { motion } from "framer-motion";
import { ArrowRight, Check } from "lucide-react";

import { fadeUpTransition, fadeUpVariants } from "@/app/shared/motion/fadeUp";

function LogoMark({ provider }) {
  if (provider.logoStyle === "geico") {
    return (
      <div className="text-[23.173px] font-black leading-[34.76px] tracking-[-0.05em] text-[#1E40AF]">
        GEICO
      </div>
    );
  }
  if (provider.logoStyle === "statefarm") {
    return (
      <div className="flex items-center gap-[5.793px]">
        <div className="relative h-[21.242px] w-[21.242px] shrink-0">
          <span className="absolute left-0 top-[4px] h-[8px] w-[8px] rounded-full bg-[#DC2626]" />
          <span className="absolute right-0 top-[4px] h-[8px] w-[8px] rounded-full bg-[#DC2626]" />
          <span className="absolute left-1/2 top-[10px] h-[8px] w-[8px] -translate-x-1/2 rounded-full bg-[#DC2626]" />
        </div>
        <div className="text-[18.346px] font-bold leading-[27.518px] tracking-[-0.025em] text-[#DC2626]">
          StateFarm
        </div>
      </div>
    );
  }
  if (provider.logoStyle === "progressive") {
    return (
      <div className="text-[20px] font-black italic leading-[29px] tracking-[0.02em] text-[#1D4ED8]">
        PROGRESSIVE
      </div>
    );
  }
  if (provider.logoStyle === "usaa") {
    return (
      <div className="flex items-center gap-[5.793px]">
        <div className="space-y-[1.93px]">
          <span className="block h-[3.862px] w-[15.449px] rounded-full bg-[#1E3A8A]" />
          <span className="block h-[3.862px] w-[15.449px] rounded-full bg-[#1E3A8A]" />
          <span className="block h-[3.862px] w-[15.449px] rounded-full bg-[#1E3A8A]" />
        </div>
        <div className="text-[20px] font-black leading-[32px] tracking-[-0.04em] text-[#1E3A8A]">
          USAA
        </div>
      </div>
    );
  }
  return (
    <div className="text-[21px] font-bold tracking-[-0.03em] text-[#2558D8]">
      Allstate
    </div>
  );
}

export default function InsuranceProviderCard({
  product,
  index = 0,
  onSelect,
  isSelected = false,
}) {
  return (
    <motion.article
      variants={fadeUpVariants}
      initial="initial"
      animate="animate"
      transition={fadeUpTransition(index * 0.04, 0.28)}
      onClick={() => onSelect?.(product)}
      data-selected={isSelected ? "true" : "false"}
      className={`group relative flex min-h-[362px] min-w-0 cursor-pointer flex-col rounded-[24px] border bg-white px-6 pb-4 pt-5 transition-[border-color,box-shadow,transform] duration-200 ${
        isSelected
          ? "border-[#6E97FF] shadow-[0_10px_24px_rgba(37,99,235,0.10)]"
          : "border-[rgba(15,23,42,0.10)] shadow-[0_3px_10px_rgba(15,23,42,0.03)] hover:border-[#BFD3FF] hover:shadow-[0_10px_20px_rgba(15,23,42,0.06)]"
      }`}
    >
      <div
        className={`absolute left-4 top-4 flex h-7 w-7 items-center justify-center rounded-full text-[12px] font-semibold ${
          isSelected ? "bg-[#2563EB] text-white" : "bg-[#EEF4FF] text-[#2563EB]"
        }`}
      >
        {product.rank}
      </div>

      <div className="flex min-h-[72px] w-full items-center justify-center px-2 pb-3 pt-5">
        <LogoMark provider={product} />
      </div>

      <div className="inline-flex self-center rounded-full bg-[#EEF4FF] px-3 py-1 text-[11px] font-semibold leading-[16px] text-[#2563EB]">
        {product.label}
      </div>

      <div className="mt-6 flex items-end gap-1.5">
        <p className="text-[32px] font-semibold leading-none tracking-[-0.05em] text-[#101828]">
          {product.priceValue}
        </p>
        <p className="pb-[5px] text-[15px] font-medium leading-none text-[#667085]">
          {product.priceSuffix}
        </p>
      </div>

      <p className="mt-1 text-[13px] font-medium leading-[20px] text-[#98A2B3]">
        Est. monthly rate
      </p>

      <div className="mt-6 flex-1 w-full space-y-3 pb-2 md:pb-3">
        {(product.highlights || product.coverageHighlights || []).slice(0, 3).map((highlight) => (
          <div key={`${product.id}-${highlight}`} className="flex items-start gap-2.5 text-left">
            <span className="mt-[2px] flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[#EAFBF0] text-[#22C55E]">
              <Check size={11} strokeWidth={2.6} />
            </span>
            <span className="text-[13px] leading-[20px] text-[#344054]">{highlight}</span>
          </div>
        ))}
      </div>

      <button
        type="button"
        onClick={(event) => {
          event.stopPropagation();
          onSelect?.(product);
        }}
        className={`mt-auto inline-flex h-[42px] w-full items-center justify-center gap-2 rounded-[10px] border text-[15px] font-semibold transition ${
          isSelected
            ? "border-[#6E97FF] bg-[#F8FBFF] text-[#2563EB]"
            : "border-[#C8DAFF] bg-white text-[#2563EB] hover:bg-[#F8FBFF]"
        }`}
      >
        View Details
        <ArrowRight size={15} strokeWidth={2} />
      </button>
    </motion.article>
  );
}
