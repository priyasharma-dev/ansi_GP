"use client";

import { motion } from "framer-motion";
import { Check } from "lucide-react";

export default function BabyShampooImportantChecklist({ checklist }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.35 }}
      className="mb-4 flex flex-col gap-6 rounded-[28px] border border-[#E5E7EB] bg-[#F9FAFB] p-[26px] lg:flex-row lg:gap-0"
    >
      <div className="flex-1 border-b border-[#E5E7EB] pb-6 lg:border-b-0 lg:border-r lg:pb-0 lg:pr-8">
        <p className="mb-4 text-[13px] font-semibold text-[#111827]">
          Watch for these red flags
        </p>
        {(checklist?.redFlags || []).map((flag) => (
          <div
            key={flag}
            className="mb-3 flex items-start gap-3 text-[12.5px] leading-[18px] text-[#111827]"
          >
            <span className="mt-[6px] h-[6px] w-[6px] shrink-0 rounded-full bg-[#DC2626]" />
            <span>{flag}</span>
          </div>
        ))}
      </div>

      <div className="flex-1 lg:pl-8">
        <p className="mb-4 text-[13px] font-semibold text-[#111827]">
          A good baby shampoo should
        </p>
        {(checklist?.greenChecks || []).map((item) => (
          <div
            key={item}
            className="mb-3 flex items-center gap-3 text-[12.5px] leading-[18px] text-[#111827]"
          >
            <Check size={16} className="text-[#16A34A]" strokeWidth={2.5} />
            <span>{item}</span>
          </div>
        ))}
      </div>
    </motion.div>
  );
}
