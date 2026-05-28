"use client";

import { Star } from "lucide-react";

export default function GameCard({ game, onSelect }) {
  const handleSelect = () => {
    if (typeof onSelect === "function") {
      onSelect(game);
    }
  };

  return (
    <article
      role="button"
      tabIndex={0}
      onClick={handleSelect}
      onKeyDown={(event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          handleSelect();
        }
      }}
      className=" relative flex flex-row cursor-pointer  rounded-[14px]"
    >
      <div className=" overflow-hidden  w-full h-100">
        <img
          src={game.image}
          alt={game.title}
          className="absolute inset-0 h-full w-full object-cover rounded-[14px]  "
        />
        {/* <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-black/10 backdrop-blur-[1px]" /> */}

        <div className="relative z-10 flex h-full flex-col justify-end p-5 text-white">
          <div className="flex items-start justify-between gap-4">
            <div>
              {/* <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#C4B5FD]">
                {game.source}
              </p> */}

              <h3 className="mt-2 text-[20px] font-medium  text-white">
                {game.title}
              </h3>

              {/* <p className="mt-1 text-[13px] text-gray-200">
                {game.genre} • {game.releaseDate} • {game.platformLabel}
              </p> */}
            </div>
          </div>

          <p className="mt-3 text-[15px] font-medium leading-[1.6] text-white line-clamp-2">
            {game.description}
          </p>

          <span className=" self-start  flex  px-2.5 py-1 text-[10px] font-bold text-white items-center gap-2">
            <span>
              <Star size={18} className="fill-yellow-300 text-yellow-300" />
            </span>{" "}
            {game.rating.toFixed(1)}
          </span>

          {/* <div className="mt-4 flex flex-wrap gap-2">
            {(game.tags || []).map((tag) => (
              <span
                key={`${game.id}-${tag}`}
                className="rounded-full bg-white/20 px-2.5 py-1 text-[10px] font-semibold text-white backdrop-blur"
              >
                {tag}
              </span>
            ))}
          </div> */}

          {/* <div className="mt-4 flex items-center gap-3 text-[12px]">
            <span className="inline-flex items-center gap-1 rounded-full bg-yellow-400/20 px-2.5 py-1 font-semibold text-yellow-200">
              <Star size={12} className="fill-yellow-300 text-yellow-300" />
              {game.rating.toFixed(1)} player rating
            </span>

            <span className="rounded-full bg-white/20 px-2.5 py-1 font-semibold text-white">
              {game.developer}
            </span>
          </div> */}

          {/* <p className="mt-3 text-[12px] font-semibold text-[#DDD6FE]">
            {game.ansiReason}
          </p> */}
        </div>
      </div>
    </article>
  );
}
