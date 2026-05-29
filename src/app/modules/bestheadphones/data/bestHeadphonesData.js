const HEADPHONE_PRODUCTS = [
  {
    id: "headphone-aural-pro",
    brand: "Aural Pro",
    title: "Aural Pro ANC Headphones",
    price: "$149",
    rating: 4.9,
    reviewCount: "12K reviews",
    subtitle: "Adaptive ANC • 40h battery",
    description:
      "Premium over-ear headphones with adaptive noise cancelling, plush comfort, and rich bass for long work sessions and travel days.",
    image:
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=800&q=80",
    tags: ["ANC", "Bluetooth 5.3", "Travel"],
    category: "headphones",
    theme: "noise",
  },
  {
    id: "headphone-arcsound-gaming",
    brand: "ArcSound",
    title: "ArcSound Pro Gaming Headset",
    price: "$119",
    rating: 4.8,
    reviewCount: "8.4K reviews",
    subtitle: "Low-latency • Mic-ready",
    description:
      "A gaming-focused headset with immersive surround sound, crystal-clear chat mic, and memory foam ear cups for marathon sessions.",
    image:
      "https://images.unsplash.com/photo-1546435770-a3e426bf472b?auto=format&fit=crop&w=800&q=80",
    tags: ["Gaming", "Low latency", "Mic"],
    category: "headphones",
    theme: "gaming",
  },
  {
    id: "headphone-carrysound-travel",
    brand: "CarrySound",
    title: "CarrySound Foldable Travel Headphones",
    price: "$89",
    rating: 4.7,
    reviewCount: "6.2K reviews",
    subtitle: "Portable • Quick charge",
    description:
      "Foldable travel headphones with lightweight build, fast pairing, and enough battery life for commuting, flights, and everyday listening.",
    image:
      "https://images.unsplash.com/photo-1484704849700-f032a568e944?auto=format&fit=crop&w=800&q=80",
    tags: ["Portable", "Quick charge", "Bluetooth"],
    category: "headphones",
    theme: "travel",
  },
  {
    id: "headphone-studioone-monitor",
    brand: "StudioOne",
    title: "StudioOne Monitor Headphones",
    price: "$199",
    rating: 4.9,
    reviewCount: "10K reviews",
    subtitle: "Reference sound • Studio tuned",
    description:
      "Reference-tuned headphones built for producers, audiophiles, and listeners who want balanced detail across music, podcasts, and mixes.",
    image:
      "https://cdn.shopaccino.com/procraftindia/products/11-76684490468520_l.jpg?v=704",
    tags: ["Studio", "Balanced", "Reference"],
    category: "headphones",
    theme: "studio",
  },
];

const HEADPHONE_SOURCES = [
  {
    title: "Best noise cancelling headphones for commuters",
    domain: "audioweekly.com",
    logo: "AW",
    url: "https://www.audioweekly.com",
  },
  {
    title: "Top gaming headset reviewer roundup",
    domain: "gearhub.com",
    logo: "GH",
    url: "https://www.gearhub.com",
  },
  {
    title: "Studio-grade headphones for listening and editing",
    domain: "soundlab.com",
    logo: "SL",
    url: "https://www.soundlab.com",
  },
];

const HEADPHONE_INSIGHTS = [
  {
    title: "Noise cancellation is king",
    body: "ANC picks are seeing the fastest repeat purchase growth among commuters and travelers.",
  },
  {
    title: "Gaming headset demand is rising",
    body: "low-latency models with mic clarity are leading in high-refresh gaming reviews.",
  },
  {
    title: "Premium comfort wins",
    body: "memory foam and long-battery models keep users listening longer and buying more often.",
  },
];

const HEADPHONE_PLATFORMS = [
  {
    id: "amazon",
    logo: "https://upload.wikimedia.org/wikipedia/commons/a/a9/Amazon_logo.svg",
  },
  {
    id: "best-buy",
    logo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTgGXcwhhS-gchKr2lViLtxsASSw0JE28mUXg&s",
  },
  {
    id: "Myntra",
    logo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQiuJNRQtUcRf5jwtHSQIRAElLd7iw9-QBJjQ&s",
  },
  {
    id: "walmart",
    logo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTHz-iyX-7wZD3PuNh5g-FnPX5CaMYO-cmizA&s",
  },
  {
    id: "apple",
    logo: "https://upload.wikimedia.org/wikipedia/commons/f/fa/Apple_logo_black.svg",
  },
  {
    id: "samsung",
    logo: "https://www.freepnglogos.com/uploads/samsung-simple-logo-transparent-png-25.png",
  },
];

const HEADPHONE_COLLECTIONS = [
  {
    title: "Noise-canceling travel set",
    count: "5 products",
    image:
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=800&q=80",
  },
  {
    title: "Gaming essentials",
    count: "4 products",
    image:
      "https://images.unsplash.com/photo-1546435770-a3e426bf472b?auto=format&fit=crop&w=800&q=80",
  },
  {
    title: "Studio listening picks",
    count: "6 products",
    image:
      "https://images.unsplash.com/photo-1520170350707-b2da6f5a4bcf?auto=format&fit=crop&w=800&q=80",
  },
];

