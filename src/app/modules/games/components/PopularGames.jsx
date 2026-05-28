"use client";

import { Flame, Star } from "lucide-react";

export default function PopularGames({ games = [] }) {
  const popularGames = Array.isArray(games) ? games : [];

  return (
    <section className="space-y-4">
      <div>
        <h1 className="flex items-center gap-2 text-[20px] font-semibold">
          Most Popular Games Right Now
          <span>
            <Flame size={24} className="fill-orange-500 text-yellow-300" />
          </span>
        </h1>

        <p className="mt-1 text-[#667085]">
          The games everyone&apos;s playing and talking about this month.
        </p>
      </div>

      <div className="flex gap-3 ">
        {popularGames.map((game) => (
          <article
            key={game.id}
            className="flex cursor-pointer flex-col rounded-[18px] border border-[#D8E4F2] bg-[#FFFDFC] px-2 py-2 transition-all duration-300 hover:-translate-y-1 hover:border-[#C7D6F8] hover:shadow-[0_18px_34px_rgba(15,23,42,0.05)]"
          >
            <img
              src={game.image}
              alt={game.title}
              className="h-40 w-full rounded-xl object-cover"
            />
            <div className="mt-3 px-2 min-w-0 flex-1">
              {/* <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#7C3AED]">
                {game.source}
              </p> */}
              <h3 className="mt-2 text-[18px] font-semibold text-[#111827] line-clamp-1">
                {game.title}
              </h3>
              <p className="mt-1 text-[13px] leading-normal text-[#667085] line-clamp-2">
                {game.description ||
                  game.ansiReason ||
                  "Popular game recommendation with strong replay value and broad appeal."}
              </p>
              {/* <p className="mt-2 text-[12px] text-[#4B5563]">
                {game.genre} • {game.platformLabel}
              </p> */}

              <div className="mt-3 flex items-center gap-1 text-[12px] font-semibold text-[#111827]">
                <Star size={16} className="fill-[#FBBF24] text-[#FBBF24]" />
                <span>{Number(game.rating || 0).toFixed(1)} /5</span>
              </div>

              <p className="text-[14px] mt-2 font-semibold text-[#111827]  ">
                {game.player} players
              </p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
