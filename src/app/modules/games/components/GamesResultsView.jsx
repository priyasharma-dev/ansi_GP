"use client";

import { useEffect, useRef, useState } from "react";
import {
  ChevronLeft,
  ChevronRight,
  Link,
  Gamepad2,
  Trophy,
  Sparkles,
} from "lucide-react";

import GameCard from "./GameCard";
import RelatedGamesCarousel from "./StoryRichGame";
import PopularGames from "./PopularGames";

function InsightCard({ title, body, icon: Icon }) {
  return (
    <div className="flex items-start gap-3 border-r border-[#F1F5F9] px-5 py-5 last:border-r-0 max-md:border-r-0">
      <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-[14px] bg-[#F5F3FF] text-[#6D28D9]">
        <Icon size={18} />
      </span>
      <p className="text-[14px] leading-[1.65] text-[#475467]">
        <span className="font-semibold text-[#111827]">{title}</span> {body}
      </p>
    </div>
  );
}

function PlatformPill({ platform }) {
  return (
    <div className="flex min-h-20 items-center justify-center rounded-[18px] border border-[#E5E7EB] bg-white px-4 py-4 shadow-[0_8px_20px_rgba(15,23,42,0.04)]">
      <span className="text-[12px] font-semibold uppercase tracking-[0.16em] text-[#111827]">
        {platform.label}
      </span>
    </div>
  );
}

export default function GamesResultsView({ content, onSelectProduct }) {
  const games = Array.isArray(content?.results) ? content.results : [];
  const scrollRef = useRef(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(games.length > 0);

  const insightIcons = [Gamepad2, Trophy, Sparkles];

  useEffect(() => {
    const container = scrollRef.current;

    if (!container) return;

    const updateScrollState = () => {
      setCanScrollLeft(container.scrollLeft > 4);
      setCanScrollRight(
        container.scrollLeft + container.clientWidth <
          container.scrollWidth - 4,
      );
    };

    updateScrollState();
    container.addEventListener("scroll", updateScrollState, { passive: true });
    window.addEventListener("resize", updateScrollState);

    return () => {
      container.removeEventListener("scroll", updateScrollState);
      window.removeEventListener("resize", updateScrollState);
    };
  }, [games.length]);

  const scrollCarousel = (direction) => {
    const container = scrollRef.current;

    if (!container) return;

    const amount = Math.max(container.clientWidth * 0.78, 280);

    container.scrollBy({
      left: direction * amount,
      behavior: "smooth",
    });
  };

  return (
    <div className="w-full min-w-0 space-y-8">
      <section>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <div className="flex items-center gap-3">
              <h3 className="text-[18px] font-semibold text-[#111827] sm:text-[22px]">
                {content.sections?.[0]?.title}
              </h3>
              <Link size={16} className="text-blue-500" />
            </div>
            <p className="mt-2 text-[14px] text-[#667085]">
              {content.sections?.[0]?.description}
            </p>
          </div>
        </div>

        <div className="mt-5 relative">
          <div
            ref={scrollRef}
            className="-mx-1 overflow-x-auto pb-2 scrollbar-none  [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden"
          >
            <div className="flex snap-x snap-mandatory gap-4">
              {games.map((game) => (
                <div
                  key={game.id}
                  className="shrink-0 snap-start w-[84vw] max-w-[320px] sm:w-55"
                >
                  <GameCard game={game} onSelect={onSelectProduct} />
                </div>
              ))}
            </div>
          </div>

          {games.length > 1 && (
            <>
              <button
                type="button"
                onClick={() => scrollCarousel(-1)}
                disabled={!canScrollLeft}
                aria-label="Scroll games left"
                className="absolute  cursor-pointer  top-1/2  z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-[#E5E7EB] bg-white/90 text-[#111827] shadow-[0_10px_24px_rgba(15,23,42,0.16)] backdrop-blur transition hover:bg-white disabled:cursor-not-allowed disabled:opacity-40"
              >
                <ChevronLeft size={18} />
              </button>
              <button
                type="button"
                onClick={() => scrollCarousel(1)}
                disabled={!canScrollRight}
                aria-label="Scroll games right"
                className="absolute  cursor-pointer right-2 top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-[#E5E7EB] bg-white/90 text-[#111827] shadow-[0_10px_24px_rgba(15,23,42,0.16)] backdrop-blur transition hover:bg-white disabled:cursor-not-allowed disabled:opacity-40"
              >
                <ChevronRight size={18} />
              </button>
            </>
          )}
        </div>
      </section>

      <PopularGames games={games} />

      <RelatedGamesCarousel games={games} />
    </div>
  );
}
