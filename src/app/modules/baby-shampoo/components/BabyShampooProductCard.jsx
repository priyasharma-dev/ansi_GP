"use client";

import { motion } from "framer-motion";
import { ArrowRight, Star } from "lucide-react";

function StarRating({ rating }) {
  const filled = Math.floor(Number(rating || 0));

  return (
    <div className="flex items-center gap-2">
      <div className="flex items-center gap-[1px]">
        {[1, 2, 3, 4, 5].map((star) => {
          const isFilled = star <= filled;
          const isLast = star === 5;
          const isFadedLast = isLast && filled < 5;

          return (
            <Star
              key={star}
              size={14}
              strokeWidth={2}
              className={
                isFilled
                  ? "fill-[#F59E0B] text-[#F59E0B]"
                  : isFadedLast
                    ? "fill-[#FCD34D] text-[#FCD34D] opacity-50"
                    : "fill-transparent text-[#D1D5DB] opacity-40"
              }
            />
          );
        })}
      </div>

      <span className="text-[13px] font-bold text-[#111827]">{rating}</span>
    </div>
  );
}

export default function BabyShampooProductCard({
  product,
  featured = false,
  isSelected = false,
  onSelect,
}) {
  return (
    <motion.button
      type="button"
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.3 }}
      whileHover={{ y: -2 }}
      onClick={() => onSelect?.(product)}
      className={`flex w-full flex-col gap-4 rounded-[18px] bg-white p-4 text-left transition-all duration-200 select-none sm:flex-row sm:gap-5 sm:p-5 ${
        isSelected
          ? "border-2 border-[#2563EB] shadow-[0_4px_20px_rgba(37,99,235,0.15)]"
          : "border border-[#E4E6EA] shadow-[0_4px_30px_rgba(0,0,0,0.03)] hover:shadow-[0_8px_40px_rgba(0,0,0,0.08)]"
      }`}
    >
      <div
        className="relative flex h-[188px] w-full items-center justify-center overflow-hidden rounded-[14px] sm:h-[158px] sm:w-[120px] sm:min-w-[120px]"
        style={{ backgroundColor: product.imageBg || "#F8FAFC" }}
      >
        <img
          src={product.image}
          alt={product.title}
          className="h-full w-full object-contain p-3"
        />

        {featured || product.badge ? (
          <span className="absolute left-3 top-3 rounded-full bg-white/95 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.06em] text-[#2563EB] shadow-sm">
            {product.badge || "Top pick"}
          </span>
        ) : null}
      </div>

      <div className="flex min-w-0 flex-1 flex-col">
        <h3 className="text-[16px] font-bold text-[#111827] sm:text-[15px]">
          {product.title}
        </h3>
        <p className="mt-1 text-[13px] leading-relaxed text-[#4B5563]">
          {product.subtitle}
        </p>

        <div className="mb-2 mt-3 flex flex-wrap items-center gap-2">
          <StarRating rating={product.rating} />
          <span className="text-[12px] text-[#6B7280]">
            ({product.reviews} reviews)
          </span>
        </div>

        <div className="mb-3 flex flex-wrap items-baseline gap-2">
          <span className="text-[22px] font-bold text-[#111827]">
            {product.price}
          </span>
          <span className="text-[12px] text-[#6B7280]">{product.store}</span>
        </div>

        <div className="mb-3 flex flex-wrap gap-2">
          {(product.tags || []).map((tag) => (
            <span
              key={tag}
              className="rounded-full bg-[#EEF4FF] px-3 py-[5px] text-[11px] font-medium text-[#2563EB]"
            >
              {tag}
            </span>
          ))}
        </div>

        <ul className="flex flex-col gap-1.5">
          {(product.bullets || []).slice(0, 2).map((bullet) => (
            <li
              key={bullet}
              className="flex items-start gap-2 text-[12.5px] leading-relaxed text-[#4B5563]"
            >
              <span className="mt-[5px] h-[7px] w-[7px] shrink-0 rounded-full bg-[#2563EB]" />
              <span>{bullet}</span>
            </li>
          ))}
        </ul>

        <div className="mt-4 flex justify-end">
          <span
            className="inline-flex items-center gap-1.5 rounded-full bg-[#111827] px-4 py-2 text-[12px] font-semibold text-white"
            onClick={(event) => {
              event.stopPropagation();
              onSelect?.(product);
            }}
          >
            View Details
            <ArrowRight size={13} />
          </span>
        </div>
      </div>
    </motion.button>
  );
}
