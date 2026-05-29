"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

import { fadeUpTransition, fadeUpVariants } from "@/app/shared/motion/fadeUp";

import DebtReliefProviderBrand from "./DebtReliefProviderBrand";

export default function DebtReliefProviderCard({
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
      className={`group relative flex min-h-[352px] min-w-0 cursor-pointer flex-col rounded-[24px] border bg-white px-5 pb-5 pt-4 transition-[border-color,box-shadow,transform] duration-200 ${
        isSelected
          ? "border-[#6E97FF] shadow-[0_10px_24px_rgba(37,99,235,0.10)]"
          : "border-[rgba(15,23,42,0.10)] shadow-[0_3px_10px_rgba(15,23,42,0.03)] hover:border-[#BFD3FF] hover:shadow-[0_10px_20px_rgba(15,23,42,0.06)]"
      }`}
    >
      <div className="inline-flex self-start rounded-full bg-[#EEF4FF] px-3 py-1 text-[11px] font-semibold leading-[16px] text-[#2563EB]">
        {product.badge}
      </div>

      <div className="flex min-h-[92px] w-full items-center justify-center px-2 pb-3 pt-5">
        <DebtReliefProviderBrand provider={product} />
      </div>

      <p className="mt-2 text-[13px] leading-[1.65] text-[#526071]">
        {product.shortDescription}
      </p>

      <div className="mt-6">
        <p className="text-[12px] font-medium text-[#98A2B3]">
          {product.metricLabel}
        </p>
        <p className="mt-1 text-[35px] font-semibold leading-none tracking-[-0.06em] text-[#101828]">
          {product.metricValue}
        </p>
      </div>

      <button
        type="button"
        onClick={(event) => {
          event.stopPropagation();
          onSelect?.(product);
        }}
        className={`mt-auto inline-flex h-[42px] w-full items-center justify-center gap-2 rounded-[12px] border text-[15px] font-semibold transition ${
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
