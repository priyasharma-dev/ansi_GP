"use client";
import { motion } from "framer-motion";
import { useState } from "react";

export default function QuickPicksRow({
  title,
  score,
  totalProducts,
  type,
  products = [],
  onSelectProduct,
}) {
  const [showAll, setShowAll] = useState(false);
  const [selectedCard, setSelectedCard] = useState(null);

  return (
    <div className="mb-8">
      <div className="mb-4 flex items-center justify-between">
        <div>

  <div className="flex items-center gap-3">

    <h2 className="text-[18px] font-semibold text-[#202636]">
      {title}
    </h2>

    <span className="
      rounded-full
      bg-[#EEF2FF]
      px-3 py-1
      text-[11px]
      font-medium
      text-[#3267EB]
    ">
      Score • {score}
    </span>

  </div>

  <p className="mt-1 text-sm text-[#667085]">
    {totalProducts} products • {type}
  </p>

</div>

        <button
  onClick={() => setShowAll(!showAll)}
  className="text-sm font-medium text-[#3267EB]"
>
  {showAll ? "Show less" : "See all"}
</button>
      </div>

     <div
  className={`
    flex gap-5 pb-3 scrollbar-none transition-all duration-300
    ${showAll ? "overflow-x-auto" : "overflow-hidden"}
  `}
>
       {(showAll ? products : products.slice(0, 4)).map(
  (product, index) => (
          <motion.button
            key={`${product.id}-${index}`}
            type="button"
            onClick={() => {
  setSelectedCard(product.id);
  onSelectProduct?.(product);
}}
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.05 }}
           className={`
  w-[260px]
  min-w-[260px]
  max-w-[260px]
  flex-shrink-0
  flex
  flex-col
  rounded-[28px]
  bg-white
  p-5
  text-left
  transition-all
  duration-300
  hover:-translate-y-1

  ${
    selectedCard === product.id
      ? "border-2 border-[#3267EB] shadow-[0_20px_45px_rgba(50,103,235,0.18)]"
      : "border border-[#EEF2F6] shadow-[0_8px_24px_rgba(15,23,42,0.04)] hover:shadow-[0_20px_40px_rgba(15,23,42,0.08)]"
  }
`}
          >
            <div className="h-[260px] w-full overflow-hidden rounded-[22px] bg-[#F8FAFF]">
              <img
                src={product.image || product.thumbnail}
                alt={product.title}
                className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.03]"
              />
            </div>

            <div className="mt-4">
              <div className="inline-flex rounded-full bg-[#EEF2FF] px-3 py-1 text-[11px] font-semibold text-[#4F46E5]">
                Best Overall
              </div>

              <h3 className="mt-3 min-h-[56px] line-clamp-2 text-[18px] font-semibold leading-[28px] text-[#202636] ">
                {product.title}
              </h3>

             <p className="mt-1 min-h-[24px] text-sm text-[#667085]">{product.subtitle}</p>

              <div className="mt-4 flex items-center gap-2">
                <span className="text-[#F59E0B]">★</span>

                <span className="text-sm font-semibold text-[#202636]">
                  {product.rating}
                </span>

                <span className="text-sm text-[#667085]">({product.reviews})</span>
              </div>

             <div className="mt-4 flex items-center gap-3 flex-wrap">

  <span className="text-[22px] font-bold text-[#202636]">
    ₹{product.price || 549}
  </span>

  <span className="text-sm text-[#98A2B3] line-through">
   ₹{product.originalPrice}
  </span>

  <span className="text-sm font-semibold text-[#12B76A]">
    {product.discount}% off
  </span>

</div>

              <div className="mt-5 inline-flex rounded-full bg-[#F4F4F5] px-4 py-2 text-xs font-medium text-[#52525B]">
                {product.skinType}
              </div>
            </div>
          </motion.button>
        ))}
      </div>
    </div>
  );
}
