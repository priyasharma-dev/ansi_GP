"use client";

import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Droplets,
  ExternalLink,
  FlaskConical,
  Leaf,
  ShieldCheck,
  Sparkles,
  Star,
  SunMedium,
  X,
} from "lucide-react";
import { useEffect, useMemo, useState } from "react";

const CATEGORY_PRESETS = {
  Moisturizer: {
    summary:
      "Barrier-first hydration that keeps skin comfortable, soft, and better prepared for active ingredients.",
    keyBenefits: [
      "Supports the skin barrier through long-lasting hydration.",
      "Helps reduce tightness, flaking, and post-cleansing dryness.",
      "Comfortable texture for daily layering with sunscreen or serum.",
      "Works well as a routine anchor for sensitive or dehydrated skin.",
    ],
    keyIngredients: ["Ceramides", "Hyaluronic Acid", "Squalane", "Peptides"],
    bestFor: "Dryness, barrier support, and daily moisture maintenance.",
  },
  Serum: {
    summary:
      "Targeted treatment for uneven texture, post-acne marks, dullness, or excess oil depending on the active blend.",
    keyBenefits: [
      "Delivers concentrated actives without making the routine feel heavy.",
      "Pairs well with simple cleanser-moisturizer-SPF routines.",
      "Useful for spot concerns like pigmentation, pores, or glow.",
      "Best introduced slowly if the formula includes exfoliating acids or retinoids.",
    ],
    keyIngredients: ["Niacinamide", "Vitamin C", "Salicylic Acid", "Zinc PCA"],
    bestFor: "Acne marks, visible pores, texture refinement, and radiance.",
  },
  Cleanser: {
    summary:
      "A routine foundation product that removes sweat, oil, and sunscreen while keeping the skin comfortable.",
    keyBenefits: [
      "Helps clear dirt and buildup without stripping the skin barrier.",
      "Makes active ingredients easier to tolerate in the next steps.",
      "Useful for balancing oil while keeping daily cleansing gentle.",
      "A good cleanser can make the rest of the routine feel simpler and more effective.",
    ],
    keyIngredients: ["Aloe Vera", "Green Tea", "Salicylic Acid", "Tea Tree"],
    bestFor: "Daily cleansing, oil control, and keeping pores comfortable.",
  },
  Sunscreen: {
    summary:
      "Daily broad-spectrum protection that matters more than almost any other single skincare step.",
    keyBenefits: [
      "Helps prevent tanning, dark spots, and premature texture changes.",
      "Makes brightening or acne-mark routines more effective over time.",
      "Lightweight textures are easier to wear consistently every morning.",
      "Should be the non-negotiable final step in daytime skincare.",
    ],
    keyIngredients: ["SPF 50", "PA++++", "Vitamin E", "Ceramides"],
    bestFor: "UV protection, post-acne care, and preventing uneven tone.",
  },
  Toner: {
    summary:
      "A lightweight step that adds hydration and calm before serum or moisturizer when skin feels tight or reactive.",
    keyBenefits: [
      "Refreshes the skin after cleansing without overcomplicating the routine.",
      "Can add light hydration for dehydrated or sensitive skin types.",
      "Useful when you want soothing support before treatment steps.",
      "Best chosen for comfort and hydration rather than harsh exfoliation.",
    ],
    keyIngredients: ["Centella", "Niacinamide", "Rice Water", "Rose Water"],
    bestFor: "Hydration, calming support, and making routines feel balanced.",
  },
};

