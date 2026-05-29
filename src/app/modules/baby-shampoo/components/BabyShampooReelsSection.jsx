"use client";

import BabyShampooReelCard from "./BabyShampooReelCard";

export default function BabyShampooReelsSection({ reels = [] }) {
  return (
    <div className="mb-6 px-[22px]">
      <div className="scrollbar-none flex gap-3.5 overflow-x-auto pb-2">
        {reels.map((reel) => (
          <BabyShampooReelCard key={reel.id} reel={reel} />
        ))}
      </div>
    </div>
  );
}
