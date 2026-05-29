"use client";

import { motion } from "framer-motion";
import { Lightbulb } from "lucide-react";

export default function BabyShampooTipBox({ text }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.35 }}
      className="mb-4 flex items-start gap-3 rounded-[14px] bg-[#EFF4FF] px-4 py-3.5"
    >
      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#DBEAFE]">
        <Lightbulb size={16} className="text-[#2563EB]" />
      </div>
      <p className="text-[13px] leading-relaxed text-[#1E40AF]">
        <strong className="font-semibold">Pediatrician tip: </strong>
        {text}
      </p>
    </motion.div>
  );
}
