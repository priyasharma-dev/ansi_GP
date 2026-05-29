import BabyShampooResponse from "../components/BabyShampooResponse";
import BabyShampooSearchExperience from "../components/BabyShampooSearchExperience";

const BABY_SHAMPOO_HERO_SUGGESTIONS = [
  "baby shampoo",
  "best baby shampoo",
  "newborn shampoo",
  "tear free shampoo",
  "organic baby shampoo",
];

const BASE_PRODUCTS = [
  {
    id: "baby-shampoo-cetaphil",
    rank: 1,
    brand: "Cetaphil Baby",
    title: "Cetaphil Baby Gentle Wash & Shampoo",
    subtitle: "Best overall for newborn-safe, fragrance-light daily cleansing",
    badge: "Best Overall",
    rating: 4.9,
    reviews: "18.2K",
    price: "$12.97",
    store: "Amazon & more",
    image:
      "https://rukmini1.flixcart.com/image/1500/1500/xif0q/shampoo/o/f/h/-original-imahgyfqzjtszgdf.jpeg",
    imageBg: "#EBF5FB",
    tags: ["Dermatologist-Tested", "2-in-1", "Newborn-Safe"],
    ingredients: ["Chamomile", "Glycerin", "Panthenol", "Hypoallergenic base"],
    bestFor: "Daily bath routines and very sensitive newborn skin.",
    websiteUrl:
      "https://www.amazon.com/s?k=Cetaphil+Baby+Gentle+Wash+%26+Shampoo",
    bullets: [
      "2-in-1 formula with natural chamomile and glycerin for hair and body cleansing from day one.",
      "Sulfate-free, tear-free, and pH balanced to stay gentle on delicate newborn skin barriers.",
    ],
    whyParentsChoose: [
      "Easy everyday option when you want one bottle for scalp, hair, and body.",
      "Comfortable for babies who react to stronger fragrance or foaming washes.",
      "Strong parent review volume for first-time shoppers comparing safe newborn picks.",
    ],
    considerations: [
      "Not the cheapest bottle in the category.",
      "If you want fully fragrance-free, some families still prefer eczema-specific formulas.",
    ],
  },
  {
    id: "baby-shampoo-aveeno",
    rank: 2,
    brand: "Aveeno Baby",
    title: "Aveeno Baby Daily Moisture Wash & Shampoo",
    subtitle: "Best for eczema-prone or dry scalps that need oat-based moisture",
    badge: "Best for Dry Skin",
    rating: 4.8,
    reviews: "24.1K",
    price: "$9.47",
    store: "Amazon & more",
    image:
      "https://m.media-amazon.com/images/I/51OM+u2IRdL._AC_UF894,1000_QL80_.jpg",
    imageBg: "#F0FDF4",
    tags: ["Natural Oat Extract", "Pediatricians' Choice", "Sensitive Skin"],
    ingredients: ["Colloidal Oat", "Glycerin", "Mild cleansers", "Moisture barrier support"],
    bestFor: "Dry, itchy, or eczema-prone baby skin and scalp.",
    websiteUrl:
      "https://www.amazon.com/s?k=Aveeno+Baby+Daily+Moisture+Wash+%26+Shampoo",
    bullets: [
      "Colloidal oat helps comfort dry or itchy skin while still rinsing clean after bath time.",
      "Gentle enough for regular use when parents want moisture support without heavy residue.",
    ],
    whyParentsChoose: [
      "Commonly shortlisted when dry patches or rough scalp texture are the main concern.",
      "Balances cleansing with a more moisturising feel than many ultra-light baby washes.",
      "Easy to find across major retailers and pharmacies.",
    ],
    considerations: [
      "Families avoiding oat or cereal-derived ingredients may want another option.",
      "Texture is slightly richer than the most minimal tear-free washes.",
    ],
  },
  {
    id: "baby-shampoo-burts-bees",
    rank: 3,
    brand: "Burt's Bees Baby",
    title: "Burt's Bees Baby Shampoo & Wash",
    subtitle: "Best organic-leaning pick for parents prioritising ingredient simplicity",
    badge: "Best Organic Feel",
    rating: 4.7,
    reviews: "9.3K",
    price: "$8.49",
    store: "Target & more",
    image:
      "https://m.media-amazon.com/images/I/61n6zXaJONL._AC_UF1000,1000_QL80_.jpg",
    imageBg: "#FFFBEB",
    tags: ["99% Natural", "SLS-Free", "Eco-Conscious"],
    ingredients: ["Soy Protein", "Buttermilk", "Coconut cleansers", "Plant-derived foamers"],
    bestFor: "Ingredient-conscious families who want a softer natural-leaning formula.",
    websiteUrl:
      "https://www.target.com/s?searchTerm=Burt%27s+Bees+Baby+Shampoo+%26+Wash",
    bullets: [
      "Made with soy proteins and buttermilk to cleanse gently without feeling too stripped or squeaky.",
      "Avoids phthalates, parabens, petrolatum, and SLS for families who read ingredient panels closely.",
    ],
    whyParentsChoose: [
      "Popular among parents specifically searching for cleaner or more natural marketing claims.",
      "Works well for toddlers who need a wash that still feels soft on longer hair.",
      "Usually lands in the affordable middle of the category.",
    ],
    considerations: [
      "Natural fragrance expectations vary by family.",
      "Not always the first choice for babies with very reactive or medically managed skin.",
    ],
  },
  {
    id: "baby-shampoo-johnsons",
    rank: 4,
    brand: "Johnson's Baby",
    title: "Johnson's Head-to-Toe Gentle Baby Wash & Shampoo",
    subtitle: "Best tear-free classic for simple, affordable newborn routines",
    badge: "Best Budget Pick",
    rating: 4.7,
    reviews: "31.5K",
    price: "$6.98",
    store: "Walmart & more",
    image:
      "https://m.media-amazon.com/images/I/512f1EdMKxL._AC_UF894,1000_QL80_.jpg",
    imageBg: "#FFFDE7",
    tags: ["Hypoallergenic", "Dye-Free", "Hospital-Trusted"],
    ingredients: ["Tear-free cleansing base", "Glycerin", "pH-balanced surfactants"],
    bestFor: "Parents who want a simple, familiar, budget-friendly tear-free wash.",
    websiteUrl:
      "https://www.walmart.com/search?q=Johnson%27s+Head-to-Toe+Gentle+Baby+Wash+%26+Shampoo",
    bullets: [
      "Known for a straightforward tear-free formula that keeps newborn bath routines simple and affordable.",
      "Hospital-familiar option that works well when you want one lightweight bottle for daily baby care.",
    ],
    whyParentsChoose: [
      "High availability and pricing make it an easy fallback for everyday use.",
      "Often the most familiar tear-free choice for gifting, travel, and restocking quickly.",
      "Gentle enough for families who just need a dependable bath staple.",
    ],
    considerations: [
      "Ingredient-first shoppers sometimes prefer more specialised dermatologist-led formulas.",
      "May feel too basic if you're specifically targeting cradle cap or eczema.",
    ],
  },
  {
    id: "baby-shampoo-mustela",
    rank: 5,
    brand: "Mustela",
    title: "Mustela Gentle Shampoo for Newborns",
    subtitle: "Best premium option for cradle-cap prone scalps and barrier support",
    badge: "Best for Cradle Cap",
    rating: 4.8,
    reviews: "6.7K",
    price: "$16.99",
    store: "Buy Buy Baby & more",
    image:
      "https://images-eu.ssl-images-amazon.com/images/I/61RaP699GIL._AC_UL495_SR435,495_.jpg",
    imageBg: "#F0F9FF",
    tags: ["Cradle Cap", "Ceramides", "Scalp Strengthening"],
    ingredients: ["Avocado Perseose", "Ceramides", "Mild cleansers", "Scalp-soothing emollients"],
    bestFor: "Flaky newborn scalps, cradle-cap support, and premium nursery routines.",
    websiteUrl:
      "https://www.amazon.com/s?k=Mustela+Gentle+Shampoo+for+Newborns",
    bullets: [
      "Avocado Perseose and ceramides support the scalp barrier while helping loosen visible flakes over time.",
      "A stronger premium pick when your main goal is soothing flaky scalp instead of just everyday cleansing.",
    ],
    whyParentsChoose: [
      "Frequently recommended when mild cradle-cap management matters more than price.",
      "Feels more specialised than general 2-in-1 newborn washes.",
      "Popular with parents willing to pay more for a targeted scalp-focused formula.",
    ],
    considerations: [
      "Higher price than most everyday baby washes.",
      "May be more than you need if your baby only needs a simple mild shampoo.",
    ],
  },
];

