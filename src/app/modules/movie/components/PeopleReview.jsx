// import { ThumbsUp } from "lucide-react";

// export default function PeopleReview() {
//   const reviews = [
//     {
//       id: "1",
//       title: "r/movies",

//       review:
//         "I loved the movie The Matrix. It was so intense and thought-provoking.",
//       likes: "8.1k",
//       avatar:
//         "https://images.unsplash.com/photo-1517365830460-955ce3ccd263?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&q=80",
//     },
//     {
//       id: "2",
//       title: "IMDb Users",
//       likes: "12.5k",
//       review:
//         "I loved the movie The Matrix. It was so intense and thought-provoking.",
//       avatar:
//         "https://images.unsplash.com/photo-1517365830460-955ce3ccd263?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&q=80",
//     },
//     {
//       id: "3",
//       title: "Rotten Tomatoes",
//       likes: "5.6k",
//       review:
//         "I loved the movie The Matrix. It was so intense and thought-provoking.",
//       avatar:
//         "https://images.unsplash.com/photo-1517365830460-955ce3ccd263?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&q=80",
//     },
//   ];

//   return (
//     <div>
//       <h1 className="text-[25px] font-semibold text-[#111827]">
//         What people are saying
//       </h1>

//       <div className="mt-5 grid grid-cols-3 gap-5">
//         {reviews.map((review) => (
//           <div
//             key={review.id}
//             className="rounded-[14px] border border-[rgba(15,23,42,0.08)] bg-white p-5"
//           >
//             {/* Profile + Title Row */}
//             <div className="flex items-center gap-3">
//               <img
//                 src={review.avatar}
//                 alt="avatar"
//                 className="h-11 w-11 shrink-0 rounded-full object-cover"
//               />

//               <p className="text-[16px] font-semibold text-[#111827]">
//                 {review.title}
//               </p>
//             </div>

//             {/* Description */}
//             <p className="mt-4 text-[14px] leading-[1.7] text-[#667085]">
//               {review.review}
//             </p>

//             {/* Likes */}
//             <div className="mt-4 flex items-center gap-2 border-t border-[rgba(15,23,42,0.06)] pt-3">
//               <ThumbsUp size={16} className="text-[#667085]" />

//               <span className="text-[14px] font-medium text-[#667085]">
//                 {review.likes} Likes
//               </span>
//             </div>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// }

"use client";

import { ChevronLeft, ChevronRight, ThumbsUp } from "lucide-react";
import { useRef } from "react";

export default function PeopleReview() {
  const scrollRef = useRef(null);

  const reviews = [
    {
      id: "1",
      title: "r/movies",
      review:
        "I loved the movie The Matrix. It was so intense and thought-provoking.",
      likes: "8.1k",
      avatar:
        "https://images.unsplash.com/photo-1517365830460-955ce3ccd263?auto=format&fit=crop&w=800&q=80",
    },
    {
      id: "2",
      title: "IMDb Users",
      likes: "12.5k",
      review: "One of the most mind-bending sci-fi films ever created.",
      avatar:
        "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=800&q=80",
    },
    {
      id: "3",
      title: "Rotten Tomatoes",
      likes: "5.6k",
      review:
        "Brilliant visuals, storytelling and unforgettable action scenes.",
      avatar:
        "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=800&q=80",
    },
  ];

  const scroll = (direction) => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({
        left: direction === "left" ? -350 : 350,
        behavior: "smooth",
      });
    }
  };

  return (
    <div>
      {/* Header */}
      <div className="flex items-center justify-between">
        <h1 className="text-[25px] font-semibold text-[#111827]">
          What people are saying
        </h1>

        <div className="flex items-center gap-2">
          <button
            onClick={() => scroll("left")}
            className=" cursor-pointer flex h-10 w-10 items-center justify-center rounded-full border border-[rgba(15,23,42,0.08)] bg-white transition hover:bg-[#F9FAFB]"
          >
            <ChevronLeft size={18} />
          </button>

          <button
            onClick={() => scroll("right")}
            className="flex cursor-pointer h-10 w-10 items-center justify-center rounded-full border border-[rgba(15,23,42,0.08)] bg-white transition hover:bg-[#F9FAFB]"
          >
            <ChevronRight size={18} />
          </button>
        </div>
      </div>

      <div
        ref={scrollRef}
        className="mt-5 flex gap-5 overflow-x-auto scroll-smooth scrollbar-hide"
      >
        {reviews.map((review) => (
          <div
            key={review.id}
            className="min-w-[350px] rounded-[14px] border border-[rgba(15,23,42,0.08)] bg-white p-5"
          >
            <div className="flex items-center gap-3">
              <img
                src={review.avatar}
                alt="avatar"
                className="h-11 w-11 shrink-0 rounded-full object-cover"
              />

              <p className="text-[16px] font-semibold text-[#111827]">
                {review.title}
              </p>
            </div>

            {/* Review */}
            <p className="mt-4 text-[14px] leading-[1.7] text-[#667085]">
              {review.review}
            </p>

            <div className="mt-4 flex items-center gap-2 border-t border-[rgba(15,23,42,0.06)] pt-3">
              <ThumbsUp size={16} className="text-[#667085]" />

              <span className="text-[14px] font-medium text-[#667085]">
                {review.likes} Likes
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
