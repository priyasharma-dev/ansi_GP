"use client";

import { useMemo, useState } from "react";
import { ChevronLeft, ChevronRight, Link, Star } from "lucide-react";

const ITEMS_PER_PAGE = 3;

export default function RelatedMoviesCarousel({ movies = [] }) {
  const [page, setPage] = useState(0);

  const totalPages = Math.ceil(movies.length / ITEMS_PER_PAGE);

  const visibleMovies = useMemo(() => {
    const start = page * ITEMS_PER_PAGE;
    return movies.slice(start, start + ITEMS_PER_PAGE);
  }, [movies, page]);

  const handleNext = () => {
    if (page < totalPages - 1) {
      setPage((prev) => prev + 1);
    }
  };

  const handlePrev = () => {
    if (page > 0) {
      setPage((prev) => prev - 1);
    }
  };

  return (
    <section className="overflow-hidden rounded-[14px]">
      <div className="flex items-center justify-between py-4">
        <h4 className="flex items-center gap-2 text-[25px] font-semibold text-[#111827]">
          If you liked this, you might also like
          <span className="text-gray-400">
            <Link size={18} />
          </span>
        </h4>

        <div className="flex items-center gap-2">
          <button
            onClick={handlePrev}
            disabled={page === 0}
            className="flex h-9 w-9 items-center cursor-pointer justify-center rounded-full border border-gray-200 bg-white disabled:cursor-not-allowed disabled:opacity-40"
          >
            <ChevronLeft size={18} />
          </button>

          <button
            onClick={handleNext}
            disabled={page >= totalPages - 1}
            className="flex h-9 w-9 items-center cursor-pointer justify-center rounded-full border border-gray-200 bg-white disabled:cursor-not-allowed disabled:opacity-40"
          >
            <ChevronRight size={18} />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        {visibleMovies.map((movie) => (
          <MovieCard key={movie.id} movie={movie} />
        ))}
      </div>
    </section>
  );
}

function MovieCard({ movie }) {
  return (
    <div className="group flex overflow-hidden rounded-[18px]  ">
      <img
        src={movie.image}
        alt={movie.title}
        className="h-[120px] w-[120px] object-cover rounded-[12px] "
      />

      <div className="p-4">
        <h3 className="line-clamp-1 text-[18px] font-semibold tracking-[-0.03em] text-[#101828]">
          {movie.title}
        </h3>

        <p className="mt-1 text-[14px] text-[#667085]">{movie.year}</p>

        <div className="mt-3 flex items-center gap-2 font-semibold text-[#101828]">
          <Star size={16} className="fill-[#FBBF24] text-[#FBBF24]" />

          <span>{movie.rating}</span>
        </div>
      </div>
    </div>
  );
}