const SIDEBAR_ARTICLES = [
  {
    id: "baby-shampoo-article-1",
    title: "Best baby shampoos of 2026",
    description:
      "A parent-friendly shortlist of gentle, tear-free formulas for newborns and sensitive scalps.",
    source: "Johnson & Johnson",
    sourceInitials: "J",
    sourceBg: "#EFF4FF",
    sourceColor: "#1D4ED8",
    image:
      "https://images-eu.ssl-images-amazon.com/images/I/61RaP699GIL._AC_UL495_SR435,495_.jpg",
    url: "https://www.johnsonsbaby.com/",
  },
  {
    id: "baby-shampoo-article-2",
    title: "How to choose the right baby shampoo",
    description:
      "Simple ingredient checks and safety filters to use before you buy.",
    source: "FirstCry",
    sourceInitials: "F",
    sourceBg: "#FEF9C3",
    sourceColor: "#92400E",
    image:
      "https://m.media-amazon.com/images/I/512f1EdMKxL._AC_UF894,1000_QL80_.jpg",
    url: "https://www.firstcry.com/articles/",
  },
  {
    id: "baby-shampoo-article-3",
    title: "Baby shampoo ingredients to avoid",
    description:
      "A quick read on harsher detergents, unnecessary dyes, and vague fragrance claims.",
    source: "Pampers",
    sourceInitials: "P",
    sourceBg: "#FEF3C7",
    sourceColor: "#92400E",
    image:
      "https://m.media-amazon.com/images/I/61n6zXaJONL._AC_UF1000,1000_QL80_.jpg",
    url: "https://www.pampers.com/",
  },
];