const STORE_OPTIONS = [
  {
    name: "Minimalist Official",
    code: "M",
    accent: "bg-[#111827] text-white",
    url: "https://beminimalist.co",
  },
  {
    name: "Amazon.in",
    code: "A",
    accent: "bg-[#FFF4E5] text-[#B54708]",
    url: "https://www.amazon.in",
  },
  {
    name: "Nykaa",
    code: "N",
    accent: "bg-[#FFE4F0] text-[#BE185D]",
    url: "https://www.nykaa.com",
  },
  {
    name: "Flipkart",
    code: "F",
    accent: "bg-[#E8F1FF] text-[#1D4ED8]",
    url: "https://www.flipkart.com",
  },
  {
    name: "Tira",
    code: "T",
    accent: "bg-[#FFE7EC] text-[#BE123C]",
    url: "https://www.tirabeauty.com",
  },
  {
    name: "Purplle",
    code: "P",
    accent: "bg-[#F4E8FF] text-[#7C3AED]",
    url: "https://www.purplle.com",
  },
];

function formatPrice(price) {
  if (typeof price !== "number") {
    return price || "";
  }

  return `₹${price}`;
}

function getPreset(product) {
  const preset = CATEGORY_PRESETS[product?.category];

  if (preset) {
    return preset;
  }

  return {
    summary:
      "A versatile skincare pick chosen for balanced performance, comfort, and easy routine compatibility.",
    keyBenefits: [
      "Supports a simpler routine without making layering feel heavy.",
      "Designed to improve consistency for common skin goals.",
      "Useful for maintaining hydration, comfort, and overall skin feel.",
      "Pairs well with everyday essentials like cleanser, moisturizer, and SPF.",
    ],
    keyIngredients: product?.tags?.slice(0, 4) || ["Ceramides", "Niacinamide", "Vitamin E"],
    bestFor: `Daily use for ${product?.skinType || "most skin types"}.`,
  };
}

function getProductImages(product) {
  return (
    product?.images || [
      product?.image,
      product?.image,
      product?.image,
      product?.image,
    ]
  ).filter(Boolean);
}

function getStores(product) {
  return STORE_OPTIONS.map((store) => ({
    ...store,
    price: product?.price,
  }));
}

function getComparableProducts(product, content) {
  const recommendations = Array.isArray(content?.recommendations)
    ? content.recommendations
    : Array.isArray(content?.sections)
      ? content.sections.flatMap((section) => section.products || [])
      : [];

  const similarProducts = recommendations.filter(
    (item) => item.id !== product.id && item.category === product.category,
  );

  return [product, ...similarProducts.slice(0, 2)];
}

function ThumbnailButton({ src, alt, isActive, onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`overflow-hidden rounded-[16px] border transition ${
        isActive
          ? "border-[#BE123C] shadow-[0_10px_24px_rgba(190,18,60,0.12)]"
          : "border-[#EEF2F6] hover:border-[#F4DCE7]"
      }`}
    >
      <img src={src} alt={alt} className="h-14 w-14 object-cover" />
    </button>
  );
}

