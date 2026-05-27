"use client";

import Image from "next/image";
import { motion } from "framer-motion";

const DOT_DELAYS = [0, 0.15, 0.3];

export default function AnsiTypingLoader() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.22, ease: "easeOut" }}
      className="flex min-w-0 items-center gap-3 rounded-full border border-[#E6ECF5] bg-white/92 px-4 py-3 shadow-[0_10px_28px_rgba(15,23,42,0.05)] backdrop-blur-xl"
    >
      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#F4F7FF] shadow-[0_6px_20px_rgba(79,110,247,0.08)]">
        <Image
          src="/iconansi.png"
          alt="ANSI"
          width={18}
          height={18}
          className="h-[18px] w-[18px] object-contain"
          priority={false}
        />
      </div>

      <div className="flex items-center gap-1.5">
        {DOT_DELAYS.map((delay, index) => (
          <motion.span
            key={index}
            animate={{
              opacity: [0.24, 1, 0.24],
              y: [0, -2.5, 0],
              scale: [0.92, 1, 0.92],
            }}
            transition={{
              duration: 1.05,
              ease: "easeInOut",
              repeat: Infinity,
              delay,
            }}
            className="h-2 w-2 rounded-full bg-[#4F6EF7]"
          />
        ))}
      </div>
    </motion.div>
  );
}