const REELS = [
  {
    id: "baby-shampoo-reel-1",
    caption: "Best shampoo for eczema-prone babies",
    username: "@momwith3",
    duration: "0:42",
    image: "https://img.youtube.com/vi/XppMoI7Virk/hqdefault.jpg",
    videoUrl: "https://youtu.be/XppMoI7Virk?si=tmOFQZXfo5UYvoR2",
    verified: true,
  },
  {
    id: "baby-shampoo-reel-2",
    caption: "What finally stopped my baby's dry scalp",
    username: "@babycarewithm...",
    duration: "0:28",
    image: "https://img.youtube.com/vi/6SE9t5155ys/maxresdefault.jpg",
    videoUrl: "https://youtu.be/6SE9t5155ys?si=LmlPYlK3mWC6ypOp",
    verified: true,
  },
  {
    id: "baby-shampoo-reel-3",
    caption: "My newborn bath routine essentials",
    username: "@thegentlemom",
    duration: "0:35",
    image: "https://img.youtube.com/vi/VpouWEGSeJU/maxresdefault.jpg",
    videoUrl: "https://youtu.be/VpouWEGSeJU?si=jIfMKMGSfcJPjriP",
    verified: true,
  },
  {
    id: "baby-shampoo-reel-4",
    caption: "Tear-free shampoo I trust for bath nights",
    username: "@dr.momcare",
    duration: "0:31",
    image: "https://img.youtube.com/vi/P4K89bSnf2c/maxresdefault.jpg",
    videoUrl: "https://youtu.be/P4K89bSnf2c?si=luP8T0kpUj4E5eqh",
    verified: true,
  },
];

const QUICK_DECISION_ROWS = [
  {
    situation: "Newborn (0–3 months) with very sensitive skin",
    option: "Fragrance-light, ultra-gentle formula",
  },
  {
    situation: "Baby with eczema or dry patches",
    option: "Moisture-first oat or soothing scalp formula",
  },
  {
    situation: "Toddler with thicker hair",
    option: "Conditioning shampoo with softer detangling feel",
  },
  {
    situation: "Parents wanting a cleaner ingredient story",
    option: "SLS-free or organic-leaning formula",
  },
];

