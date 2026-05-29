"use client";

import { motion } from "framer-motion";

export default function BabyShampooSectionHeading({ title, subtitle }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.35 }}
      className="mb-4"
    >
      <h2 className="border-l-[3px] border-[#2563EB] pl-3 text-[18px] font-bold leading-snug text-[#111827]">
        {title}
      </h2>

      {subtitle ? (
        <p className="mt-1 pl-[15px] text-[13px] text-[#6B7280]">{subtitle}</p>
      ) : null}
    </motion.div>
  );
}
