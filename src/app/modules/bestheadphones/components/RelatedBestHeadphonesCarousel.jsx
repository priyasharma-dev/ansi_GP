"use client";

import { useMemo, useState } from "react";
import { ChevronLeft, ChevronRight, Link } from "lucide-react";

const ITEMS_PER_PAGE = 3;

export default function RelatedBestHeadphonesCarousel({ products = [] }) {
  const [page, setPage] = useState(0);

  const totalPages = Math.ceil(products.length / ITEMS_PER_PAGE);

  const visibleProducts = useMemo(() => {
    const start = page * ITEMS_PER_PAGE;
    return products.slice(start, start + ITEMS_PER_PAGE);
  }, [products, page]);

  const handleNext = () => {
    if (page < totalPages - 1) {
      setPage((current) => current + 1);
    }
  };

  const handlePrev = () => {
    if (page > 0) {
      setPage((current) => current - 1);
    }
  };

  return (
    <section className="overflow-hidden rounded-[18px]  py-5">
      <div className="flex items-center justify-between gap-3">
        <h4 className="flex items-center gap-4 text-[18px] font-semibold text-[#111827] ">
          Related headphone picks
          <span className="text-[#9CA3AF]">
            <Link size={16} />
          </span>
        </h4>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handlePrev}
            disabled={page === 0}
            className="flex h-8 w-8 items-center cursor-pointer justify-center rounded-full border border-[#E5E7EB] bg-white disabled:cursor-not-allowed disabled:opacity-40"
          >
            <ChevronLeft size={16} />
          </button>

          <button
            type="button"
            onClick={handleNext}
            disabled={page >= totalPages - 1}
            className="flex h-8 w-8 items-center cursor-pointer  justify-center rounded-full border border-[#E5E7EB] bg-white disabled:cursor-not-allowed disabled:opacity-40"
          >
            <ChevronRight size={16} />
          </button>
        </div>
      </div>

      <div className="mt-4 grid gap-3 md:grid-cols-3">
        {visibleProducts.map((product) => (
          <div
            key={product.id}
            className="rounded-[20px] border border-[#F3F4F6] bg-white p-3"
          >
            <img
              src={product.image}
              alt={product.title}
              className="h-48 w-full rounded-[16px] object-cover"
            />

            <div className="mt-3">
              <p className="text-[12px] font-semibold uppercase tracking-[0.16em] text-[#A78BFA]">
                {product.brand}
              </p>
              <h5 className="mt-1 text-[15px] font-semibold text-[#111827]">
                {product.title}
              </h5>
              <p className="mt-1 text-[20px] font-semibold text-[#6B7280]">
                {product.price}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