const CHECKLIST = {
  redFlags: [
    "Contains sulfates (SLS/SLES) or harsher detergents with no gentleness claims.",
    "Leans on vague natural marketing without clear ingredient detail.",
    "Uses artificial fragrances or dyes that can irritate sensitive scalps.",
    "Does not mention dermatologist, pediatrician, or allergy testing.",
    "Hides the full formula behind proprietary blend language.",
  ],
  greenChecks: [
    "Clearly labeled tear-free and gentle for newborn or sensitive skin use.",
    "Free from parabens, phthalates, and unnecessary dye additives.",
    "Hypoallergenic or dermatologist-tested with full ingredient transparency.",
    "Balanced for frequent washing without leaving the scalp stripped.",
    "Backed by strong parent reviews or pediatrician trust signals.",
  ],
};

const PREFERENCE_CARDS = [
  {
    key: "tear-free",
    icon: "droplets",
    title: "Tear-Free Formula",
    description: "Keeps bath time lower-stress when shampoo reaches the eyes.",
  },
  {
    key: "hypoallergenic",
    icon: "shield",
    title: "Hypoallergenic",
    description: "Important for babies who react quickly to fragrance or stronger cleansers.",
  },
  {
    key: "sulfate-free",
    icon: "leaf",
    title: "Sulfate-Free",
    description: "A good filter for parents who want gentler daily cleansing and fewer harsh detergents.",
  },
];

const SIDEBAR_HIGHLIGHTS = [
  "Tear-free and dermatologist-tested formulas remain the safest starting point for most families.",
  "Dry scalp and eczema concerns usually benefit from oat-based or more moisture-supportive washes.",
  "Parents reading ingredient labels closely often trade up for fragrance-light, SLS-free options.",
];

const FOLLOW_UP_QUESTIONS = [
  "best baby lotion for sensitive skin",
  "best baby body wash for eczema",
  "how often should i shampoo a newborn",
  "baby bath products without fragrance",
];

const BUYING_TIPS = [
  {
    title: "Start with tear-free and fragrance-light",
    description:
      "If you are choosing blind, gentler tear-free formulas with lighter scent profiles are the safest first shortlist.",
  },
  {
    title: "Match the formula to the scalp concern",
    description:
      "Dry or flaky scalps often need a more moisture-supportive wash, not just the cheapest baby shampoo on the shelf.",
  },
  {
    title: "Read the ingredient list, not just the front label",
    description:
      "Marketing words like natural or pure matter less than seeing a transparent ingredient list and clear testing claims.",
  },
];

const COMPARISON_SHORTCUTS = [
  {
    label: "Newborn-safe picks",
    query: "best newborn shampoo",
  },
  {
    label: "Tear-free favorites",
    query: "best tear free baby shampoo",
  },
  {
    label: "Organic-leaning options",
    query: "best organic baby shampoo",
  },
];

const SOURCES = [
  {
    label: "Consumer Affairs",
    kind: "meta",
    logoStyle: "consumeraffairs",
  },
  {
    label: "Trustpilot",
    kind: "meta",
    logoStyle: "trustpilot",
  },
  {
    label: "Parents",
    kind: "link",
    url: "https://www.parents.com/",
    logoStyle: "parents",
  },
];

function normalizeQuery(query) {
  return String(query || "").toLowerCase().trim();
}

