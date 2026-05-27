"use client";

import { ChevronLeft, ChevronRight, ThumbsUp } from "lucide-react";
import { useEffect, useRef, useState } from "react";

export default function PeopleReview() {
  const scrollRef = useRef(null);

  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  const reviews = [
    {
      id: "1",
      title: "r/movies",
      review:
        "I loved the movie The Matrix. It was so intense and thought-provoking.",
      likes: "8.1k",
      avatar:
        "https://www.logo.wine/a/logo/Reddit/Reddit-Logomark-Color-Logo.wine.svg",
    },
    {
      id: "2",
      title: "IMDb Users",
      likes: "12.5k",
      review: "One of the most mind-bending sci-fi films ever created.",
      avatar:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSBEQ4UNcsVXuuiDtDLDWZHK07mXi7jYKIT2g&s",
    },
    {
      id: "3",
      title: "Rotten Tomatoes",
      likes: "5.6k",
      review:
        "Brilliant visuals, storytelling and unforgettable action scenes.",
      avatar:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSS6pvCWA1GojzNMRvkt_Y_vr6esYsAWLpA8A&s",
    },
  ];

  const updateScrollState = () => {
    if (!scrollRef.current) return;

    const container = scrollRef.current;

    setCanScrollLeft(container.scrollLeft > 0);

    setCanScrollRight(
      container.scrollLeft + container.clientWidth < container.scrollWidth - 5,
    );
  };

  const scroll = (direction) => {
    if (!scrollRef.current) return;

    const container = scrollRef.current;

    const scrollAmount =
      window.innerWidth < 768 ? container.clientWidth - 40 : 380;

    container.scrollBy({
      left: direction === "left" ? -scrollAmount : scrollAmount,
      behavior: "smooth",
    });
  };

  useEffect(() => {
    updateScrollState();

    const container = scrollRef.current;

    if (!container) return;

    container.addEventListener("scroll", updateScrollState);

    window.addEventListener("resize", updateScrollState);

    return () => {
      container.removeEventListener("scroll", updateScrollState);

      window.removeEventListener("resize", updateScrollState);
    };
  }, []);

  return (
    <section className="w-full overflow-hidden">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="text-[22px] font-semibold text-[#111827] md:text-[25px]">
          What people are saying
        </h1>

        <div className="flex items-center gap-2">
          <button
            onClick={() => scroll("left")}
            disabled={!canScrollLeft}
            className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[rgba(15,23,42,0.08)] bg-white transition hover:bg-[#F9FAFB] disabled:cursor-not-allowed disabled:opacity-40"
          >
            <ChevronLeft size={18} />
          </button>

          <button
            onClick={() => scroll("right")}
            disabled={!canScrollRight}
            className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[rgba(15,23,42,0.08)] bg-white transition hover:bg-[#F9FAFB] disabled:cursor-not-allowed disabled:opacity-40"
          >
            <ChevronRight size={18} />
          </button>
        </div>
      </div>

      {/* Cards */}
      <div
        ref={scrollRef}
        className="mt-5 flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-smooth pb-2 scrollbar-hide"
      >
        {reviews.map((review) => (
          <div
            key={review.id}
            className="
              min-w-[85%]
              sm:min-w-[420px]
              md:min-w-[380px]
              lg:min-w-[360px]
              snap-start
              rounded-[18px]
              border border-[rgba(15,23,42,0.08)]
              bg-white
              p-5
              transition-all
              duration-300
              hover:shadow-lg
            "
          >
            {/* Top */}
            <div className="flex items-center gap-3">
              <img
                src={review.avatar}
                alt={review.title}
                className="h-11 w-11 shrink-0 rounded-full object-cover"
              />

              <p className="text-[16px] font-semibold text-[#111827]">
                {review.title}
              </p>
            </div>

            {/* Review */}
            <p className="mt-4 line-clamp-4 text-[14px] leading-[1.7] text-[#667085]">
              {review.review}
            </p>

            <div className="mt-5 flex items-center gap-2  border-[rgba(15,23,42,0.06)] ">
              <ThumbsUp size={16} className="text-[#667085]" />

              <span className="text-[14px] font-medium text-[#667085]">
                {review.likes} Likes
              </span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