export default function SkincareProductSidebar({
  product,
  selectedProduct,
  content,
  onClose,
}) {
  const activeProduct = product || selectedProduct;
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [showAllStores, setShowAllStores] = useState(false);

  const productImages = useMemo(
    () => getProductImages(activeProduct),
    [activeProduct],
  );
  const preset = useMemo(() => getPreset(activeProduct), [activeProduct]);
  const stores = useMemo(() => getStores(activeProduct), [activeProduct]);
  const compareProducts = useMemo(
    () => getComparableProducts(activeProduct, content),
    [activeProduct, content],
  );

  useEffect(() => {
    setCurrentImageIndex(0);
    setShowAllStores(false);
  }, [activeProduct?.id]);

  if (!activeProduct) {
    return null;
  }

  const activeImage = productImages[currentImageIndex] || activeProduct.image;
  const visibleStores = showAllStores ? stores : stores.slice(0, 4);

  return (
    <div className="h-full min-h-0 overflow-hidden rounded-[28px] border border-[#E7ECF4] bg-white shadow-[0_18px_34px_rgba(15,23,42,0.05)]">
      <div className="flex h-full min-h-0 flex-col">
        <div className="sticky top-0 z-10 border-b border-[#EEF2F7] bg-white/95 px-5 py-4 backdrop-blur-xl">
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0">
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#BE123C]">
                {activeProduct.category || "Skincare pick"}
              </p>
              <h2 className="mt-2 text-[20px] font-semibold leading-[1.2] tracking-[-0.04em] text-[#111827]">
                {activeProduct.title}
              </h2>
              <p className="mt-1 text-[13px] text-[#667085]">
                {activeProduct.subtitle}
              </p>
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close product details"
              className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#E7ECF4] bg-white text-[#667085] transition hover:border-[#F4DCE7] hover:text-[#111827]"
            >
              <X size={16} />
            </button>
          </div>
        </div>

        <div className="flex-1 min-h-0 overflow-y-auto overscroll-contain px-5 py-5">
          <div className="space-y-5">
            <section className="rounded-[24px] border border-[#F2E8EE] bg-[linear-gradient(180deg,#FFFDFE_0%,#FFF6F9_100%)] p-5">
              <div className="overflow-hidden rounded-[22px] border border-[#F3E8EE] bg-white">
                <img
                  src={activeImage}
                  alt={activeProduct.title}
                  className="h-[260px] w-full object-cover"
                />
              </div>

              <div className="mt-4 flex items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      setCurrentImageIndex((prev) =>
                        prev === 0 ? productImages.length - 1 : prev - 1,
                      )
                    }
                    className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#E7ECF4] bg-white text-[#667085] transition hover:border-[#F4DCE7] hover:text-[#111827]"
                  >
                    <ChevronLeft size={16} />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setCurrentImageIndex((prev) =>
                        prev === productImages.length - 1 ? 0 : prev + 1,
                      )
                    }
                    className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#E7ECF4] bg-white text-[#667085] transition hover:border-[#F4DCE7] hover:text-[#111827]"
                  >
                    <ChevronRight size={16} />
                  </button>
                </div>

                <p className="text-[12px] text-[#98A2B3]">
                  Image {currentImageIndex + 1}/{productImages.length}
                </p>
              </div>

              <div className="mt-4 flex flex-wrap gap-2">
                {productImages.map((image, index) => (
                  <ThumbnailButton
                    key={`${activeProduct.id}-${index}`}
                    src={image}
                    alt={`${activeProduct.title} preview ${index + 1}`}
                    isActive={index === currentImageIndex}
                    onClick={() => setCurrentImageIndex(index)}
                  />
                ))}
              </div>

              <div className="mt-5 flex flex-wrap items-center gap-3 text-[13px] text-[#667085]">
                <span className="inline-flex items-center gap-1 font-semibold text-[#111827]">
                  <Star size={13} className="fill-[#FDB022] text-[#FDB022]" />
                  {activeProduct.rating}
                </span>
                <span>({activeProduct.reviews}) reviews</span>
                <span className="inline-flex items-center gap-1 rounded-full bg-[#ECFDF3] px-2.5 py-1 text-[11px] font-semibold text-[#027A48]">
                  <ShieldCheck size={12} />
                  Editor noted
                </span>
              </div>

              <div className="mt-4 flex flex-wrap items-end gap-3">
                <p className="text-[30px] font-semibold leading-none tracking-[-0.05em] text-[#111827]">
                  {formatPrice(activeProduct.price)}
                </p>
                {activeProduct.originalPrice ? (
                  <p className="text-[15px] text-[#98A2B3] line-through">
                    {formatPrice(activeProduct.originalPrice)}
                  </p>
                ) : null}
                {activeProduct.discount ? (
                  <p className="text-[14px] font-semibold text-[#12B76A]">
                    {activeProduct.discount}% off
                  </p>
                ) : null}
              </div>

              <div className="mt-4 flex flex-wrap gap-2">
                <span className="rounded-full bg-[#EEF2FF] px-3 py-1.5 text-[12px] font-medium text-[#3B5BDB]">
                  Best for {activeProduct.skinType}
                </span>
                {(activeProduct.tags || []).slice(0, 3).map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-[#F4E5EC] bg-white px-3 py-1.5 text-[12px] font-medium text-[#9F1239]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </section>

            <section className="rounded-[24px] border border-[#E8ECF4] bg-white p-5 shadow-[0_10px_28px_rgba(15,23,42,0.04)]">
              <div className="flex items-start gap-3">
                <span className="mt-0.5 flex h-11 w-11 shrink-0 items-center justify-center rounded-[16px] bg-[#FFF1F4] text-[#BE123C]">
                  <Sparkles size={18} />
                </span>
                <div className="min-w-0">
                  <p className="text-[16px] font-semibold tracking-[-0.02em] text-[#111827]">
                    Why this pick stands out
                  </p>
                  <p className="mt-2 text-[13px] leading-[1.7] text-[#667085]">
                    {activeProduct.description || preset.summary}
                  </p>
                </div>
              </div>

              <div className="mt-5 space-y-3">
                {preset.keyBenefits.map((benefit) => (
                  <div key={benefit} className="flex items-start gap-3">
                    <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-[14px] bg-[#F8FAFF] text-[#BE123C]">
                      <ShieldCheck size={15} />
                    </span>
                    <p className="text-[13px] leading-[1.65] text-[#475467]">{benefit}</p>
                  </div>
                ))}
              </div>
            </section>

            <section className="rounded-[24px] border border-[#E8ECF4] bg-white p-5 shadow-[0_10px_28px_rgba(15,23,42,0.04)]">
              <p className="text-[16px] font-semibold tracking-[-0.02em] text-[#111827]">
                Formula focus
              </p>

              <div className="mt-4 grid gap-3 sm:grid-cols-3">
                <div className="rounded-[18px] border border-[#EEF2F7] bg-[#FCFDFE] px-4 py-4">
                  <span className="flex h-10 w-10 items-center justify-center rounded-[14px] bg-[#FFF1F4] text-[#BE123C]">
                    <Droplets size={16} />
                  </span>
                  <p className="mt-3 text-[13px] font-semibold text-[#111827]">
                    Best for
                  </p>
                  <p className="mt-2 text-[12px] leading-[1.65] text-[#667085]">
                    {preset.bestFor}
                  </p>
                </div>

                <div className="rounded-[18px] border border-[#EEF2F7] bg-[#FCFDFE] px-4 py-4">
                  <span className="flex h-10 w-10 items-center justify-center rounded-[14px] bg-[#EEF2FF] text-[#4F46E5]">
                    <FlaskConical size={16} />
                  </span>
                  <p className="mt-3 text-[13px] font-semibold text-[#111827]">
                    Category
                  </p>
                  <p className="mt-2 text-[12px] leading-[1.65] text-[#667085]">
                    {activeProduct.category}
                  </p>
                </div>

                <div className="rounded-[18px] border border-[#EEF2F7] bg-[#FCFDFE] px-4 py-4">
                  <span className="flex h-10 w-10 items-center justify-center rounded-[14px] bg-[#ECFDF3] text-[#027A48]">
                    <Leaf size={16} />
                  </span>
                  <p className="mt-3 text-[13px] font-semibold text-[#111827]">
                    Routine fit
                  </p>
                  <p className="mt-2 text-[12px] leading-[1.65] text-[#667085]">
                    Works well in simple morning and evening routines.
                  </p>
                </div>
              </div>

              <div className="mt-5 flex flex-wrap gap-2">
                {preset.keyIngredients.map((ingredient) => (
                  <span
                    key={ingredient}
                    className="rounded-full border border-[#EEF2F7] bg-[#F8FAFC] px-3 py-1.5 text-[12px] font-medium text-[#475467]"
                  >
                    {ingredient}
                  </span>
                ))}
              </div>
            </section>

            <section className="rounded-[24px] border border-[#E8ECF4] bg-white p-5 shadow-[0_10px_28px_rgba(15,23,42,0.04)]">
              <div className="flex items-center justify-between gap-3">
                <p className="text-[16px] font-semibold tracking-[-0.02em] text-[#111827]">
                  Where to buy
                </p>
                <span className="text-[12px] text-[#98A2B3]">
                  {stores.length} stores
                </span>
              </div>

              <div className="mt-4 space-y-3">
                {visibleStores.map((store) => (
                  <div
                    key={store.name}
                    className="flex items-center justify-between gap-3 rounded-[18px] border border-[#EEF2F7] bg-[#FCFDFE] px-4 py-3"
                  >
                    <div className="flex min-w-0 items-center gap-3">
                      <span
                        className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-[12px] font-semibold ${store.accent}`}
                      >
                        {store.code}
                      </span>
                      <div className="min-w-0">
                        <p className="text-[13px] font-semibold text-[#111827]">
                          {store.name}
                        </p>
                        <p className="mt-1 text-[12px] text-[#667085]">
                          {formatPrice(store.price)}
                        </p>
                      </div>
                    </div>

                    <a
                      href={store.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex h-9 shrink-0 items-center gap-1 rounded-full bg-[#F5F7FF] px-3.5 text-[12px] font-semibold text-[#4F46E5] transition hover:bg-[#EEF2FF]"
                    >
                      Visit
                      <ExternalLink size={13} />
                    </a>
                  </div>
                ))}
              </div>

              <button
                type="button"
                onClick={() => setShowAllStores((prev) => !prev)}
                className="mt-4 text-[13px] font-medium text-[#667085] transition hover:text-[#111827]"
              >
                {showAllStores ? "Show fewer stores" : `+ ${stores.length - visibleStores.length} more stores`}
              </button>
            </section>

            <section className="rounded-[24px] border border-[#E8ECF4] bg-white p-5 shadow-[0_10px_28px_rgba(15,23,42,0.04)]">
              <div className="flex items-center justify-between gap-3">
                <p className="text-[16px] font-semibold tracking-[-0.02em] text-[#111827]">
                  Compare with
                </p>
                <span className="inline-flex items-center gap-1 text-[12px] text-[#98A2B3]">
                  <SunMedium size={13} />
                  same category
                </span>
              </div>

              <div className="mt-4 flex gap-3 overflow-x-auto pb-1 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
                {compareProducts.map((item) => (
                  <div
                    key={item.id}
                    className="flex h-[214px] w-[138px] shrink-0 flex-col rounded-[20px] border border-[#EEF2F7] bg-[#FCFDFE] p-3"
                  >
                    <div className="overflow-hidden rounded-[16px] bg-white">
                      <img
                        src={item.image}
                        alt={item.title}
                        className="h-[94px] w-full object-cover"
                      />
                    </div>
                    <p className="mt-3 line-clamp-3 text-[12px] font-medium leading-[1.5] text-[#111827]">
                      {item.title}
                    </p>
                    <p className="mt-auto text-[15px] font-semibold text-[#111827]">
                      {formatPrice(item.price)}
                    </p>
                    <p className="mt-1 inline-flex items-center gap-1 text-[12px] text-[#667085]">
                      <Star size={12} className="fill-[#FDB022] text-[#FDB022]" />
                      {item.rating}
                    </p>
                  </div>
                ))}
              </div>

              <button
                type="button"
                onClick={() => {
                  localStorage.setItem("showSkincareCompareQuery", "true");
                  localStorage.setItem(
                    "compareProducts",
                    JSON.stringify(compareProducts),
                  );
                }}
                className="mt-4 inline-flex h-[46px] w-full items-center justify-center gap-2 rounded-full bg-[#F5F7FF] text-[15px] font-semibold text-[#4F46E5] transition hover:bg-[#EEF2FF]"
              >
                Compare these picks
                <ArrowRight size={16} />
              </button>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}