function getFocus(query) {
  const normalized = normalizeQuery(query);

  if (normalized.includes("organic")) {
    return {
      key: "organic",
      promptTitle: "Best Organic Baby Shampoo",
      intro:
        "As of May 2026, the best organic-leaning baby shampoos balance gentle cleansing, cleaner ingredient positioning, strong parent trust, and formulas that stay tear-free enough for regular newborn bath routines.",
      sectionDescription:
        "These picks lean toward gentler ingredient stories, lower-harshness surfactants, and stronger parent trust signals for everyday baby bath use.",
      order: [
        "baby-shampoo-burts-bees",
        "baby-shampoo-cetaphil",
        "baby-shampoo-aveeno",
        "baby-shampoo-mustela",
        "baby-shampoo-johnsons",
      ],
    };
  }

  if (normalized.includes("newborn")) {
    return {
      key: "newborn",
      promptTitle: "Best Newborn Shampoo",
      intro:
        "As of May 2026, the best newborn shampoos come from gentle, dermatologist-trusted brands that keep formulas tear-free, fragrance-light, and simple enough for very early skin-barrier care.",
      sectionDescription:
        "These newborn-focused picks prioritise barrier safety, tear-free cleansing, and gentler ingredient framing for the first months.",
      order: [
        "baby-shampoo-cetaphil",
        "baby-shampoo-johnsons",
        "baby-shampoo-mustela",
        "baby-shampoo-aveeno",
        "baby-shampoo-burts-bees",
      ],
    };
  }

  if (normalized.includes("tear free") || normalized.includes("tear-free")) {
    return {
      key: "tear-free",
      promptTitle: "Best Tear-Free Baby Shampoo",
      intro:
        "As of May 2026, the best tear-free baby shampoos pair gentle surfactants with parent-friendly review strength, lower fragrance load, and formulas that stay comfortable for frequent bath routines.",
      sectionDescription:
        "These options are strongest when you want easy bath-time rinsing, gentler eyes, and daily-use comfort.",
      order: [
        "baby-shampoo-johnsons",
        "baby-shampoo-cetaphil",
        "baby-shampoo-aveeno",
        "baby-shampoo-burts-bees",
        "baby-shampoo-mustela",
      ],
    };
  }

  return {
    key: "best",
    promptTitle: "Best Baby Shampoo",
    intro:
      "As of May 2026, the best baby shampoos come from reputable, dermatologist-approved brands that offer gentle, tear-free formulas, strong parent reviews, and fewer harsh ingredients like sulfates or heavy synthetic fragrance.",
    sectionDescription:
      "Based on current expert reviews and parent consensus, these are the top baby shampoo picks worth comparing first.",
    order: [
      "baby-shampoo-cetaphil",
      "baby-shampoo-aveeno",
      "baby-shampoo-burts-bees",
      "baby-shampoo-johnsons",
      "baby-shampoo-mustela",
    ],
  };
}

function reorderProducts(order) {
  const lookup = new Map(BASE_PRODUCTS.map((product) => [product.id, product]));
  return order
    .map((id) => lookup.get(id))
    .filter(Boolean)
    .map((product, index) => ({
      ...product,
      rank: index + 1,
    }));
}

export function getBabyShampooHeroSuggestions() {
  return BABY_SHAMPOO_HERO_SUGGESTIONS;
}

export function getBabyShampooSearchExperienceContent(query = "") {
  const focus = getFocus(query);
  const products = reorderProducts(focus.order);

  return {
    promptTitle: focus.promptTitle,
    searchChipLabel: focus.promptTitle,
    websitePanelTitle: "Helpful baby-care reads",
    sources: SOURCES,
    products,
    recommendations: products,
    topRatedProducts: products,
    sections: [
      {
        id: "baby-shampoo-top-picks",
        title: "Top 5 Recommended Baby Shampoos",
        description: focus.sectionDescription,
        products,
      },
    ],
    conversationalReply: {
      intro: focus.intro,
    },
    pediatricianTip:
      "Newborns usually do not need shampoo every day. Two to three washes a week is enough for most babies, and over-washing can leave the scalp drier than it needs to be.",
    quickDecisionRows: QUICK_DECISION_ROWS,
    checklist: CHECKLIST,
    preferenceCards: PREFERENCE_CARDS,
    reels: REELS,
    sidebarArticles: SIDEBAR_ARTICLES,
    sidebarHighlights: SIDEBAR_HIGHLIGHTS,
    buyingTips: BUYING_TIPS,
    comparisonShortcuts: COMPARISON_SHORTCUTS,
    followUpQuestions: FOLLOW_UP_QUESTIONS,
    resourceCountLabel: `${SIDEBAR_ARTICLES.length} sites`,
  };
}

const babyShampooData = {
  getHeroSuggestions: getBabyShampooHeroSuggestions,
  getSearchExperienceContent: getBabyShampooSearchExperienceContent,
  ContentComponent: BabyShampooSearchExperience,
  ResponseComponent: BabyShampooResponse,
};

export default babyShampooData;
