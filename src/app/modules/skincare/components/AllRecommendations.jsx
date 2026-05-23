"use client";

import { useState, useRef, useEffect } from "react";
import { motion } from "framer-motion";
import { SlidersHorizontal } from "lucide-react";

const filters = [
  "All",
  "Cleanser",
  "Toner",
  "Serum",
  "Moisturizer",
  "Sunscreen",
];

export default function AllRecommendations({
  title,
  score,
  totalProducts,
  type,
  products = [],
  onSelectProduct,
}) {
  const [selectedFilter, setSelectedFilter] = useState("All");
  const [showAll, setShowAll] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [showFilterMenu, setShowFilterMenu] = useState(false);
  const [sortBy, setSortBy] = useState("default");

  const filterRef = useRef(null);
  // dropdown handler
  useEffect(() => {
    function handleClickOutside(event) {
      if (filterRef.current && !filterRef.current.contains(event.target)) {
        setShowFilterMenu(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const filteredProducts =
    selectedFilter === "All"
      ? [...products]
      : products.filter((product) => {
          return (
            product.category &&
            product.category.toLowerCase().trim() ===
              selectedFilter.toLowerCase().trim()
          );
        });

  if (sortBy === "top-rated") {
    filteredProducts.sort((a, b) => b.rating - a.rating);
  }

  if (sortBy === "lowest-price") {
    filteredProducts.sort((a, b) => a.price - b.price);
  }

  if (sortBy === "highest-discount") {
    filteredProducts.sort((a, b) => b.discount - a.discount);
  }

  const visibleProducts = showAll
    ? filteredProducts
    : filteredProducts.slice(0, 6);

  return (
    <div className="mt-10 rounded-[32px] border border-[#EEF2F6] bg-white p-6 shadow-[0_10px_40px_rgba(15,23,42,0.04)]">
      {/* HEADER */}
      <div
        ref={filterRef}
        className="relative flex items-center gap-4"
      >
        <div>

  <div className="flex items-center gap-3">

    <h2 className="text-[24px] font-semibold text-[#202636]">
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
          onClick={() => setShowFilterMenu(!showFilterMenu)}
         className="
  ml-auto
  flex
  h-[44px]
  items-center
  gap-2
  rounded-full
  border border-[#E5E7EB]
  bg-white
  px-5
  text-[15px]
  font-medium
  text-[#344054]
  transition-all
  hover:bg-[#F9FAFB]
"
        >
          <SlidersHorizontal size={16} />
          Filters
        </button>

        {showFilterMenu && (
          <div
            className="
      absolute
      right-0
      top-[58px]
      z-20
      w-[220px]
      rounded-2xl
      border border-[#E5E7EB]
      bg-white
      p-3
      shadow-[0_20px_40px_rgba(15,23,42,0.12)]
    "
          >
            <button
              onClick={() => {
                setSortBy("top-rated");
                setShowFilterMenu(false);
              }}
              className="w-full rounded-xl px-3 py-2 text-left text-sm hover:bg-[#F8FAFF]"
            >
              Top rated
            </button>

            <button
              onClick={() => {
                setSortBy("lowest-price");
                setShowFilterMenu(false);
              }}
              className="mt-1 w-full rounded-xl px-3 py-2 text-left text-sm hover:bg-[#F8FAFF]"
            >
              Lowest price
            </button>

            <button
              onClick={() => {
                setSortBy("highest-discount");
                setShowFilterMenu(false);
              }}
              className="mt-1 w-full rounded-xl px-3 py-2 text-left text-sm hover:bg-[#F8FAFF]"
            >
              Highest discount
            </button>
          </div>
        )}
      </div>

      {/* FILTERS */}
      <div className="mt-5 flex flex-wrap gap-3">
        {filters.map((filter) => (
          <button
            key={filter}
            onClick={() => setSelectedFilter(filter)}
            className={`
              rounded-full
              px-4 py-2
              text-sm
              transition-all

              ${
                selectedFilter === filter
                  ? "bg-[#EEF2FF] text-[#3267EB] font-semibold"
                  : "border border-[#E5E7EB] text-[#667085]"
              }
            `}
          >
            {filter}
          </button>
        ))}
      </div>

      {/* PRODUCTS */}
      <div
        className={`
    mt-6
    rounded-[24px]
    border border-[#EEF2F6]
    transition-all duration-500

    ${showAll ? "h-auto" : "max-h-[845px] overflow-hidden pb-6"}
  `}
      >
        {visibleProducts.map((product, index) => (
          <motion.button
            key={`${product.id}-${index}`}
            type="button"
            onClick={() => {
              setSelectedProduct(product.id);
              onSelectProduct?.({
                ...product,
                type: "product",
              });
            }}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.04 }}
            className={`
              grid
  w-full
  grid-cols-[1.6fr_120px_130px]
  items-start
  gap-6
  border-b
  border-[#EEF2F6]
bg-white
  px-5
  py-2
  text-left
  transition-all

              ${
                selectedProduct === product.id
                  ? "border-[#3267EB] bg-[#FAFBFF]"
                  : "hover:bg-[#FAFAFA]"
              }
            `}
          >
            {/* LEFT */}
            <div className="flex items-center gap-4">
              <img
                src={product.image}
                alt={product.title}
                className="h-[72px] w-[72px] rounded-[18px] object-cover"
              />

              <div>
                <h3 className="text-[16px] font-semibold text-[#202636]">
                  {product.title}
                </h3>

                <div className="mt-1 flex items-center gap-2">
                  <span className="rounded-full bg-[#EEF2FF] px-2 py-1 text-[11px] font-medium text-[#4F46E5]">
                    Best Overall
                  </span>

                  <span className="rounded-full bg-[#F5F5F5] px-2 py-1 text-[11px] font-medium text-[#667085]">
                    {product.category}
                  </span>

                  <span className="text-xs text-[#667085]">
                    {product.subtitle}
                  </span>
                </div>

                <p className="mt-2 text-sm text-[#667085]">
                  {product.description}
                </p>

                <div className="mt-3 flex items-center gap-2 flex-wrap">

  {product.tags?.map((tag) => (
    <span
      key={tag}
      className="rounded-full bg-[#F5F5F5] px-3 py-1 text-[11px] font-medium text-[#667085]"
    >
      {tag}
    </span>
  ))}

</div>
              </div>
            </div>

            {/* CENTER RATING */}
            <div className="flex flex-col items-center pt-8">
              <div className="flex items-center gap-1">
                <span className="text-[15px] font-semibold text-[#202636]">
                  {product.rating}
                </span>

                <span className="text-[#F59E0B] text-sm">★</span>
              </div>

              <span className="mt-1 text-[14px] text-[#667085]">
                ({product.reviews})
              </span>
            </div>

            {/* RIGHT PRICE + ICON */}
            <div className="flex items-start gap-5 self-center">
              <div className="flex flex-col items-end ">
                <span className="text-[18px] font-bold text-[#202636]">
                  ₹{product.price}
                </span>

                <span className="mt-1 text-[13px] text-[#98A2B3] line-through">
                  ₹{product.originalPrice}
                </span>

                <span className="mt-1 text-[13px] font-semibold text-[#12B76A]">
                  {product.discount}% off
                </span>
              </div>

              <div className="flex items-center h-full self-center">
                {selectedProduct === product.id ? (
                  <div className="flex h-6 w-6 items-center justify-center rounded-full bg-[#3267EB] text-[12px] text-white">
                    ✓
                  </div>
                ) : (
                  <div className="text-[20px] text-[#98A2B3]">›</div>
                )}
              </div>
            </div>
          </motion.button>
        ))}
      </div>

      {/* SHOW MORE */}
      <div className="mt-6 flex justify-center">
        <button
          onClick={() => setShowAll(!showAll)}
          className="
            rounded-full
            border border-[#E5E7EB]
            px-6 py-3
            text-sm
            font-medium
            text-[#3267EB]
          "
        >
          {showAll ? "Show less" : "Show more"}
        </button>
      </div>
    </div>
  );
}
