import { normalizePhrase } from "@/lib/query/queryMatcher";

const DATING_HERO_SUGGESTIONS = [
  "dating",
  "dating apps",
  "online dating",
  "dating sites",
  "relationship matching",
];

const DATING_RESPONSE_SOURCES = [
  {
    label: "PCMag",
    url: "https://www.pcmag.com/picks/the-best-dating-apps",
    description:
      "Editorial comparisons that weigh interface quality, match options, and paid plan value.",
    logoStyle: "pcmag",
  },
  {
    label: "Forbes",
    url: "https://www.forbes.com/health/dating/best-dating-sites/",
    description:
      "Consumer-oriented coverage focused on relationship intent, safety, and subscription cost.",
    logoStyle: "forbes",
  },
  {
    label: "CNET",
    url: "https://www.cnet.com/tech/services-and-software/best-dating-apps/",
    description:
      "Roundups that compare usability, mobile experience, and audience fit across major apps.",
    logoStyle: "cnet",
  },
  {
    label: "Mashable",
    url: "https://mashable.com/roundup/best-dating-apps",
    description:
      "Culture-focused recommendations covering conversation quality and niche dating communities.",
    logoStyle: "mashable",
  },
];

const DATING_RESOURCE_ARTICLES = [
  {
    title: "The Best Dating Apps for 2026",
    source: "PCMag",
    snippet:
      "Useful for comparing profile quality, premium tiers, and which apps feel more intentional.",
    url: "https://www.pcmag.com/picks/the-best-dating-apps",
  },
  {
    title: "Best Dating Sites for Serious Relationships",
    source: "Forbes",
    snippet:
      "Helpful when you want a more guided breakdown of compatibility features and pricing.",
    url: "https://www.forbes.com/health/dating/best-dating-sites/",
  },
  {
    title: "Best Dating Apps: Tried and Tested",
    source: "CNET",
    snippet:
      "Good at highlighting app experience, messaging flow, and the tradeoff between free and paid plans.",
    url: "https://www.cnet.com/tech/services-and-software/best-dating-apps/",
  },
  {
    title: "Best Dating Apps for People Who Want Something Real",
    source: "Mashable",
    snippet:
      "Useful if tone, inclusivity, and actual conversation quality matter more than swipe volume.",
    url: "https://mashable.com/roundup/best-dating-apps",
  },
];

const DATING_TOP_SOURCES = [
  {
    rank: 1,
    title: "PCMag dating app roundup",
    domain: "pcmag.com",
    note: "Editorial testing focused on app experience, pricing tiers, and overall value.",
    url: "https://www.pcmag.com/picks/the-best-dating-apps",
  },
  {
    rank: 2,
    title: "Forbes dating site guide",
    domain: "forbes.com",
    note: "High-level comparisons around serious dating, safety, and subscription cost.",
    url: "https://www.forbes.com/health/dating/best-dating-sites/",
  },
  {
    rank: 3,
    title: "CNET tested dating apps",
    domain: "cnet.com",
    note: "Practical notes on interface quality, match volume, and what the free tier gets you.",
    url: "https://www.cnet.com/tech/services-and-software/best-dating-apps/",
  },
  {
    rank: 4,
    title: "Mashable relationship-first picks",
    domain: "mashable.com",
    note: "Helpful for understanding audience fit, inclusivity, and conversation quality.",
    url: "https://mashable.com/roundup/best-dating-apps",
  },
];

