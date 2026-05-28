import {
  Laugh,
  Heart,
  Ghost,
  Drama,
  Flame,
  Sparkles,
  Clapperboard,
  ShieldAlert,
} from "lucide-react";

const moods = [
  {
    title: "Thriller",
    icon: Flame,
    color: "bg-red-100 text-red-600",
  },
  {
    title: "Suspense",
    icon: ShieldAlert,
    color: "bg-yellow-100 text-yellow-700",
  },
  {
    title: "Romance",
    icon: Heart,
    color: "bg-pink-100 text-pink-600",
  },
  {
    title: "Comedy",
    icon: Laugh,
    color: "bg-orange-100 text-orange-600",
  },
  {
    title: "Horror",
    icon: Ghost,
    color: "bg-purple-100 text-purple-600",
  },
  {
    title: "Drama",
    icon: Drama,
    color: "bg-blue-100 text-blue-600",
  },
];

export default function ExploreByMood() {
  return (
    <div className="w-full">
      <h1 className="text-[25px] font-semibold text-[#111827] mb-6">
        Explore by Mood
      </h1>

      <div className="grid grid-cols-[repeat(auto-fit,minmax(160px,1fr))] gap-3 w-full pb-2">
        {moods.map((mood, index) => {
          const Icon = mood.icon;

          return (
            <button
              key={index}
              className="
          cursor-pointer
          group
          flex
          min-w-0
          items-center
          justify-center
          gap-2
          rounded-full
         
          bg-white
          px-3
          py-2
          shadow-sm
          transition-all
          duration-300
          hover:shadow-md
        "
            >
              <div
                className={`flex h-8 w-8 items-center justify-center rounded-full ${mood.color}`}
              >
                <Icon size={18} />
              </div>

              <span className="text-md font-semibold text-gray-800 whitespace-nowrap">
                {mood.title}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
