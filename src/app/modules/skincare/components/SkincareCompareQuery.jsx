"use client";

export default function SkincareCompareQuery() {
  return (
    <div className="mt-14">

      {/* USER QUERY */}
      <div className="flex justify-end">

        <div className="rounded-full bg-[#EEF2FF] px-5 py-3 text-[15px] font-medium text-[#202636]">
          Compare all 3
        </div>

      </div>

      {/* AI RESPONSE */}
      <div className="mt-10">

        <p className="max-w-[950px] text-[30px] leading-[46px] tracking-[-0.03em] text-[#202636]">
          If I had to compare 3 beginner-friendly skincare products for glow, acne marks, and daily barrier support, these would be my top picks.
        </p>

        {/* PRODUCTS */}
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">

          {[
            {
              title: "Minimalist Niacinamide Serum",
              image:
                "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?q=80&w=1200&auto=format&fit=crop",
              price: "₹549",
              rating: "4.4",
              store: "Myntra + others",
            },

            {
              title: "The Derma Co Salicylic Acid Serum",
              image:
                "https://images.unsplash.com/photo-1556228578-8c89e6adf883?q=80&w=1200&auto=format&fit=crop",
              price: "₹399",
              rating: "4.5",
              store: "Flipkart + others",
            },

            {
              title: "Dot & Key Barrier Repair Moisturizer",
              image:
                "https://images.unsplash.com/photo-1626784215021-2e39ccf971cd?q=80&w=1200&auto=format&fit=crop",
              price: "₹645",
              rating: "4.6",
              store: "Nykaa + others",
            },
          ].map((product, index) => (
            <div key={index}>

              <div className="overflow-hidden rounded-[28px] bg-[#F8FAFC]">

                <img
                  src={product.image}
                  alt={product.title}
                  className="h-[320px] w-full object-cover"
                />

              </div>

              <h3 className="mt-4 text-[21px] font-semibold leading-[32px] text-[#202636]">
                {product.title}
              </h3>

              <p className="mt-2 text-[16px] text-[#667085]">
                {product.price} • {product.store}
              </p>

              <div className="mt-2 flex items-center gap-1">

                <span className="text-[#F59E0B]">★</span>

                <span className="text-[15px] font-medium text-[#202636]">
                  {product.rating}
                </span>

              </div>

            </div>
          ))}

        </div>

      </div>

    </div>
  );
}