const DATING_PROVIDERS = [
  {
    id: "dating-hinge",
    providerName: "Hinge",
    title: "Hinge",
    brandMark: "H",
    badge: "Best Overall",
    label: "Best Overall",
    metricLabel: "Best for",
    metricValue: "Intentional relationships",
    rating: "4.8",
    reviews: "1.2M+",
    pricing: "Free + Premium",
    shortDescription:
      "Strong fit for people who want more thoughtful prompts, deeper profiles, and better first-message context.",
    detailSummary:
      "Hinge stands out when you want dating to feel more deliberate than endless swiping. Prompt-based profiles create better openings and the audience often skews relationship-minded.",
    highlights: [
      "Prompt-based profiles improve conversation quality",
      "Good balance of free features and focused paid upgrades",
      "Feels more intentional for people tired of swipe-heavy apps",
    ],
    considerations: [
      "Popular markets can still feel competitive",
      "Some of the most helpful filters sit behind paid plans",
    ],
    quickFacts: [
      { label: "Match style", value: "Prompt-based likes", icon: "sparkles" },
      { label: "Audience", value: "Relationship-first", icon: "heart" },
      { label: "Safety", value: "Robust reporting tools", icon: "shield" },
      { label: "Pacing", value: "More deliberate", icon: "message" },
    ],
    bestForTags: [
      "Serious dating",
      "Better first messages",
      "Meaningful profiles",
    ],
    trustBadges: [
      { label: "Profile prompts" },
      { label: "Report & block tools" },
      { label: "Popular in major cities" },
    ],
    websiteUrl: "https://hinge.co/",
  },
  {
    id: "dating-bumble",
    providerName: "Bumble",
    title: "Bumble",
    brandMark: "B",
    badge: "Best for Confident Openers",
    label: "Best for Confident Openers",
    metricLabel: "Best for",
    metricValue: "Women-first conversations",
    rating: "4.6",
    reviews: "980K+",
    pricing: "Free + Premium",
    shortDescription:
      "Good if you want a cleaner interface, lighter tone, and more control over how conversations start.",
    detailSummary:
      "Bumble works well for people who want a familiar dating app experience with clearer control over messaging flow and better signaling around intent.",
    highlights: [
      "Women-first conversation dynamic changes the opening rhythm",
      "Large mainstream audience makes matching easier in many cities",
      "Profiles are easy to scan without feeling too sparse",
    ],
    considerations: [
      "Fast-paced matching can still feel swipe-heavy",
      "Free tier can be limiting if you want advanced filters",
    ],
    quickFacts: [
      { label: "Match style", value: "Swipe + intent badges", icon: "sparkles" },
      { label: "Audience", value: "Broad mainstream", icon: "users" },
      { label: "Safety", value: "Verification options", icon: "shield" },
      { label: "Tone", value: "Light and social", icon: "message" },
    ],
    bestForTags: [
      "Women-first chats",
      "Popular metro markets",
      "Casual to serious",
    ],
    trustBadges: [
      { label: "Profile verification" },
      { label: "Intent badges" },
      { label: "Large user base" },
    ],
    websiteUrl: "https://bumble.com/",
  },
  {
    id: "dating-eharmony",
    providerName: "eHarmony",
    title: "eHarmony",
    brandMark: "eH",
    badge: "Best for Compatibility",
    label: "Best for Compatibility",
    metricLabel: "Best for",
    metricValue: "Long-term matching",
    rating: "4.5",
    reviews: "640K+",
    pricing: "Paid focus",
    shortDescription:
      "Best for people who prefer a slower, more questionnaire-driven path toward serious compatibility.",
    detailSummary:
      "eHarmony is usually strongest when your goal is a more structured, compatibility-led experience rather than a high-volume mobile dating feed.",
    highlights: [
      "Detailed onboarding helps filter for long-term compatibility",
      "Strong fit for people who value guided matching over swiping",
      "Better aligned for serious relationship intent",
    ],
    considerations: [
      "Less appealing if you want a quick, casual app rhythm",
      "Paid plans matter more here than on swipe-first apps",
    ],
    quickFacts: [
      { label: "Match style", value: "Questionnaire-led", icon: "sparkles" },
      { label: "Audience", value: "Serious daters", icon: "heart" },
      { label: "Safety", value: "Moderated ecosystem", icon: "shield" },
      { label: "Pacing", value: "Slower and guided", icon: "message" },
    ],
    bestForTags: [
      "Compatibility matching",
      "Long-term focus",
      "Structured onboarding",
    ],
    trustBadges: [
      { label: "Long-form onboarding" },
      { label: "Compatibility focus" },
      { label: "Long-term intent" },
    ],
    websiteUrl: "https://www.eharmony.com/",
  },
  {
    id: "dating-match",
    providerName: "Match",
    title: "Match",
    brandMark: "M",
    badge: "Best for 30+ Daters",
    label: "Best for 30+ Daters",
    metricLabel: "Best for",
    metricValue: "Established dating pool",
    rating: "4.4",
    reviews: "510K+",
    pricing: "Paid + limited free",
    shortDescription:
      "Solid option if you want a more established dating brand, mature user base, and stronger search control.",
    detailSummary:
      "Match can feel better than swipe-first apps when you want profile depth, stronger discovery filters, and a user base that often skews a bit older.",
    highlights: [
      "Broader search and filtering can be helpful for targeted matching",
      "Audience often feels more settled than younger-first apps",
      "Profile depth supports more selective browsing",
    ],
    considerations: [
      "Interface can feel less modern than newer apps",
      "Value depends more on whether your city has a strong pool",
    ],
    quickFacts: [
      { label: "Match style", value: "Search + browse", icon: "sparkles" },
      { label: "Audience", value: "30+ serious daters", icon: "users" },
      { label: "Safety", value: "Moderation and reporting", icon: "shield" },
      { label: "Tone", value: "More classic dating site", icon: "message" },
    ],
    bestForTags: [
      "30+ dating",
      "Deeper filters",
      "More profile detail",
    ],
    trustBadges: [
      { label: "Established brand" },
      { label: "Detailed profiles" },
      { label: "Search filters" },
    ],
    websiteUrl: "https://www.match.com/",
  },
  {
    id: "dating-okcupid",
    providerName: "OkCupid",
    title: "OkCupid",
    brandMark: "OK",
    badge: "Best Free-First Option",
    label: "Best Free-First Option",
    metricLabel: "Best for",
    metricValue: "Detailed preferences",
    rating: "4.3",
    reviews: "430K+",
    pricing: "Free + Premium",
    shortDescription:
      "Worth considering if you want more profile questions, stronger identity signaling, and a usable free tier.",
    detailSummary:
      "OkCupid is useful when inclusivity, profile detail, and personalized preference filters matter more than a polished mainstream feel.",
    highlights: [
      "Question-rich profiles surface more personality early",
      "Stronger identity and preference signaling than many mainstream apps",
      "Free tier remains more usable than some competitors",
    ],
    considerations: [
      "Smaller pool than the biggest mainstream apps in some areas",
      "Interface polish is less premium than the top two picks",
    ],
    quickFacts: [
      { label: "Match style", value: "Question-based scoring", icon: "sparkles" },
      { label: "Audience", value: "Inclusive communities", icon: "users" },
      { label: "Safety", value: "Identity preferences", icon: "shield" },
      { label: "Tone", value: "Profile-heavy", icon: "message" },
    ],
    bestForTags: [
      "Inclusive matching",
      "Detailed preferences",
      "Better free tier",
    ],
    trustBadges: [
      { label: "Question prompts" },
      { label: "Preference depth" },
      { label: "Inclusive identity options" },
    ],
    websiteUrl: "https://www.okcupid.com/",
  },
];

