 

// import recommendationResponse from "./recommendationResponse.json";

// import { mapRecommendations } from "../utils/mapRecommendations";
// import { mapCatalogSections } from "../utils/mapCatalogSections";

 export const skincareHeroSuggestions = [
  "Best serum for acne marks",
  "Best moisturizer for dry skin",
  "Best sunscreen under ₹500",
  "Best toner for glowing skin",
];

//  const apiSections =
//   mapCatalogSections(recommendationResponse);

 const fallbackProducts = [

{
  id: "sk1",
  title: "Barrier Repair Moisturizer",
  badge: "Best for Moisturization",
    skinType: "Dry skin",

  category: "Moisturizer",
  subtitle: "Hydration",
  image: "https://images.unsplash.com/photo-1556228578-8c89e6adf883",
  price: 549,
  originalPrice: 699,
  discount: 22,
  rating: 4.6,
  reviews: "12.5K",
  description:
    "Non-comedogenic moisturizer with ceramides and deep hydration.",
  tags: ["Ceramide", "Oil-Free"],
},

{
  id: "sk2",
  title: "Gentle Gel Cleanser",
  badge: "Daily Cleanse",
   skinType: "Oily skin",
  category: "Cleanser",
  subtitle: "Daily Use",
  image: "https://images.unsplash.com/photo-1571781926291-c477ebfd024b",
  price: 899,
  originalPrice: 1099,
  discount: 18,
  rating: 4.5,
  reviews: "8.9K",
  description:
    "Lightweight gel cleanser that removes dirt without drying skin.",
  tags: ["Hyaluronic Acid", "Oil-Free"],
},

{
  id: "sk3",
  title: "Vitamin C Glow Serum",
  badge: "Brightening",
  skinType: "Combination skin",
  category: "Serum",
  subtitle: "Glow Boost",
  image: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be",
  price: 699,
  originalPrice: 899,
  discount: 22,
  rating: 4.6,
  reviews: "9.2K",
  description:
    "Boosts glow and helps reduce pigmentation and dullness.",
  tags: ["Vitamin C", "Niacinamide"],
},

{
  id: "sk4",
  title: "La Shield Fisico Sunscreen SPF 50+",
  badge: "Best Sunscreen",
  skinType: "All skin types",
  category: "Sunscreen",
  subtitle: "Protection",
  image: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9",
  price: 699,
  originalPrice: 899,
  discount: 22,
  rating: 4.6,
  reviews: "9.2K",
  description:
    "Broad spectrum protection with no white cast.",
  tags: ["SPF 50+", "PA++++"],
},

{
  id: "sk5",
  title: "Niacinamide Balance Serum",
  badge: "Oil Control",
  skinType: "Oily, Acne-prone skin",
  category: "Serum",
  subtitle: "Pore Care",
  image: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9",
  price: 545,
  originalPrice: 645,
  discount: 15,
  rating: 4.4,
  reviews: "6.3K",
  description:
    "Controls excess oil and minimizes visible pores.",
  tags: ["Niacinamide", "Zinc PCA"],
},

{
  id: "sk6",
  title: "Overnight Recovery Cream",
  badge: "Night Repair",
  skinType: "Dry, Sensitive skin",
  category: "Night Cream",
  subtitle: "Night Routine",
  image: "https://images.unsplash.com/photo-1612817288484-6f916006741a",
  price: 499,
  originalPrice: 609,
  discount: 17,
  rating: 4.3,
  reviews: "5.8K",
  description:
    "Repairs skin overnight and deeply nourishes dry patches.",
  tags: ["Ceramide", "Peptides"],
},

{
  id: "sk7",
  title: "Hydrating Rice Toner",
  badge: "Best Toner",
  skinType: "Sensitive skin",
  category: "Toner",
  subtitle: "Hydration",
  image: "https://images.unsplash.com/photo-1625772452859-1c03d5bf1137",
  price: 420,
  originalPrice: 599,
  discount: 30,
  rating: 4.5,
  reviews: "5.9K",
  description:
    "Deeply hydrates and refreshes sensitive skin.",
  tags: ["Rice Water", "Alcohol-Free"],
},

{
  id: "sk8",
  title: "Tea Tree Acne Cleanser",
  badge: "Acne Care",
  skinType: "Acne-prone skin",
  category: "Cleanser",
  subtitle: "Deep Clean",
  image: "https://images.unsplash.com/photo-1556228578-567ba127e37f",
  price: 349,
  originalPrice: 499,
  discount: 28,
  rating: 4.3,
  reviews: "6.1K",
  description:
    "Gentle foaming cleanser for acne control.",
  tags: ["Tea Tree", "Salicylic Acid"],
},

{
  id: "sk9",
  title: "Simple Soothing Facial Toner",
  badge: "Best Value",
  skinType: "Sensitive skin",
  category: "Toner",
  subtitle: "Sensitive Care",
  image: "https://images.unsplash.com/photo-1515377905703-c4788e51af15",
  price: 375,
  originalPrice: 460,
  discount: 17,
  rating: 4.4,
  reviews: "7.1K",
  description:
    "Soothes irritation and hydrates the skin.",
  tags: ["Witch Hazel", "Alcohol-Free"],
},

{
  id: "sk10",
  title: "Ceramide Barrier Cream",
  badge: "Best for Mosturizer",
  skinType: "Dry skin",
  category: "Moisturizer",
  subtitle: "Deep Moisture",
  image: "https://images.unsplash.com/photo-1611080541599-8c6dbde6ed28",
  price: 699,
  originalPrice: 899,
  discount: 22,
  rating: 4.8,
  reviews: "9.8K",
  description:
    "Strengthens skin barrier and locks hydration.",
  tags: ["Ceramide", "Barrier Repair"],
},

{
  id: "sk11",
  title: "2% Salicylic Acid Serum",
  badge: "Acne Treatment",
  skinType: "Oily, Acne-prone skin",
  category: "Serum",
  subtitle: "Oil Control",
  image: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be",
  price: 549,
  originalPrice: 699,
  discount: 22,
  rating: 4.6,
  reviews: "12.5K",
  description:
    "Reduces acne and controls excess oil effectively.",
  tags: ["Salicylic Acid", "Zinc"],
},

{
  id: "sk12",
  title: "Pond's Super Light Gel",
  badge: "Lightweight",
  skinType: "All skin types",
  category: "Moisturizer",
  subtitle: "Hydration",
  image: "https://images.unsplash.com/photo-1596755389378-c31d21fd1273",
  price: 299,
  originalPrice: 349,
  discount: 14,
  rating: 4.3,
  reviews: "6.7K",
  description:
    "Instant hydration with a lightweight gel formula.",
  tags: ["Vitamin E", "Glycerin"],
},

{
  id: "sk13",
  title: "Re'equil Oil Free Moisturizer",
  badge: "Best for Acne-Prone",
  skinType: "Acne-prone skin",
  category: "Moisturizer",
  subtitle: "Oil-Free",
  image: "https://images.unsplash.com/photo-1556228578-dd6a5f0b29b6",
  price: 545,
  originalPrice: 645,
  discount: 15,
  rating: 4.4,
  reviews: "6.3K",
  description:
    "Non-comedogenic and calms irritated skin.",
  tags: ["Niacinamide", "Ceramide"],
},

{
  id: "sk14",
  title: "Niacinamide Glow Serum",
  badge: "Dark Spot Care",
  skinType: "Combination skin",
  category: "Serum",
  subtitle: "Brightening",
  image: "https://images.unsplash.com/photo-1571781926291-c477ebfd024b",
  price: 620,
  originalPrice: 820,
  discount: 24,
  rating: 4.7,
  reviews: "10.1K",
  description:
    "Fades acne marks and improves skin texture.",
  tags: ["Niacinamide", "Tranexamic Acid"],
},

{
  id: "sk15",
  title: "Gentle Milk Cleanser",
  badge: "Daily Cleanse",
  skinType: "Sensitive, Dry skin",
  category: "Cleanser",
  subtitle: "Soft Clean",
  image: "https://images.unsplash.com/photo-1556228720-195a672e8a03",
  price: 299,
  originalPrice: 399,
  discount: 25,
  rating: 4.2,
  reviews: "3.9K",
  description:
    "Creamy cleanser for calm and soft skin.",
  tags: ["Milk Protein", "pH Balanced"],
},

{
  id: "sk16",
  title: "Aloe Calm Toner",
  badge: "Sensitive Care",
  skinType: "Sensitive skin",
  category: "Toner",
  subtitle: "Soothing",
  image: "https://images.unsplash.com/photo-1515377905703-c4788e51af15",
  price: 450,
  originalPrice: 599,
  discount: 24,
  rating: 4.5,
  reviews: "6.4K",
  description:
    "Alcohol-free toner that calms redness instantly.",
  tags: ["Aloe Vera", "Alcohol-Free"],
},

{
  id: "sk17",
  title: "Daily Dew Moisturizer",
  badge: "Hydration Boost",
  skinType: "Dry skin",
  category: "Moisturizer",
  subtitle: "Daily Moisture",
  image: "https://images.unsplash.com/photo-1596755389378-c31d21fd1273",
  price: 520,
  originalPrice: 699,
  discount: 25,
  rating: 4.6,
  reviews: "7.8K",
  description:
    "Long-lasting hydration with ceramides.",
  tags: ["Ceramide", "Glycerin"],
},

{
  id: "sk18",
  title: "SPF Matte Sunscreen Gel",
  badge: "Oil-Free SPF",
  skinType: "Oily skin",
  category: "Sunscreen",
  subtitle: "UV Protection",
  image: "https://images.unsplash.com/photo-1556228578-567ba127e37f",
  price: 599,
  originalPrice: 799,
  discount: 25,
  rating: 4.7,
  reviews: "8.5K",
  description:
    "Matte sunscreen with lightweight texture.",
  tags: ["SPF 50", "PA++++"],
},

{
  id: "sk19",
  title: "Retinol Night Serum",
  badge: "Night Repair",
  skinType: "Mature skin",
  category: "Serum",
  subtitle: "Retinol Care",
  image: "https://images.unsplash.com/photo-1625772452859-1c03d5bf1137",
  price: 899,
  originalPrice: 1199,
  discount: 25,
  rating: 4.8,
  reviews: "14.2K",
  description:
    "Smoothens texture and reduces fine lines.",
  tags: ["Retinol", "Peptides"],
},

{
  id: "sk20",
  title: "Foam Deep Clean Face Wash",
  badge: "Deep Clean",
  skinType: "Oily skin",
  category: "Cleanser",
  subtitle: "Oil Removal",
  image: "https://images.unsplash.com/photo-1556228578-dd6a5f0b29b6",
  price: 320,
  originalPrice: 420,
  discount: 23,
  rating: 4.4,
  reviews: "5.3K",
  description:
    "Removes excess oil and dirt effectively.",
  tags: ["Salicylic Acid", "Oil-Control"],
},
]

