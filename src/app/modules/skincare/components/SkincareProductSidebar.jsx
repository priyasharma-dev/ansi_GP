"use client";

import {
  ChevronLeft,
  ChevronRight,
  Star,
  X,
} from "lucide-react";
import { useMemo, useState } from "react";

export default function SkincareProductSidebar({
  product,
}) {

  if (!product) {
    return null;
  }

  const productImages = useMemo(() => {
  return (
    product.images || [
      product.image,
      product.image,
      product.image,
      product.image,
      product.image,
    ]
  ).filter(Boolean);
}, [product]);

const [currentImageIndex, setCurrentImageIndex] = useState(0);

const handleNextImage = () => {
  setCurrentImageIndex((prev) =>
    prev === productImages.length - 1 ? 0 : prev + 1
  );
};

const handlePrevImage = () => {
  setCurrentImageIndex((prev) =>
    prev === 0 ? productImages.length - 1 : prev - 1
  );
};

  return (
    <div className="min-h-full bg-white px-5 py-5">

      {/* TOP */}
      <div className="flex items-start justify-between gap-3">

        <div>
          <h2 className="text-[15px] font-semibold leading-6 text-[#202636]">
            {product.title}
          </h2>
        </div>

        <button className="text-[#667085]">
          <X size={18} />
        </button>
      </div>

      {/* IMAGE */}
     {/* IMAGE CAROUSEL */}
<div className="mt-6">

  {/* IMAGE */}
  <div className="flex justify-center">

    <img
      src={productImages[currentImageIndex]}
      alt={product.title}
      className="
        h-[280px]
        w-[220px]
        object-contain
      "
    />

  </div>

  {/* CONTROLS */}
  <div className="mt-4 flex items-center justify-center gap-6">

    {/* LEFT */}
    <button
      onClick={handlePrevImage}
      className="
        flex
        h-9
        w-9
        items-center
        justify-center
        rounded-full
        text-[#667085]
        transition-all
        duration-200
        hover:bg-[#F5F7FA]
      "
    >
      <ChevronLeft size={18} />
    </button>

    {/* CENTER */}
    <div className="flex flex-col items-center">

      <p className="text-[13px] text-[#98A2B3]">
        Image {currentImageIndex + 1}/{productImages.length}
      </p>

      {/* DOTS */}
      <div className="mt-2 flex items-center gap-1.5">

        {productImages.map((_, index) => (
          <div
            key={index}
            className={`h-[5px] w-[5px] rounded-full transition-all duration-200 ${
              currentImageIndex === index
                ? "bg-[#4F46E5]"
                : "bg-[#D0D5DD]"
            }`}
          />
        ))}

      </div>

    </div>

    {/* RIGHT */}
    <button
      onClick={handleNextImage}
      className="
        flex
        h-9
        w-9
        items-center
        justify-center
        rounded-full
        text-[#667085]
        transition-all
        duration-200
        hover:bg-[#F5F7FA]
      "
    >
      <ChevronRight size={18} />
    </button>

  </div>

</div>

      {/* RATING */}
      <div className="mt-6 flex items-center gap-3 text-[14px]">

        <div className="flex items-center gap-1">
          <Star
            size={14}
            className="fill-[#FDB022] text-[#FDB022]"
          />

          <span className="font-semibold text-[#202636]">
            {product.rating}
          </span>

          <span className="text-[#98A2B3]">
            ({product.reviews})
          </span>
        </div>

        <div className="h-4 w-[1px] bg-[#E4E7EC]" />

        <p className="text-[#667085]">
          12K+ bought in past month
        </p>
      </div>

      {/* PRICE */}
      <div className="mt-5 flex items-center gap-3">

        <span className="text-[38px] font-bold tracking-[-0.04em] text-[#202636]">
          ₹{product.price}
        </span>

        {product.originalPrice ? (
          <span className="text-[18px] text-[#98A2B3] line-through">
            ₹{product.originalPrice}
          </span>
        ) : null}

        {product.discount ? (
          <span className="text-[20px] font-semibold text-[#12B76A]">
            {product.discount}% off
          </span>
        ) : null}
      </div>

      <p className="mt-1 text-[13px] text-[#667085]">
        Inclusive of all taxes
      </p>

      {/* SKIN TYPE */}
      <div className="mt-5 inline-flex rounded-full bg-[#EEF2FF] px-4 py-2 text-[13px] font-medium text-[#3B5BDB]">
        Best for: {product.skinType}
      </div>

      {/* BENEFITS */}
      <div className="mt-8">

        <h3 className="text-[16px] font-semibold text-[#202636]">
          Key benefits
        </h3>

        <div className="mt-4 space-y-3">

          {(product.benefits || [
            "Improves overall skin texture",
            "Hydrates and protects barrier",
            "Suitable for daily use",
          ]).map((item, index) => (
            <div
              key={index}
              className="flex items-start gap-3"
            >

              <div className="mt-[7px] h-[5px] w-[5px] rounded-full bg-[#344054]" />

              <p className="text-[14px] leading-6 text-[#475467]">
                {item}
              </p>

            </div>
          ))}

        </div>
      </div>

      {/* INGREDIENTS */}
      <div className="mt-8">

        <h3 className="text-[16px] font-semibold text-[#202636]">
          Key ingredients
        </h3>

        <div className="mt-4 flex flex-wrap gap-2">

          {(product.ingredients || [
            "Niacinamide",
            "Zinc",
            "Ceramides",
          ]).map((item, index) => (
            <div
              key={index}
              className="
                rounded-full
                bg-[#F5F7FA]
                px-4
                py-2
                text-[13px]
                font-medium
                text-[#475467]
              "
            >
              {item}
            </div>
          ))}

        </div>
      </div>
      {/* ABOUT PRODUCT */}
<div className="mt-10 border-t border-[#EEF2F6] pt-8">

  <h3 className="text-[16px] font-semibold text-[#202636]">
    About this product
  </h3>

  <p className="mt-4 text-[14px] leading-7 text-[#667085]">
    {product.description ||
      "A lightweight, fast-absorbing skincare product designed to hydrate, protect, and improve overall skin texture without irritation."}
  </p>

  {/* FEATURES */}
  <div className="mt-7 grid grid-cols-4 gap-4">

    {[
      "Fragrance Free",
      "Paraben Free",
      "Alcohol Free",
      "Non-Comedogenic",
    ].map((item, index) => (
      <div
        key={index}
        className="flex flex-col items-center text-center"
      >

        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#F5F7FF] text-[20px]">
          🧴
        </div>

        <p className="mt-2 text-[12px] font-medium leading-5 text-[#475467]">
          {item}
        </p>

      </div>
    ))}

  </div>
</div>

{/* WHERE TO BUY */}
<div className="mt-10 border-t border-[#EEF2F6] pt-8">

  <h3 className="text-[16px] font-semibold text-[#202636]">
    Where to buy
  </h3>

  <div className="mt-5 space-y-4">

    {[
      "Minimalist Official",
      "Amazon.in",
      "Nykaa",
      "Flipkart",
    ].map((store, index) => (
      <div
        key={index}
        className="flex items-center justify-between"
      >

        {/* LEFT */}
        <div className="flex items-center gap-3">

          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#F5F7FA] text-[14px] font-semibold text-[#202636]">
            {store.charAt(0)}
          </div>

          <p className="text-[14px] font-medium text-[#344054]">
            {store}
          </p>

        </div>

        {/* RIGHT */}
        <div className="flex items-center gap-4">

          <p className="text-[14px] font-semibold text-[#202636]">
            ₹{product.price}
          </p>

          <button
            className="
              rounded-full
              bg-[#F5F7FF]
              px-4
              py-2
              text-[13px]
              font-semibold
              text-[#4F46E5]
            "
          >
            Visit
          </button>

        </div>
      </div>
    ))}

  </div>

  <button className="mt-6 text-[14px] font-medium text-[#667085]">
    + 3 more stores
  </button>

</div>
{/* COMPARE WITH */}
<div className="mt-10 border-t border-[#EEF2F6] pt-8">

  <h3 className="text-[16px] font-semibold text-[#202636]">
    Compare with
  </h3>

  <div className="mt-5 flex gap-3 overflow-x-auto no-scrollbar">

    {[
      product,
      {
        ...product,
        title: "The Derma Co 2% Salicylic Acid Serum",
        price: 399,
        rating: 4.4,
      },
      {
        ...product,
        title: "Plum 2% Salicylic Acid Serum",
        price: 345,
        rating: 4.3,
      },
    ].map((item, index) => (
      <div
        key={index}
        className="
          min-w-[120px]
          rounded-[20px]
          border
          border-[#EEF2F6]
          bg-white
          p-3
        "
      >

        <div className="flex justify-center">
          <img
            src={item.image || item.thumbnail}
            alt={item.title}
            className="h-[90px] w-[70px] object-contain"
          />
        </div>

        <p className="mt-3 line-clamp-3 text-[13px] font-medium leading-5 text-[#202636]">
          {item.title}
        </p>

        <p className="mt-2 text-[18px] font-semibold text-[#202636]">
          ₹{item.price}
        </p>

        <div className="mt-1 flex items-center gap-1">

          <span className="text-[13px] text-[#202636]">
            {item.rating}
          </span>

          <Star
            size={12}
            className="fill-[#FDB022] text-[#FDB022]"
          />

        </div>
      </div>
    ))}

  </div>

  {/* BUTTON */}
  <button
    className="
      mt-5
      flex
      w-full
      items-center
      justify-center
      rounded-full
      bg-[#F5F7FF]
      py-4
      text-[15px]
      font-semibold
      text-[#4F46E5]
    "
  >
    Compare all 3
  </button>

</div>

{/* SAVED TO */}
<div className="mt-10 border-t border-[#EEF2F6] pt-8">

  <h3 className="text-[16px] font-semibold text-[#202636]">
    Saved to
  </h3>

  <div className="mt-5 flex items-center gap-4">

    <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#F5F7FA]">
      📁
    </div>

    <div>

      <p className="text-[15px] font-medium text-[#202636]">
        Acne care routine
      </p>

      <p className="mt-1 text-[13px] text-[#98A2B3]">
        Private collection
      </p>

    </div>
  </div>

  <button
    className="
      mt-6
      flex
      w-full
      items-center
      justify-center
      rounded-full
      bg-[#F5F7FF]
      py-4
      text-[15px]
      font-semibold
      text-[#4F46E5]
    "
  >
    View all collections
  </button>

</div>

    </div>
  );
}