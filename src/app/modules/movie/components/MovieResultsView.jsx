"use client";

import {
  ChevronDown,
  Link2,
  TrendingUp,
  ChartNoAxesCombined,
  Users,
} from "lucide-react";
import { useState } from "react";

import MovieCard from "./MovieCard";
import PeopleReview from "./PeopleReview";
import ExploreByMood from "./ExploreByMood";
import RelatedMoviesCarousel from "./relatedMovieCrousel";

function InsightCard({ title, body, icon: Icon }) {
  return (
    <div className="flex min-w-0  items-start gap-4 border-r border-[rgba(15,23,42,0.08)] px-5 py-5 last:border-r-0 max-md:border-r-0">
      <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-[14px] bg-[#F4F6FF] text-[#4F46E5]">
        <Icon size={20} />
      </span>
      <p className="text-[15px] leading-[1.65] text-[#475467]">
        <span className="font-semibold text-[#111827]">{title}</span> {body}
      </p>
    </div>
  );
}

function PlatformPill({ logo, id }) {
  return (
    <div className="flex min-h-21 min-w-0 items-center justify-center rounded-[18px] border border-[rgba(15,23,42,0.08)] bg-white px-4 py-4 shadow-[0_8px_20px_rgba(15,23,42,0.04)]">
      <img src={logo} alt={id} className="h-9 w-auto object-contain" />
    </div>
  );
}

export default function MovieResultsView({ content, onSelectProduct }) {
  const insightIcons = [TrendingUp, ChartNoAxesCombined, Users];
  const [expanded, setExpanded] = useState(false);
  const movies = expanded ? content.results : content.results.slice(0, 4);

  const handleMoreMovies = () => {
    setExpanded(true);
  };
  return (
    <div className="w-full min-w-0 space-y-8 ">
      <section>
        <div className="flex min-w-0 flex-wrap items-center gap-3">
          <h3 className="text-[18px] font-semibold text-[#111827] sm:text-[22px]">
            {content.sections?.[0]?.title}
          </h3>
          <Link2 size={16} className="text-[#98A2B3]" />
        </div>
        <p className="mt-2 text-[14px] text-[#667085]">
          {content.sections?.[0]?.description}
        </p>

        <div className="mt-5 space-y-4">
          {/* {(content.results || []).map((movie) => ( */}

          {movies.map((movie) => (
            <MovieCard
              key={movie.id}
              movie={movie}
              onSelect={onSelectProduct}
            />
          ))}
        </div>

        {!expanded && (
          <div className="mt-5 flex justify-center">
            <button
              type="button"
              onClick={handleMoreMovies}
              className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-[rgba(15,23,42,0.10)] bg-white px-5 py-2.5 text-[14px] font-medium text-[#344054] shadow-[0_8px_20px_rgba(15,23,42,0.04)] transition hover:scale-[1.02]"
            >
              Show more recommendations
              <ChevronDown size={16} />
            </button>
          </div>
        )}
      </section>

      <section className="overflow-hidden rounded-[14px] border border-[rgba(99,102,241,0.12)] bg-[#F8FAFF]">
        <div className="border-b border-[rgba(15,23,42,0.06)] px-5 py-4">
          <h4 className="text-[18px] font-semibold text-[#111827]">
            What ANSI noticed
          </h4>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3">
          {(content.insights || []).map((item, index) => {
            const Icon = insightIcons[index];
            return (
              <InsightCard
                key={item.title}
                title={item.title}
                body={item.body}
                icon={Icon}
              />
            );
          })}
        </div>
      </section>

      <section>
        <div className="flex min-w-0 flex-wrap items-center justify-between gap-3">
          <div className="flex min-w-0 items-center gap-3">
            <h4 className="text-[20px] font-semibold text-[#111827]">
              Where to watch
            </h4>

            <p className="text-[14px] text-[#667085]">
              All platforms that have these movies
            </p>
          </div>
        </div>

        <div className="mt-5 grid grid-cols-2 gap-3 md:grid-cols-3 xl:grid-cols-6">
          {(content.platforms || []).map((platform) => (
            <PlatformPill
              key={platform.id}
              logo={platform.logo}
              id={platform.id}
            />
          ))}
        </div>
      </section>

      {/* <section className="overflow-hidden rounded-[14px]   ">
        <div className="  py-4">
          <h4 className="text-[25px] font-semibold text-[#111827] flex items-center gap-2">
            {" "}
            If you liked this, you might also like
            <span className="text-gray-400">
              <Link />
            </span>
          </h4>
        </div>

        <div className="flex items-center gap-4">
          <div className="grid flex-1 grid-cols-1 md:grid-cols-3">
            {movies.slice(0, 3).map((movie) => (
              <div
                key={movie.id}
                className="flex min-w-0 flex-row items-center justify-center gap-3 rounded-[15px] px-5 py-4"
              >
                <img
                  src={movie.image}
                  alt={movie.title}
                  className="h-[150px] w-full object-cover rounded-[15px]"
                />

                <div>
                  <h3 className="text-[20px] font-semibold tracking-[-0.03em] text-[#101828]">
                    {movie.title}
                  </h3>

                  <p className="mt-1 text-[14px] text-medium text-[#667085]">
                    {movie.year}
                  </p>

                  <p className="flex mt-2 font-semibold gap-2">
                    <span>
                      <Star className="fill-[#FBBF24] text-[#FBBF24]" />
                    </span>
                    {movie.rating}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div
            onClick={() => {
              console.log("clicked");
            }}
            className="flex shrink-0 cursor-pointer h-9 w-9 bg-white border border-gray-200 rounded-full items-center justify-center"
          >
            <ChevronRight />
          </div>
        </div>
      </section> */}
      <RelatedMoviesCarousel movies={movies} />
      <PeopleReview />
      <ExploreByMood />
    </div>
  );
}
