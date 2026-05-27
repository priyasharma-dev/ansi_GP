"use client";
import { motion } from "framer-motion";
import { useState } from "react";

export default function QuickPicksRow({
  products = [],
  onSelectProduct,
}) {
  const [showAll, setShowAll] = useState(false);
  const [selectedCard, setSelectedCard] = useState(null);

  return (
    <div className="mb-8">
      <div className="mb-4 flex items-center justify-between">
       
<h2 className="text-[18px] font-semibold text-[#202636]">
  Quick picks
</h2>
        {/* <button
  onClick={() => setShowAll(!showAll)}
  className="text-sm font-medium text-[#3267EB]"
>
  {showAll ? "Show less" : "See all"}
</button> */}

      </div>

    <div
  className="
    flex
    gap-5
    overflow-x-auto
    overflow-y-hidden
    pb-2
    
    scroll-smooth
    w-full

    [scrollbar-width:none]
    [-ms-overflow-style:none]
    [&::-webkit-scrollbar]:hidden
  "
>
       {products.map(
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
  w-[230px]
  min-w-[230px]
  max-w-[230px]
  flex-shrink-0
  flex
  flex-col
  rounded-[24px]
  bg-white
  p-[10px]
  text-left
  transition-all
  duration-300
  hover:-translate-y-1

 border border-[#EEF2F6]
shadow-[0_8px_24px_rgba(15,23,42,0.04)]
hover:shadow-[0_20px_40px_rgba(15,23,42,0.08)]
`}
          >
          <div className="relative h-[155px] w-full overflow-hidden rounded-[20px] bg-[#F8FAFF]">

  {/* BADGE TOP OVERLAY */}
  <div
    className={`
      absolute
      left-3
      top-3
      z-10
      inline-flex
      rounded-full
      px-3
      py-1
      text-[10px]
      font-semibold
      backdrop-blur-sm

      ${
        product.badge?.includes("Moist")
          ? "bg-[#ECFDF3] text-[#027A48]"
          : "bg-[#EEF2FF] text-[#4F46E5]"
      }
    `}
  >
    {product.badge}
  </div>

  <img
    src={product.image || product.thumbnail}
    alt={product.title}
    className="h-full w-full object-cover transition duration-500 hover:scale-[1.03]"
  />
</div>
            {/* <div className="mt-4">
              <div
  className={`
    inline-flex
    rounded-full
    px-3
    py-1
    text-[10px]
    font-semibold

    ${
      product.badge?.includes("Moist")
        ? "bg-[#ECFDF3] text-[#027A48]"
        : "bg-[#EEF2FF] text-[#4F46E5]"
    }
  `}
>
  {product.badge}
</div> */}

              <h3 className="mt-3  min-h-[36px] line-clamp-2 text-[14px] font-semibold leading-[22px] text-[#202636] ">
                {product.title}
              </h3>

             <p className="mt-2 min-h-[18px] text-sm text-[#667085]">{product.subtitle}</p>

              <div className="mt-3 flex items-center gap-2">
                <span className="text-[#F59E0B]">★</span>

                <span className="text-sm font-semibold text-[#202636]">
                  {product.rating}
                </span>

                <span className="text-sm text-[#667085]">({product.reviews})</span>
              </div>

             <div className="mt-2 flex items-center gap-2 flex-wrap">

  <span className="text-[18px] font-bold text-[#202636]">
    ₹{product.price || 549}
  </span>

  <span className="text-sm text-[#98A2B3] line-through">
   ₹{product.originalPrice}
  </span>

  <span className="text-sm font-semibold text-[#12B76A]">
    {product.discount}% off
  </span>

</div>

             <div className="mt-3 inline-flex w-fit rounded-full bg-[#F8F8F8] px-3 py-[5px] text-[12px] font-medium leading-none text-[#667085]">
  {product.skinType}
</div>
            {/* </div> */}
          </motion.button>
        ))}
      </div>
    </div>
  );
}
