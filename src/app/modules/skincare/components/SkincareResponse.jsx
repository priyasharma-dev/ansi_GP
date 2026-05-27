"use client";

import { useEffect, useState } from "react";

import {
  
  ShieldCheck,
  MessageSquareMore,
  Lightbulb,
} from "lucide-react";


export default function SkincareResponse({
  currentTime,
})

{


  return (
    <div className="mt-2 max-w-[920px]">

      {/* TOP ROW */}
      <div className="flex flex-col">

        

        {/* CONTENT */}
        <div className="flex-1">

          

          {/* DESCRIPTION */}
          <p className="mt-1 max-w-[760px] text-[15px] leading-[24px] text-[#202636]">
            For skincare under ₹2,000, the best picks balance gentle ingredients,
            barrier repair, sunscreen protection, and consistency instead of
            overloaded routines. Dermatologists recommend simpler routines with
            ceramides, niacinamide, vitamin C, and daily SPF.
          </p>

          {/* INSIGHTS */}
          <div className="mt-2 flex flex-wrap items-center gap-3 pl-0">

            <div className="flex items-center gap-2 rounded-full bg-[#F8FAFC] py-2 text-[14px] text-[#475467]">
  <ShieldCheck
    size={16}
    className="shrink-0"
  />

  <span>20+ products analyzed</span>
</div>

            <div className="flex items-center gap-2 rounded-full bg-[#F8FAFC] px-4 py-2 text-[14px] text-[#475467]">
              <MessageSquareMore size={16} />
              <span>15K+ reviews</span>
            </div>

            <div className="flex items-center gap-2 rounded-full bg-[#F8FAFC] px-4 py-2 text-[14px] text-[#475467]">
              <Lightbulb size={16} />
              <span>Expert insights</span>
            </div>

          </div>

          {/* TIME */}
          <p className="mt-1 text-[14px] text-[#A1A9B7]">
            {currentTime}
          </p>




        </div>
      </div>
    </div>
  );
}