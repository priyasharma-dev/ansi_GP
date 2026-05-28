const GAME_RESULTS = [
  {
    id: "game-subway-surfers",
    title: "Subway Surfers",
    description:
      "A fast-paced endless runner with colorful visuals, daily events, and endless fun that keeps mobile players coming back.",
    releaseDate: "May 24, 2012",
    developer: "Kiloo & SYBO Games",
    publisher: "Kiloo & SYBO Games",
    genre: "Endless Runner",
    platforms: ["iOS", "Android"],
    platformLabel: "Mobile",
    platformTone: "mobile",
    player: "2.6M",
    rating: 4.8,
    image:
      "https://cdn.shopify.com/s/files/1/1490/3652/files/Fornite_480x480.jpg?v=1684938846",
    tags: ["Arcade", "Runner", "Casual"],
    source: "Google Play",
    rank: 1,
    ansiReason:
      "High replayability and polished chase mechanics give it standout repeat-play value.",
  },
  {
    id: "game-temple-runner",
    title: "Temple Runner",
    description:
      "An adventurous runner packed with obstacles, power-ups, and polished movement that defines the mobile runner genre.",
    releaseDate: "August 4, 2011",
    developer: "Imangi Studios",
    publisher: "Imangi Studios",
    genre: "Endless Runner",
    platforms: ["iOS", "Android"],
    platformLabel: "Mobile",
    platformTone: "mobile",
      player: "2.6M",
    rating: 4.7,
    image:
      "https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&w=900&q=80",
    tags: ["Adventure", "Runner", "Action"],
    source: "App Store",
    rank: 2,
    ansiReason:
      "Its polished movement and temple theme make it a strong mobile recommendation.",
  },
  {
    id: "game-super-mario-run",
    title: "Super Mario Run",
    description:
      "A Mario-branded runner with crisp controls, recognizable worlds, and broad appeal across casual and dedicated players.",
    releaseDate: "October 28, 2011",
    developer: "Nintendo",
    publisher: "Nintendo",
    genre: "Platform Runner",
    platforms: ["iOS", "Android"],
    platformLabel: "Mobile",
    platformTone: "mobile",
      player: "2.6M",
    rating: 4.6,
    image:
      "https://images.unsplash.com/photo-1511882150382-421056c89033?auto=format&fit=crop&w=900&q=80",
    tags: ["Platformer", "Family", "Runner"],
    source: "Apple Arcade",
    rank: 3,
    ansiReason:
      "The franchise recognition and easy-to-learn controls help it stay highly recommendable.",
  },
  {
    id: "game-super-mario-bros",
    title: "Super Mario Bros",
    description:
      "A classic platform game that blends timeless level design with iconic characters and nostalgia-driven appeal.",
    releaseDate: "September 13, 1985",
    developer: "Nintendo",
    publisher: "Nintendo",
    genre: "Platformer",
    platforms: ["Nintendo Switch", "Retro Collections"],
    platformLabel: "Console",
    platformTone: "console",
      player: "2.6M",
    rating: 4.9,
    image:
      "https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&w=900&q=80",
    tags: ["Classic", "Platformer", "Retro"],
    source: "Nintendo eShop",
    rank: 4,
    ansiReason:
      "A timeless platform benchmark with strong nostalgia and enduring replay value.",
  },
  {
    id: "game-super-mario-world",
    title: "Super Mario World",
    description:
      "A broad adventure filled with memorable stages, variety, and one of the most loved platformer soundtracks in gaming.",
    releaseDate: "November 21, 1990",
    developer: "Nintendo",
    publisher: "Nintendo",
    genre: "Platform Adventure",
    platforms: ["SNES", "Nintendo Switch Online"],
    platformLabel: "Console",
    platformTone: "console",
      player: "2.6M",
    rating: 4.9,
    image:
      "https://images.unsplash.com/photo-1516321497487-e288fb19713f?auto=format&fit=crop&w=900&q=80",
    tags: ["Adventure", "Classic", "Platformer"],
    source: "Nintendo Switch",
    rank: 5,
    ansiReason:
      "Its level variety and enduring design make it a top recommendation for gamers.",
  },
];

const GAME_SOURCES = [
  {
    title: "Top mobile arcade games by player retention",
    domain: "GameRankings",
    href: "https://www.gamerankings.com",
  },
  {
    title: "Trending mobile runners and platformers",
    domain: "Pixel Pulse",
    href: "https://www.pixelpulse.com",
  },
  {
    title: "Console classics that still win player reviews",
    domain: "Retro Hub",
    href: "https://www.retrohub.com",
  },
];

const GAME_LOOKED_AT_SITES = ["GameRankings", "Pixel Pulse", "Retro Hub"];

const GAME_RELATED_SEARCHES = [
  "best mobile runner games",
  "top arcade games to try",
  "classic platform games",
];

const GAME_COLLECTIONS = [
  {
    title: "Mobile runners",
    count: "5 picks",
    image:
      "https://images.unsplash.com/photo-1511512578047-dfb367046420?auto=format&fit=crop&w=900&q=80",
  },
  {
    title: "Console classics",
    count: "3 picks",
    image:
      "https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&w=900&q=80",
  },
];

const GAME_INSIGHTS = [
  {
    title: "Replayability drives retention",
    body: "Runner titles with daily events, collectible rewards, and short match loops keep players engaged longer.",
  },
  {
    title: "Nostalgia still wins",
    body: "Classic platformers remain highly rated because they remain easy to pick up and hard to put down.",
  },
  {
    title: "Cross-platform staying power",
    body: "Games that work well on mobile and console keep broad audiences coming back.",
  },
];

const GAME_PLATFORMS = [
  { id: "google-play", label: "Google Play" },
  { id: "app-store", label: "App Store" },
  { id: "nintendo-switch", label: "Nintendo Switch" },
  { id: "steam", label: "Steam" },
];

const gamesData = {
  getHeroSuggestions() {
    return [
      "best mobile games",
      "top arcade games",
      "classic platform games",
    ];
  },

  getSearchExperienceContent(query = "", resolvedQuery = null) {
    const normalizedQuery = String(query || "").toLowerCase();
    const theme = /classic|retro|console/.test(normalizedQuery)
      ? "classic"
      : /mobile|runner|arcade/.test(normalizedQuery)
        ? "mobile"
        : "games";

    const filteredGames = theme === "classic"
      ? GAME_RESULTS.filter((game) => game.platformLabel === "Console")
      : theme === "mobile"
        ? GAME_RESULTS.filter((game) => game.platformLabel === "Mobile")
        : GAME_RESULTS;

    return {
      promptTitle: query || "Top game recommendations",
      lookedAtSites: GAME_LOOKED_AT_SITES,
      sourceChips: [
        { label: "Game rankings", tone: "imdb" },
        { label: "Player ratings", tone: "rt" },
      ],
      topRatedProducts: filteredGames,
      results: filteredGames,
      topSources: GAME_SOURCES,
      relatedSearches: GAME_RELATED_SEARCHES,
      collections: GAME_COLLECTIONS,
      insights: GAME_INSIGHTS,
      platforms: GAME_PLATFORMS,
      websitePanelTitle: "Top game sources",
      conversationalReply: {
        intro:
          "Here are the most anticipated and hight-rated games of 2026 across all major platforms. Based on expert reviews,player ratings and community buzz.",
      },
      sections: [
        {
          id: "games-top-picks",
          title: "Top games of 2026",
          description:
            "Handipicked top titles you shouldn't miss out on this year.",
          products: filteredGames,
        },
      ],
    };
  },
};

export default gamesData;
