"use client";

import { useEffect, useState } from "react";

export default function SkincareCompareResponse() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    const storedProducts =
      localStorage.getItem("compareProducts");

    if (storedProducts) {
      setProducts(JSON.parse(storedProducts));
    }
  }, []);

  if (!products.length) return null;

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
          Here are the best {products[0]?.category?.toLowerCase()} options worth comparing based on performance, ingredients, pricing, and daily skincare use.
        </p>

        {/* PRODUCTS */}
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">

          {products.map((product, index) => (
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
                ₹{product.price}
              </p>

              <div className="mt-2 flex items-center gap-1">

                <span className="text-[#F59E0B]">★</span>

                <span className="text-[15px] font-medium text-[#202636]">
                  {product.rating}
                </span>

              </div>

              <p className="mt-3 text-[15px] leading-7 text-[#667085]">
                {product.description}
              </p>

            </div>
          ))}

        </div>

      </div>

    </div>
  );
}