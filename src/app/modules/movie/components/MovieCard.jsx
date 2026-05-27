// "use client";

// import { Star } from "lucide-react";

// function PlatformBadge({ tone }) {
//   if (tone === "netflix") {
//     return (
//       <span className="text-[28px] font-black tracking-[-0.03em] text-[#E50914]">
//         NETFLIX
//       </span>
//     );
//   }

//   if (tone === "apple") {
//     return (
//       <span className="text-[28px] font-semibold tracking-[-0.03em] text-black">
//         tv+
//       </span>
//     );
//   }

//   return (
//     <span className="text-[26px] font-bold tracking-[-0.03em] text-[#1D4ED8]">
//       prime video
//     </span>
//   );
// }

// export default function MovieCard({ movie }) {
//   return (
//     <article className="overflow-hidden rounded-[20px] border border-[#EAECF0] bg-white shadow-sm transition-all duration-300 hover:shadow-md">
//       <div className="flex flex-col gap-5 p-5 md:flex-row">
//         {/* IMAGE */}
//         <div className="relative h-[260px] w-full shrink-0 overflow-hidden rounded-[18px] md:h-auto md:w-[180px]">
//           <img
//             src={movie.image}
//             alt={movie.title}
//             className="h-full w-full object-cover"
//           />

//           <div className="absolute left-0 top-0 rounded-br-[14px] bg-[#2563EB] px-3 py-2 text-[14px] font-bold text-white">
//             #{movie.rank}
//           </div>
//         </div>

//         {/* CONTENT */}
//         <div className="flex min-w-0 flex-1 flex-col justify-between">
//           {/* TOP CONTENT */}
//           <div>
//             {/* HEADER */}
//             <div className="flex items-start justify-between gap-4">
//               <div className="min-w-0">
//                 <h3 className="truncate text-[24px] font-semibold tracking-[-0.03em] text-[#101828]">
//                   {movie.title}
//                 </h3>

//                 <p className="mt-1 text-[14px] text-[#667085]">
//                   {movie.year}
//                   <span className="mx-2">•</span>
//                   {movie.runtime}
//                   <span className="mx-2">•</span>
//                   {movie.genres.join(", ")}
//                 </p>
//               </div>
//             </div>

//             {/* RATING */}
//             <div className="mt-4 flex flex-wrap items-center gap-4 text-[14px] font-medium text-[#111827]">
//               <span className="inline-flex items-center gap-1.5">
//                 <Star size={15} className="fill-[#FBBF24] text-[#FBBF24]" />
//                 {movie.rating}
//               </span>

//               <span className="font-semibold text-[#344054]">
//                 {movie.source}
//               </span>
//             </div>

//             <p className="mt-4 text-[15px] leading-[1.8] text-[#475467]">
//               {movie.description}
//             </p>
//           </div>

//           <div className=" flex flex-col gap-6  pt-5 md:flex-row md:items-center md:justify-between">

//             <div className="flex-1">
//               <div className="rounded-2xl  p-4">
//                 <p className="text-[15px] font-semibold text-[#365CF5]">
//                   Why ANSI picked this:
//                 </p>

//                 <p className="mt-2 text-[15px] leading-[1.7] text-[#344054]">
//                   {movie.ansiReason}
//                 </p>

//                 {/* TAGS */}
//                 <div className="mt-4 flex flex-wrap gap-2">
//                   {movie.tags.map((tag) => (
//                     <span
//                       key={`${movie.id}-${tag}`}
//                       className="rounded-full bg-white px-3 py-1.5 text-[12px] font-medium text-[#475467] ring-1 ring-[#EAECF0]"
//                     >
//                       {tag}
//                     </span>
//                   ))}
//                 </div>
//               </div>
//             </div>

//             <div className="flex min-w-[160px] flex-col items-center justify-center text-center">
//               <p className="text-[12px] font-medium uppercase tracking-[0.08em] text-[#98A2B3]">
//                 {movie.platformLabel}
//               </p>

//               <div className="mt-3 flex items-center justify-center">
//                 <PlatformBadge tone={movie.platformTone} />
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>
//     </article>
//   );
// }

"use client";

import { Star } from "lucide-react";

function PlatformBadge({ tone, label }) {
  if (tone === "netflix") {
    return (
      <span className="text-[28px] font-black tracking-[-0.03em] text-[#E50914]">
        NETFLIX
      </span>
    );
  }

  if (tone === "apple") {
    return (
      <span className="text-[26px] font-semibold tracking-[-0.03em] text-black">
        tv
      </span>
    );
  }

  return (
    <span className="text-[24px] font-bold tracking-[-0.03em] text-[#1D4ED8]">
      prime video
    </span>
  );
}

