"use client";

import { motion } from "framer-motion";
import { Droplets, Leaf, ShieldCheck } from "lucide-react";

const ICONS = {
  droplets: Droplets,
  shield: ShieldCheck,
  leaf: Leaf,
};

export default function BabyShampooParentPreferenceCards({ cards = [] }) {
  return (
    <div className="mb-4 grid gap-6 md:grid-cols-3 md:gap-8">
      {cards.map((card, index) => {
        const Icon = ICONS[card.icon] || ShieldCheck;

        return (
          <motion.div
            key={card.key}
            initial={{ opacity: 0, y: 8 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.35, delay: index * 0.07 }}
            className="rounded-[18px] border border-[#E5E7EB] bg-white p-5 shadow-[0_4px_24px_rgba(15,23,42,0.04)]"
          >
            <div className="mb-3 flex h-[38px] w-[38px] items-center justify-center rounded-[10px] bg-[#EFF4FF]">
              <Icon size={18} className="text-[#2563EB]" />
            </div>

            <p className="mb-1 text-[14px] font-semibold text-[#111827]">
              {card.title}
            </p>
            <p className="text-[12px] leading-relaxed text-[#6B7280]">
              {card.description}
            </p>
          </motion.div>
        );
      })}
    </div>
  );
}