const THEME_TEMPLATES = {
  noise: {
    label: "Noise-canceling",
    intro:
      "I found top-rated noise-canceling headphones that blend comfort, strong ANC, and long battery life for travel, work, and focused listening.",
    relatedSearches: [
      "best ANC headphones for flights",
      "wireless noise cancelling headphones",
      "comfort headphones for work",
    ],
    insights: [
      {
        title: "Noise cancellation leads",
        body: "ANC models are winning for travel and focus-friendly listening.",
      },
      {
        title: "Battery life matters",
        body: "30-hour plus models are driving stronger repeat purchases.",
      },
    ],
    sectionTitle: "Top noise-canceling headphone picks",
    sectionDescription:
      "Recommended for focus, commuting, and all-day comfort with premium sound isolation.",
  },
  gaming: {
    label: "Gaming",
    intro:
      "I found the strongest gaming headphones with low latency, mic precision, and deep bass for immersive play and long sessions.",
    relatedSearches: [
      "best gaming headset for mic quality",
      "low latency wireless headset",
      "RGB gaming headphones",
    ],
    insights: [
      {
        title: "Low latency wins",
        body: "gaming users prioritize fast response, rich bass, and clear chat audio.",
      },
      {
        title: "Comfort drives loyalty",
        body: "memory foam and lightweight frames are the biggest repeat-buy factors.",
      },
    ],
    sectionTitle: "Top gaming headphone picks",
    sectionDescription:
      "Built for contest-ready sound, headset comfort, and strong in-game audio detail.",
  },
  travel: {
    label: "Travel",
    intro:
      "I found compact, travel-friendly headphones that balance portability, battery life, and premium audio for flights, commuting, and on-the-go listening.",
    relatedSearches: [
      "best foldable headphones",
      "portable wireless headphones",
      "noise cancelling travel headphones",
    ],
    insights: [
      {
        title: "Portable design matters",
        body: "foldable builds and quick-charge options are trending in travel picks.",
      },
      {
        title: "Battery life stays critical",
        body: "quick-charge models keep listening smooth even on packed schedules.",
      },
    ],
    sectionTitle: "Top travel headphone picks",
    sectionDescription:
      "Recommended for mobility, compact storage, and long listening on the move.",
  },
  studio: {
    label: "Studio",
    intro:
      "I found reference-tuned headphones with balanced detail, accurate imaging, and comfortable long-wear design for listening and creative work.",
    relatedSearches: [
      "studio monitor headphones",
      "balanced headphones for music",
      "best reference headphones",
    ],
    insights: [
      {
        title: "Reference tuning wins",
        body: "balanced sound detail is the main reason studio-focused buyers stay loyal.",
      },
      {
        title: "Comfort boosts long sessions",
        body: "soft padding and balanced weight make extended listening easier.",
      },
    ],
    sectionTitle: "Top studio headphone picks",
    sectionDescription:
      "Built for accurate sound, detail, and comfortable extended listening sessions.",
  },
  default: {
    label: "Premium",
    intro:
      "I found top-reviewed headphones designed for immersive sound, all-day comfort, and premium listening across work, travel, and entertainment.",
    relatedSearches: [
      "best wireless headphones",
      "premium headphones for music",
      "noise cancelling headphones",
    ],
    insights: HEADPHONE_INSIGHTS,
    sectionTitle: "Top headphone picks",
    sectionDescription:
      "Curated for sound quality, comfort, and reliable Bluetooth performance.",
  },
};

function detectHeadphoneTheme(query = "", resolvedQuery = null) {
  const normalized = String(query || "").toLowerCase();
  const resolvedTheme = resolvedQuery?.entities?.theme;

  if (resolvedTheme && THEME_TEMPLATES[resolvedTheme]) {
    return resolvedTheme;
  }

  if (/gaming|low latency|mic|chat/.test(normalized)) {
    return "gaming";
  }

  if (/noise cancelling|anc|noise cancel|canceling/.test(normalized)) {
    return "noise";
  }

  if (/travel|portable|foldable|commute/.test(normalized)) {
    return "travel";
  }

  if (/studio|monitor|reference|producer/.test(normalized)) {
    return "studio";
  }

  return "default";
}

function filterHeadphonesByTheme(theme) {
  if (theme === "default") {
    return HEADPHONE_PRODUCTS;
  }

  return HEADPHONE_PRODUCTS.filter((product) => product.theme === theme);
}

const bestHeadphonesData = {
  getHeroSuggestions() {
    return [
      "best wireless headphones",
      "noise cancelling headphones",
      "gaming headphones",
    ];
  },

  getSearchExperienceContent(query = "", resolvedQuery = null) {
    const theme = detectHeadphoneTheme(query, resolvedQuery);
    const themeConfig = THEME_TEMPLATES[theme] || THEME_TEMPLATES.default;
    const filteredProducts = filterHeadphonesByTheme(theme);

    return {
      promptTitle: query || `Best ${themeConfig.label.toLowerCase()} headphones`,
      lookedAtSites: ["Audio review hubs", "Store roundups", "Buyer guides"],
      sourceChips: [
        { label: themeConfig.label, tone: "imdb" },
        { label: "Battery life", tone: "rt" },
      ],
      topRatedProducts: filteredProducts,
      results: filteredProducts,
      topSources: HEADPHONE_SOURCES,
      relatedSearches: themeConfig.relatedSearches,
      collections: HEADPHONE_COLLECTIONS,
      insights: themeConfig.insights,
      platforms: HEADPHONE_PLATFORMS,
      websitePanelTitle: `${themeConfig.label} headphone sources`,
      conversationalReply: {
        intro: themeConfig.intro,
      },
      sections: [
        {
          id: "headphone-top-picks",
          title: themeConfig.sectionTitle,
          description: themeConfig.sectionDescription,
          products: filteredProducts,
        },
      ],
    };
  },
};

export default bestHeadphonesData;
