"use client";

import { ChevronLeft, ChevronRight, Star, X, 
  Droplets,
  ShieldCheck,
  Leaf,
  Sparkles, } from "lucide-react";
import { useMemo, useState } from "react";

export default function SkincareProductSidebar({ product, onClose }) {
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
  const [showMoreStores, setShowMoreStores] = useState(false);

const [activeStoreUrl, setActiveStoreUrl] = useState(null);

  const handleNextImage = () => {
    setCurrentImageIndex((prev) =>
      prev === productImages.length - 1 ? 0 : prev + 1,
    );
  };

  const handlePrevImage = () => {
    setCurrentImageIndex((prev) =>
      prev === 0 ? productImages.length - 1 : prev - 1,
    );
  };
 const stores = [
  {
    name: "Minimalist Official",
    icon: "M",
    iconBg: "bg-[#111827]",
    iconColor: "text-white",
    price: product.price,
    url: "https://beminimalist.co",
  },
  {
    name: "Amazon.in",
    icon: "/store-icons/amazon.png",
    isImage: true,
    price: product.price,
    url: "https://amazon.in",
  },
  {
    name: "Nykaa",
    icon: "N",
    iconBg: "bg-[#FF5CA8]",
    iconColor: "text-white",
    price: product.price,
    url: "https://nykaa.com",
  },
  {
    name: "Flipkart",
    icon: "/store-icons/flipkart.png",
    isImage: true,
    price: product.price,
    url: "https://flipkart.com",
  },
  {
    name: "Tira",
    icon: "T",
    iconBg: "bg-[#E11D48]",
    iconColor: "text-white",
    price: product.price,
    url: "https://tirabeauty.com",
  },
  {
    name: "Purplle",
    icon: "P",
    iconBg: "bg-[#7C3AED]",
    iconColor: "text-white",
    price: product.price,
    url: "https://purplle.com",
  },
  {
    name: "Myntra Beauty",
    icon: "https://cdn.worldvectorlogo.com/logos/myntra-1.svg",
    price: product.price,
    url: "https://www.myntra.com",
  },
];


let compareProducts = [product];

if (product.category === "Moisturizer") {
  compareProducts = [
    product,

    {
      title: "Ceramide Barrier Cream",
      image:
        "https://images.unsplash.com/photo-1611080541599-8c6dbde6ed28",
      price: 699,
      rating: 4.8,
    },

    {
      title: "Pond's Super Light Gel",
      image:
        "https://images.unsplash.com/photo-1596755389378-c31d21fd1273",
      price: 299,
      rating: 4.3,
    },
  ];
}

if (product.category === "Serum") {
  compareProducts = [
    product,

    {
      title: "Niacinamide Glow Serum",
      image:
        "https://images.unsplash.com/photo-1571781926291-c477ebfd024b",
      price: 620,
      rating: 4.7,
    },

    {
      title: "2% Salicylic Acid Serum",
      image:
        "https://images.unsplash.com/photo-1620916566398-39f1143ab7be",
      price: 549,
      rating: 4.6,
    },
  ];
}

if (product.category === "Cleanser") {
  compareProducts = [
    product,

    {
      title: "Tea Tree Acne Cleanser",
      image:
        "https://images.unsplash.com/photo-1556228578-567ba127e37f",
      price: 349,
      rating: 4.3,
    },

    {
      title: "Gentle Milk Cleanser",
      image:
        "https://images.unsplash.com/photo-1556228720-195a672e8a03",
      price: 299,
      rating: 4.2,
    },
  ];
}
// features  tag + title
const featureTitles = [
  ...(product.tags || []),

  product.category,
  product.skinType,
  product.subtitle,
].slice(0, 4);

//  key benefits 
let keyBenefits = [];

if (product.category === "Moisturizer") {
  keyBenefits = [
    "Deeply hydrates dry skin.",
    "Strengthens skin barrier.",
    "Locks moisture for long hours.",
    "Helps reduce flakiness.",
  ];
}

if (product.category === "Serum") {
  keyBenefits = [
    "Targets acne marks effectively.",
    "Improves overall skin texture.",
    "Controls excess oil production.",
    "Boosts glow and brightness.",
  ];
}

if (product.category === "Cleanser") {
  keyBenefits = [
    "Removes dirt and excess oil.",
    "Cleans skin without dryness.",
    "Helps unclog pores gently.",
    "Suitable for daily cleansing.",
  ];
}

if (product.category === "Sunscreen") {
  keyBenefits = [
    "Protects from harmful UV rays.",
    "Prevents tanning and sun damage.",
    "Lightweight non-greasy texture.",
    "Suitable for everyday outdoor use.",
  ];
}

if (product.category === "Toner") {
  keyBenefits = [
    "Refreshes and hydrates skin.",
    "Balances skin after cleansing.",
    "Helps calm sensitive skin.",
    "Improves product absorption.",
  ];
}

// key indgredient 
let keyIngredients = [];

if (product.category === "Moisturizer") {
  keyIngredients = [
    "Ceramides",
    "Hyaluronic Acid",
    "Peptides",
    "Squalane",
  ];
}

if (product.category === "Serum") {
  keyIngredients = [
    "Niacinamide",
    "Salicylic Acid",
    "Zinc PCA",
    "Vitamin C",
  ];
}

if (product.category === "Cleanser") {
  keyIngredients = [
    "Tea Tree",
    "Salicylic Acid",
    "Green Tea",
    "Aloe Vera",
  ];
}

if (product.category === "Sunscreen") {
  keyIngredients = [
    "SPF 50",
    "PA++++",
    "Vitamin E",
    "Ceramides",
  ];
}

if (product.category === "Toner") {
  keyIngredients = [
    "Rice Water",
    "Centella",
    "Niacinamide",
    "Rose Water",
  ];
}
  return (
    <div className="relative min-h-full bg-white px-5 py-5">
      {/* CLOSE BUTTON */}
      <button
        onClick={onClose}
        className="
    absolute
    right-5
    top-5
    z-20
    flex
    h-10
    w-10
    items-center
    justify-center
    rounded-full
    text-[#667085]
    transition-all
    duration-200
    hover:bg-[#F5F7FA]
  "
      >
        <X size={20} />
      </button>

      {/* TOP */}
      {/* <div className="flex items-start justify-between gap-3">

        <div>
          <h2 className="text-[15px] font-semibold leading-6 text-[#202636]">
            {product.title}
          </h2>
        </div>

        <button className="text-[#667085]">
          <X size={18} />
        </button>
      </div> */}

      <h2 className="mb-6 text-[18px] font-semibold text-[#202636]">
        {product.title}
      </h2>
      {/* IMAGE CAROUSEL */}
      <div className="mt-3">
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
        <div className="mt-2 flex items-center justify-center gap-6">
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
      <div className="mt-4 flex items-center gap-3 text-[13px]">
        <div className="flex items-center gap-1">
          <Star size={14} className="fill-[#FDB022] text-[#FDB022]" />

          <span className="font-semibold text-[#202636]">{product.rating}</span>

          <span className="text-[#98A2B3]">({product.reviews})</span>
        </div>

        <div className="h-4 w-[1px] bg-[#E4E7EC]" />

        <p className="text-[#667085]">12K+ bought in past month</p>
      </div>

      {/* PRICE */}
      <div className="mt-3 flex items-center gap-3">
        <span className="text-[22px] font-bold tracking-[-0.04em] text-[#202636]">
          ₹{product.price}
        </span>

        {product.originalPrice ? (
          <span className="text-[14px] text-[#98A2B3] line-through">
            ₹{product.originalPrice}
          </span>
        ) : null}

        {product.discount ? (
          <span className="text-[16px] font-semibold text-[#12B76A]">
            {product.discount}% off
          </span>
        ) : null}
      </div>

      <p className="mt-0 text-[12px] text-[#667085]">Inclusive of all taxes</p>

      {/* SKIN TYPE */}
      <div className="mt-3 inline-flex rounded-[12px] bg-[#EEF2FF] px-2 py-1 text-[13px] font-medium text-[#3B5BDB]">
        Best for: {product.skinType}
      </div>

      {/* BENEFITS */}
      <div className="mt-4">
        <h3 className="text-[14px] font-semibold text-[#202636]">
          Key benefits
        </h3>

        <div className="mt-4 space-y-1 text-[10px] ">
          {keyBenefits.map((benefit, index) => (
            <div key={index} className="flex items-start gap-3">
              <div className="mt-[1px] text-[#667085] ">✓</div>

              <p className="text-[14px] leading-6 text-[#475467]">{benefit}</p>
            </div>
          ))}
        </div>
      </div>

      {/* INGREDIENTS */}
      <div className="mt-4">
        <h3 className="text-[16px] font-semibold text-[#202636]">
          Key ingredients
        </h3>

        <div className="mt-2 flex flex-wrap gap-2">
          {keyIngredients.map(
            (ingredient, index) => (
              <div
                key={index}
                className="
                rounded-full
                bg-[#F5F7FA]
                px-2
                py-1
                text-[13px]
                font-medium
                text-[#475467]
              "
              >
                 {ingredient}
              </div>
            ),
          )}
        </div>
      </div>
      {/* ABOUT PRODUCT */}
      <div className="mt-4 border-t border-[#EEF2F6] pt-4">
        <h3 className="text-[16px] font-semibold text-[#202636]">
          About this product
        </h3>

        <p className="mt-2 text-[13px] leading-6 text-[#667085]">
          {product.description ||
            "A lightweight, fast-absorbing skincare product designed to hydrate, protect, and improve overall skin texture without irritation."}
        </p>

        
    {/* FEATURES */}
{/* FEATURES */}
<div className="mt-4 grid grid-cols-4 gap-4">

  {featureTitles.map((title, index) => {

    const icons = ["✨", "🛡️", "💧", "🌿"];

    return (
      <div
        key={index}
        className="flex  flex-col items-center text-center"
      >

        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#F5F7FF] text-[20px]">
          {icons[index]}
        </div>

        <p className="mt-2 text-[12px] font-medium leading-5 text-[#475467]">
          {title}
        </p>

      </div>
    );
  })}

</div>
      </div>

      {/* WHERE TO BUY */}
      <div className="mt-4 border-t border-[#EEF2F6] pt-4">
        <h3 className="text-[16px] font-semibold text-[#202636]">
          Where to buy
        </h3>

        <div className="mt-5 space-y-4">
          {(showMoreStores ? stores : stores.slice(0, 4)).map(
  (store, index) => (
    <div
      key={index}
      className="flex items-center justify-between"
    >

      {/* LEFT */}
      <div className="flex items-center gap-3">

        <div className="flex h-10 w-10 items-center justify-center overflow-hidden rounded-full bg-white border border-[#EEF2F6]">

          <img
  src={store.icon}
  alt={store.name}
  className="h-5 w-5 object-contain"
  onError={(e) => {
    e.currentTarget.style.display = "none";
  }}
/>

        </div>

        <p className="text-[14px] font-medium text-[#344054]">
          {store.name}
        </p>

      </div>

      {/* RIGHT */}
      <div className="flex items-center gap-4">

        <p className="text-[14px] font-semibold text-[#202636]">
          ₹{store.price}
        </p>

        <button
          onClick={() => window.open(store.url, "_blank")}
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
  )
)}
        </div>

       <button
  onClick={() =>
    setShowMoreStores((prev) => !prev)
  }
  className="mt-6 text-[14px] font-medium text-[#667085]"
>
  {showMoreStores
    ? "Show less"
    : "+ 3 more stores"}
</button>

{/* STORE WEBVIEW */}
{/* {activeStoreUrl ? (
  <div className="fixed inset-0 z-50 bg-white"> */}

    {/* TOP BAR */}
    {/* <div className="flex items-center justify-between border-b border-[#EEF2F6] px-5 py-4">

      <p className="text-[15px] font-semibold text-[#202636]">
        Store Preview
      </p>

      <button
        onClick={() => setActiveStoreUrl(null)}
        className="text-[#667085]"
      >
        <X size={20} />
      </button>

    </div> */}

    {/* WEBSITE */}
    {/* <iframe
      src={activeStoreUrl}
      className="h-[calc(100vh-70px)] w-full"
    />

  </div>
) : null} */}

      </div>
      {/* COMPARE WITH */}
      <div className="mt-5 border-t border-[#EEF2F6] pt-3">
        <h3 className="text-[16px] font-semibold text-[#202636]">
          Compare with
        </h3>

        

        <div className="mt-3 flex gap-3 overflow-x-auto no-scrollbar">
          {compareProducts.map((item, index) => (
            <div
              key={index}
             className="
flex
h-[220px]
w-[120px]
flex-col
justify-between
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

              <p className="mt-2 line-clamp-3 text-[12px] font-medium leading-5 text-[#202636]">
                {item.title}
              </p>

              <p className="mt-1 text-[16px] font-semibold text-[#202636]">
                ₹{item.price}
              </p>

              <div className="mt-1 flex items-center gap-1">
                <span className="text-[13px] text-[#202636]">
                  {item.rating}
                </span>

                <Star size={12} className="fill-[#FDB022] text-[#FDB022]" />
              </div>
            </div>
          ))}
        </div>

        {/* BUTTON */}
       <button
  onClick={() => {
    localStorage.setItem(
      "showSkincareCompareQuery",
      "true"
    );

    localStorage.setItem(
      "compareProducts",
      JSON.stringify(compareProducts)
    );
  }}
  className="
    mt-4
    flex
    w-full
    items-center
    justify-center
    rounded-full
    bg-[#F5F7FF]
    py-2
    px-1
    text-[15px]
    font-semibold
    text-[#4F46E5]
  "
>
  Compare all 3
</button>
      </div>

      {/* SAVED TO */}
      <div className="mt-4 border-t border-[#EEF2F6] pt-4">
        <h3 className="text-[16px] font-semibold text-[#202636]">Saved to</h3>

        <div className="mt-3 flex items-center gap-4">
          <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#F5F7FA]">
            📁
          </div>

          <div>
            <p className="text-[14px] font-medium text-[#202636]">
              Acne care routine
            </p>

            <p className="mt-1 text-[13px] text-[#98A2B3]">
              Private collection
            </p>
          </div>
        </div>

        <button
          className="
      mt-3
      flex
      w-full
      items-center
      justify-center
      rounded-full
      bg-[#F5F7FF]
      py-2
      px-1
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
