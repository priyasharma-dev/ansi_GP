import { Star } from "lucide-react";

export function StarRating({ rating }) {
  return (
    <div className="flex items-center gap-1">
      {[1, 2, 3, 4, 5].map((star) => {
        const fillPercentage = Math.min(Math.max(rating - star + 1, 0), 1);

        return (
          <div key={star} className="relative">
            <Star size={16} className="text-yellow-200" fill="currentColor" />

            <div
              className="absolute inset-0 overflow-hidden"
              style={{
                width: `${fillPercentage * 100}%`,
              }}
            >
              <Star size={16} className="text-yellow-400" fill="currentColor" />
            </div>
          </div>
        );
      })}
    </div>
  );
}