const DATING_CATEGORY_HIGHLIGHTS = [
  {
    title: "Intent over endless swiping",
    description:
      "The strongest picks do a better job of surfacing relationship intent early instead of forcing more guesswork.",
    icon: "heart",
  },
  {
    title: "Safety signals matter",
    description:
      "Photo verification, clear reporting tools, and profile moderation often separate the better experiences from the noisy ones.",
    icon: "shield",
  },
  {
    title: "Conversation quality wins",
    description:
      "Apps with prompts, richer profiles, or stronger match context usually lead to better first messages and less ghosting.",
    icon: "message",
  },
];

const DATING_BEST_FOR_CATEGORIES = [
  {
    title: "Best for serious relationships",
    description:
      "Hinge and eHarmony tend to feel strongest when relationship intent matters more than volume.",
    providerId: "dating-hinge",
    tag: "Intentional",
  },
  {
    title: "Best for compatibility matching",
    description:
      "eHarmony works best when you want guided onboarding and more structured compatibility filters.",
    providerId: "dating-eharmony",
    tag: "Compatibility",
  },
  {
    title: "Best for women-first conversations",
    description:
      "Bumble stands out if you care about opening dynamics and a lighter, more social mobile experience.",
    providerId: "dating-bumble",
    tag: "Conversation style",
  },
  {
    title: "Best for 30+ daters",
    description:
      "Match is useful if you want a more established audience with deeper filters and profile detail.",
    providerId: "dating-match",
    tag: "Established pool",
  },
];