export default function MovieCard({
  movie,
  onSelect,
}) {
  const handleSelect = () => {
    if (typeof onSelect === "function") {
      onSelect(movie);
    }
  };

  return (
<<<<<<< HEAD
    // <article className="relative overflow-hidden rounded-[14px] border border-[rgba(15,23,42,0.08)] bg-white shadow-[0_10px_30px_rgba(15,23,42,0.05)]">
    //   <div className="flex min-w-0 flex-col gap-5 p-4 sm:flex-row sm:p-5">
    //     <div className="relative h-[260px] w-full shrink-0 overflow-hidden rounded-[18px] bg-[#0F172A] sm:w-[150px]">
    //       <img
    //         src={movie.image}
    //         alt={movie.title}
    //         className="h-full w-full object-cover"
    //       />
    //       <div className="absolute left-0 top-0 inline-flex rounded-br-[14px] bg-[#2563EB] px-3 py-2 text-[14px] font-bold text-white">
    //         #{movie.rank}
    //       </div>
    //     </div>

    //     <div className="flex min-w-0 flex-1 flex-col justify-between gap-4">
    //       <div>
    //         <div className="flex min-w-0 flex-wrap items-start justify-between gap-3">
    //           <div className="min-w-0">
    //             <h3 className="text-[20px] font-semibold tracking-[-0.03em] text-[#111827]">
    //               {movie.title}
    //             </h3>
    //             <p className="mt-1 text-[14px] text-[#667085]">
    //               {movie.year}
    //               <span className="mx-2">·</span>
    //               {movie.runtime}
    //               <span className="mx-2">·</span>
    //               {movie.genres.join(", ")}
    //             </p>
    //           </div>
    //         </div>

    //         <div className="mt-3 flex flex-wrap items-center gap-3 text-[14px] font-medium text-[#111827]">
    //           <span className="inline-flex items-center gap-1.5">
    //             <Star size={15} className="fill-[#FBBF24] text-[#FBBF24]" />
    //             {movie.rating}
    //           </span>
    //           <span className="font-semibold">{movie.source}</span>
    //         </div>

    //         <p className="mt-4 max-w-[540px] text-[15px] leading-[1.7] text-[#344054]">
    //           {movie.description}
    //         </p>
    //       </div>

    //       <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
    //         <div className="flex-1">
    //           <div className=" rounded-xl p-4">
    //             <p className="text-[15px] font-semibold text-[#365CF5]">
    //               Why ANSI picked this:
    //             </p>

    //             <p className="mt-1 text-[15px] leading-[1.65] text-[#344054]">
    //               {movie.ansiReason}
    //             </p>

    //             <div className="mt-4 flex flex-wrap gap-2">
    //               {movie.tags.map((tag) => (
    //                 <span
    //                   key={`${movie.id}-${tag}`}
    //                   className="rounded-full bg-[#F4F5F7] px-3 py-1.5 text-[12px] font-medium text-[#475467]"
    //                 >
    //                   {tag}
    //                 </span>
    //               ))}
    //             </div>
    //           </div>
    //         </div>

    //         <div className="shrink-0 text-center">
    //           <p className="text-[12px] text-[#98A2B3]">
    //             {movie.platformLabel}
    //           </p>

    //           <div className="mt-2 flex justify-end">
    //             <PlatformBadge
    //               tone={movie.platformTone}
    //               label={movie.platform}
    //             />
    //           </div>
    //         </div>
    //       </div>
    //     </div>
    //   </div>
    // </article>

    <article className="overflow-hidden max-w-[1400px] w-full rounded-[14px] border border-[rgba(15,23,42,0.08)]  shadow-[0_10px_30px_rgba(15,23,42,0.05)]">
      <div className="flex flex-col gap-5  md:flex-row">
        <div className="relative h-[260px] w-full overflow-hidden  rounded-[14px]  md:h-auto md:w-[210px]">
=======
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
      className="relative cursor-pointer overflow-hidden rounded-[26px] border border-[rgba(15,23,42,0.08)] bg-white shadow-[0_10px_30px_rgba(15,23,42,0.05)]"
    >
      <div className="flex min-w-0 flex-col gap-5 p-4 sm:flex-row sm:p-5">
        <div className="relative h-[220px] w-full shrink-0 overflow-hidden rounded-[18px] bg-[#0F172A] sm:w-[150px]">
>>>>>>> main
          <img
            src={movie.image}
            alt={movie.title}
            className="h-full w-full object-cover"
          />

          <div className="absolute left-0 top-0 rounded-br-[10px] bg-[#2563EB] px-3 py-2 text-[14px] font-bold text-white">
            #{movie.rank}
          </div>
        </div>

        <div className="flex min-w-0 flex-1 flex-col    ">
          <div>
            <div className="flex items-start justify-between gap-4">
              <div className="min-w-0  mt-3">
                <h3 className="truncate text-[24px] font-semibold tracking-[-0.03em] text-[#101828]">
                  {movie.title}
                </h3>

                <p className="mt-1 text-[14px] text-[#667085]">
                  {movie.year}
                  <span className="mx-2">•</span>
                  {movie.runtime}
                  <span className="mx-2">•</span>
                  {movie.genres.join(", ")}
                </p>
              </div>
            </div>

            <div className="mt-4 flex flex-wrap items-center gap-4 text-[14px] font-medium text-[#111827]">
              <span className="inline-flex items-center gap-1.5">
                <Star size={15} className="fill-[#FBBF24] text-[#FBBF24]" />
                {movie.rating}
              </span>

              <span className="font-semibold text-[#344054]">
                {movie.source}
              </span>
            </div>

            <p className="mt-4 text-[15px] leading-[1.8] text-[#475467]">
              {movie.description}
            </p>
          </div>

          <div className=" flex flex-col gap-6   mt-5  md:flex-row md:items-center md:justify-between">
            <div className="flex-1">
              <div className="rounded-2xl  ">
                <p className="text-[15px] font-semibold text-[#365CF5]">
                  Why ANSI picked this:
                </p>

                <p className="mt-2 text-[15px] leading-[1.7] text-[#344054]">
                  {movie.ansiReason}
                </p>

                <div className="mt-4 flex flex-wrap gap-2">
                  {movie.tags.map((tag) => (
                    <span
                      key={`${movie.id}-${tag}`}
                      className="rounded-full bg-white px-3 py-1.5 text-[12px] font-medium text-[#475467] ring-1 ring-[#EAECF0]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="flex min-w-[160px] flex-col items-center justify-center text-center md:mt-6 mr-5">
              <p className="text-[12px] font-medium uppercase tracking-[0.08em] text-[#98A2B3]">
                {movie.platformLabel}
              </p>

              <div className="mt-1 flex items-center justify-center">
                <PlatformBadge tone={movie.platformTone} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}