// export const skincareSections =
//   apiSections?.length
//     ? apiSections
//     : [
//         {
//           id: "fallback",
//           title: "Quick picks",
//           products: fallbackProducts,
//         },
//       ];
export const skincareSections = [
  {
    id: "quick-picks",
    title: "Quick picks",
    products: fallbackProducts,
  },
];

const skincareSidebarHighlights = [
  "Barrier-first picks keep routines effective without overloading active ingredients.",
  "Daily sunscreen and a gentle cleanser remain the highest-impact basics for most skin types.",
  "Serums and moisturizers in this list prioritize hydration, calming support, and glow retention.",
];

const skincareSidebarResources = [
  {
    title: "How to build a simple skincare routine that actually sticks",
    source: "ANSI Editorial",
    snippet:
      "Start with cleanser, moisturizer, and SPF. Add a targeted serum only after the basics feel comfortable.",
    url: "/?q=simple%20skincare%20routine",
  },
  {
    title: "Picking products by skin type instead of trends",
    source: "Product research",
    snippet:
      "Dry skin benefits from ceramides and humectants, while oily routines do better with lightweight, non-comedogenic textures.",
    url: "/?q=best%20skincare%20for%20different%20skin%20types",
  },
  {
    title: "Actives worth knowing before you buy another serum",
    source: "Ingredient guide",
    snippet:
      "Niacinamide, vitamin C, salicylic acid, and retinol solve different problems, so matching the active to the goal matters.",
    url: "/?q=best%20skincare%20actives%20explained",
  },
];

const skincareFollowUpQuestions = [
  "Best serum for acne marks under ₹1,000",
  "Best sunscreen for oily skin under ₹500",
  "Simple night skincare routine for dry skin",
  "Best beginner skincare routine for combination skin",
];

export const skincareContent = {
  conversationalReply: {
    intro:
      "I found the best skincare recommendations based on your search.",
  },

  sections: skincareSections,

recommendations:
  skincareSections.flatMap(
    (section) => section.products
  ),

  sidebarHighlights: skincareSidebarHighlights,

  sidebarResources: skincareSidebarResources,

  followUpQuestions: skincareFollowUpQuestions,
};