const DATING_MATCHING_MODELS = [
  {
    title: "Prompt-led matching",
    description:
      "Best when you want more context before sending a message and fewer blank-profile conversations.",
    icon: "message",
  },
  {
    title: "Compatibility-led matching",
    description:
      "Better for longer onboarding, guided questionnaires, and long-term relationship intent.",
    icon: "sparkles",
  },
  {
    title: "Search-led matching",
    description:
      "Useful when you care more about filters, age ranges, and browsing control than pure swipe flow.",
    icon: "users",
  },
];

const DATING_SAFETY_CHECKLIST = {
  greenFlags: [
    "Clear profile verification or selfie checks",
    "Easy-to-find blocking and reporting tools",
    "Intent badges or profile prompts that reduce ambiguity",
    "Location controls and privacy settings you can actually manage",
  ],
  watchFors: [
    "Profiles with no context, no prompts, or inconsistent details",
    "Pressure to move off-platform immediately",
    "Vague relationship intent after multiple conversations",
    "Paid upgrades that hide too many core safety or discovery tools",
  ],
};

const DATING_CONVERSATION_STARTERS = [
  {
    title: "Ask about a specific prompt",
    prompt:
      "Your answer about the best spontaneous trip looked fun. What made that one stand out?",
  },
  {
    title: "Use shared context",
    prompt:
      "You mentioned liking low-key weekends. What does an ideal Saturday actually look like for you?",
  },
  {
    title: "Lead with intention",
    prompt:
      "I liked how specific your profile felt. What are you hoping this app is best at for you right now?",
  },
];

const DATING_FOLLOW_UP_QUESTIONS = [
  "best dating app for serious relationships",
  "dating apps for women over 30",
  "best free dating apps in usa",
  "relationship matching apps with detailed profiles",
];

const DATING_SIDEBAR_STATS = [
  { label: "Mainstream picks", value: "5" },
  { label: "Editorial sources", value: "4" },
  { label: "Focus", value: "Intent + safety" },
];

function getDatingProviderById(providerId) {
  return DATING_PROVIDERS.find((provider) => provider.id === providerId) || null;
}

function detectDatingFocus(query = "", resolvedQuery = null) {
  const normalized = normalizePhrase(query);
  const productType = normalizePhrase(resolvedQuery?.entities?.productType || "");

  if (
    productType === "relationship matching" ||
    /\brelationship matching\b|\bmatchmaking\b|\bcompatibility\b/.test(normalized)
  ) {
    return "matching";
  }

  if (
    productType === "dating sites" ||
    /\bdating site\b|\bdating sites\b/.test(normalized)
  ) {
    return "sites";
  }

  if (
    productType === "dating apps" ||
    /\bdating app\b|\bdating apps\b|\bonline dating\b/.test(normalized)
  ) {
    return "apps";
  }

  return "general";
}

function sortProvidersForFocus(providers, focus) {
  const orderByFocus = {
    apps: [
      "dating-hinge",
      "dating-bumble",
      "dating-okcupid",
      "dating-eharmony",
      "dating-match",
    ],
    sites: [
      "dating-match",
      "dating-eharmony",
      "dating-hinge",
      "dating-bumble",
      "dating-okcupid",
    ],
    matching: [
      "dating-eharmony",
      "dating-hinge",
      "dating-match",
      "dating-okcupid",
      "dating-bumble",
    ],
    general: [
      "dating-hinge",
      "dating-bumble",
      "dating-eharmony",
      "dating-match",
      "dating-okcupid",
    ],
  };

  const ranking = orderByFocus[focus] || orderByFocus.general;

  return [...providers].sort(
    (left, right) => ranking.indexOf(left.id) - ranking.indexOf(right.id)
  );
}

