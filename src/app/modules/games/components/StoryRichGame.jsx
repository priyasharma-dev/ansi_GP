"use client";

import { useMemo, useState } from "react";
import { ChevronLeft, ChevronRight, Link, Star } from "lucide-react";

const ITEMS_PER_PAGE = 3;

export default function RelatedGamesCarousel({ games = [] }) {
  const [page, setPage] = useState(0);

  const totalPages = Math.ceil(games.length / ITEMS_PER_PAGE);

  const visibleGames = useMemo(() => {
    const start = page * ITEMS_PER_PAGE;
    return games.slice(start, start + ITEMS_PER_PAGE);
  }, [games, page]);

  const handleNext = () => {
    if (page < totalPages - 1) {
      setPage((current) => current + 1);
    }
  };

  const handlePrev = () => {
    if (page > 0) {
      setPage((current) => current - 1);
    }
  };

  return (
    <section className="overflow-hidden  px-5 py-5">
      <div className=" gap-3">
        <h4 className="flex items-center gap-2 text-[18px] font-semibold text-[#111827]">
          Story-Rich Games You Might Love
        </h4>

        <p className="mt-1 text-[#667085]">
          Based on your prefrence for story-rich games
        </p>

        {/* <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handlePrev}
            disabled={page === 0}
            className="flex h-8 w-8 items-center justify-center rounded-full border border-[#E5E7EB] bg-white disabled:cursor-not-allowed disabled:opacity-40"
          >
            <ChevronLeft size={16} />
          </button>

          <button
            type="button"
            onClick={handleNext}
            disabled={page >= totalPages - 1}
            className="flex h-8 w-8 items-center justify-center rounded-full border border-[#E5E7EB] bg-white disabled:cursor-not-allowed disabled:opacity-40"
          >
            <ChevronRight size={16} />
          </button>
        </div> */}
      </div>

      {/* <div className="mt-4 grid gap-3 md:grid-cols-3">
        {visibleGames.map((game) => (
          <div
            key={game.id}
            className="rounded-[20px] border border-[#F3F4F6] bg-white p-3"
          >
            <img
              src={game.image}
              alt={game.title}
              className="h-24 w-full rounded-[16px] object-cover"
            />

            <div className="mt-3">
              <p className="text-[12px] font-semibold uppercase tracking-[0.16em] text-[#7C3AED]">
                {game.genre}
              </p>
              <h5 className="mt-1 text-[15px] font-semibold text-[#111827]">
                {game.title}
              </h5>
              <div className="mt-2 flex items-center gap-2 text-[12px] font-semibold text-[#111827]">
                <Star size={12} className="fill-[#FBBF24] text-[#FBBF24]" />
                <span>{game.rating.toFixed(1)}</span>
              </div>
            </div>
          </div>
        ))}
      </div> */}
    </section>
  );
}
