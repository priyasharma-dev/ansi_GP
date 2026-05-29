"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

export default function BabyShampooQuickDecisionTable({ rows = [] }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.35 }}
      className="mb-4"
    >
      <div className="overflow-hidden rounded-[16px] border border-[#E5E7EB] bg-[#F9FAFB]">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[640px] border-collapse">
            <thead>
              <tr className="bg-[#F3F4F6]">
                <th className="w-1/2 px-[22px] py-[13px] text-left align-middle text-[13px] font-semibold text-[#111827]">
                  Situation
                </th>
                <th className="w-1/2 border-l border-[#E5E7EB]/60 px-[22px] py-[13px] text-left align-middle text-[13px] font-semibold text-[#111827]">
                  Best Option
                </th>
              </tr>
            </thead>
            <tbody>
              {rows.map((row, index) => (
                <tr
                  key={row.situation}
                  className={
                    index < rows.length - 1
                      ? "border-b border-[#E5E7EB] bg-white"
                      : "bg-white"
                  }
                >
                  <td className="w-1/2 bg-white px-[22px] py-[15px] text-[13px] leading-[18px] text-[#111827]">
                    {row.situation}
                  </td>
                  <td className="w-1/2 border-l border-[#E5E7EB]/60 bg-white px-[22px] py-[15px] text-[13px] leading-[18px] text-[#111827]">
                    <span className="inline-flex items-center gap-[4px]">
                      <span className="inline-block border-b border-dotted border-[#9CA3AF]/60">
                        {row.option}
                      </span>
                      <ArrowUpRight
                        size={11}
                        strokeWidth={1.8}
                        className="inline shrink-0 text-[#6B7280] opacity-75"
                      />
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </motion.div>
  );
}