function buildPromptTitle(focus, location) {
  if (focus === "sites") {
    return `Best Dating Sites in ${location}`;
  }

  if (focus === "matching") {
    return `Best Relationship Matching Platforms in ${location}`;
  }

  if (focus === "apps") {
    return `Best Dating Apps in ${location}`;
  }

  return `Dating Apps and Sites Worth Trying in ${location}`;
}

function buildIntroText(focus, location) {
  if (focus === "sites") {
    return `ANSI reviewed major dating sites used across ${location} to find options that feel more intentional, safer, and better suited for real relationship goals.`;
  }

  if (focus === "matching") {
    return `ANSI compared relationship-matching platforms across ${location} to surface the options that do the best job of turning compatibility signals into better conversations.`;
  }

  if (focus === "apps") {
    return `ANSI analyzed the biggest dating apps in ${location} to highlight the platforms with the best mix of safety tools, conversation quality, and relationship intent.`;
  }

  return `ANSI compared mainstream dating apps and dating sites in ${location} to find the options that balance profile quality, safety signals, and long-term fit.`;
}

function buildSectionMeta(focus) {
  if (focus === "sites") {
    return {
      title: "Top Dating Sites",
      description:
        "These picks lean more relationship-focused, with stronger profile depth and more structured discovery than swipe-first apps.",
      helperLabel: "Best for serious intent",
    };
  }

  if (focus === "matching") {
    return {
      title: "Top Relationship Matching Picks",
      description:
        "These services do the most to turn compatibility signals, profile detail, and intent into better-quality matches.",
      helperLabel: "Compatibility-first",
    };
  }

  if (focus === "apps") {
    return {
      title: "Top Dating Apps",
      description:
        "These are the strongest app-first options if you want good conversation prompts, safety tools, and better fit by intent.",
      helperLabel: "Most balanced picks",
    };
  }

  return {
    title: "Top Dating Platforms",
    description:
      "A shortlist of apps and sites that feel strongest for relationship intent, conversation quality, and safety basics.",
    helperLabel: "ANSI shortlist",
  };
}

const datingData = {
  getHeroSuggestions() {
    return DATING_HERO_SUGGESTIONS;
  },
  getSearchExperienceContent(query = "", resolvedQuery = null) {
    const focus = detectDatingFocus(query, resolvedQuery);
    const location = resolvedQuery?.entities?.location || "USA";
    const providers = sortProvidersForFocus(DATING_PROVIDERS, focus);
    const sectionMeta = buildSectionMeta(focus);

    return {
      promptTitle: buildPromptTitle(focus, location),
      conversationalReply: {
        intro: buildIntroText(focus, location),
      },
      variation: focus,
      providers,
      topRatedProducts: providers,
      topSources: DATING_TOP_SOURCES,
      sources: DATING_RESPONSE_SOURCES,
      resourceArticles: DATING_RESOURCE_ARTICLES,
      relatedSearches: DATING_FOLLOW_UP_QUESTIONS,
      followUpQuestions: DATING_FOLLOW_UP_QUESTIONS,
      recentQueries: [
        { label: "dating apps", time: "Just now" },
        { label: "best dating sites", time: "43m ago" },
        { label: "relationship matching", time: "Yesterday" },
      ],
      websitePanelTitle: "Trusted dating guides",
      sidebarSummary:
        "These picks emphasize relationship intent, profile depth, and safety basics over raw match volume.",
      sidebarStats: DATING_SIDEBAR_STATS,
      lookedAtSites: ["PCMag", "Forbes", "CNET", "Mashable"],
      categoryHighlights: DATING_CATEGORY_HIGHLIGHTS,
      bestForCategories: DATING_BEST_FOR_CATEGORIES.map((item) => ({
        ...item,
        provider: getDatingProviderById(item.providerId),
      })),
      matchingModels: DATING_MATCHING_MODELS,
      safetyChecklist: DATING_SAFETY_CHECKLIST,
      conversationStarters: DATING_CONVERSATION_STARTERS,
      sections: [
        {
          id: `dating-${focus}`,
          title: sectionMeta.title,
          description: sectionMeta.description,
          helperLabel: sectionMeta.helperLabel,
          products: providers,
        },
      ],
    };
  },
};

export default datingData;
