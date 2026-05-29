"use client";

import { Headphones } from "lucide-react";
import { StarRating } from "./RatingStar";

export default function BestHeadphonesCard({ product, onSelect }) {
  const productRating = Number(product.rating || 0);

  return (
    <button
      type="button"
      onClick={() => onSelect?.(product)}
      className="w-full flex gap-5  cursor-pointer rounded-[14px] border border-[#D8E4F2] bg-[#FFFDFC] text-left shadow-[0_10px_28px_rgba(15,23,42,0.06)] transition hover:-translate-y-0.5"
    >
      <div className="relative shrink-0">
        <img
          src={product.image}
          alt={product.title}
          className="h-full w-52 rounded-[14px] object-cover"
        />

        <div className="absolute left-3 top-3 rounded-full bg-[#0F172A] px-2.5 py-1 text-[9px] font-bold uppercase tracking-[0.16em] text-white">
          {product.category}
        </div>
      </div>

      <div className="min-w-0 flex-1 py-4 pr-4">
        <div className="flex items-start justify-between gap-3">
          <div>
            <div className="mb-2 inline-flex items-center gap-1 rounded-full bg-[#F5F3FF] px-2.5 py-1 text-[9px] font-bold uppercase tracking-[0.18em] text-[#6D28D9]">
              <Headphones size={12} />
              Best headphone pick
            </div>
            <h3 className="text-[18px] font-bold text-[#111827]">
              {product.title}
            </h3>
          </div>

          <span className="  px-2.5 py-1 text-[20px] font-bold text-gray-900">
            {product.price}
          </span>
        </div>

        <p className="mt-2 text-[13px] leading-[1.55] text-[#6B7280] max-w-md">
          {product.description}
        </p>

        <div className="mt-3 flex flex-wrap gap-2">
          {(product.tags || []).map((tag) => (
            <span
              key={tag}
              className="rounded-full bg-[#E0F2FE] px-2.5 py-1 text-[9px] font-semibold text-[#0F766E]"
            >
              {tag}
            </span>
          ))}
        </div>

        <div className="mt-4 flex items-center gap-3 text-[12px] text-[#4B5563]">
          <StarRating rating={productRating} />
          <span className="font-semibold text-[#111827]">
            {productRating.toFixed(1)}
          </span>
          <span className="rounded-full bg-[#F1F5F9] px-2 py-0.5 text-[10px] font-semibold text-[#475569]">
            {product.reviewCount || "12K reviews"}
          </span>
        </div>

        <p className="mt-2 text-[12px] font-semibold text-[#8B5CF6]">
          {product.subtitle}
        </p>
      </div>
    </button>
  );
}
