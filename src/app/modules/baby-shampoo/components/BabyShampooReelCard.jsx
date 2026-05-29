"use client";

import { motion } from "framer-motion";
import { Play } from "lucide-react";

export default function BabyShampooReelCard({ reel }) {
  return (
    <motion.a
      href={reel.videoUrl}
      target="_blank"
      rel="noopener noreferrer"
      whileHover={{ scale: 1.02 }}
      transition={{ duration: 0.2 }}
      className="flex w-[155px] shrink-0 flex-col"
    >
      <div className="group relative h-[200px] w-full overflow-hidden rounded-xl bg-[#F3F4F6]">
        <img
          src={reel.image}
          alt={reel.caption}
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
        />

        <div className="absolute inset-0 flex items-center justify-center">
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-white/90">
            <Play size={14} className="ml-0.5 text-[#111827]" fill="#111827" />
          </div>
        </div>

        <div className="absolute bottom-2 left-2 rounded bg-black/65 px-1.5 py-0.5 text-[10px] text-white">
          {reel.duration}
        </div>
      </div>

      <div className="mt-2 min-h-[34px]">
        <p className="line-clamp-2 text-[11.5px] font-medium leading-snug text-[#111827]">
          {reel.caption}
        </p>
      </div>

      <div className="mt-1 flex items-center gap-1">
        <span className="truncate text-[11px] text-[#6B7280]">{reel.username}</span>
        {reel.verified ? (
          <span className="h-[10px] w-[10px] shrink-0 rounded-full bg-[#2563EB]" />
        ) : null}
      </div>
    </motion.a>
  );
}
