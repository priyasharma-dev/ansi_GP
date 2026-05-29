/**
 * 🧩 SCHEMA REGISTRY
 * Base UI templates for each category
 */

export const schemaRegistry = {
    /**
     *  FASHION
     */
    fashion: {
        layout: "FashionLayout",

        components: [
            {
                type: "hero",
            },

            {
                type: "filters",
            },

            {
                type: "productGrid",
            },
        ],
    },

    /**
     *  ELECTRONICS
     */
    electronics: {
        layout: "ElectronicsLayout",

        components: [
            {
                type: "hero",
            },

            {
                type: "specs",
            },

            {
                type: "comparisonTable",
            },

            {
                type: "productGrid",
            },
        ],
    },

    /**
     *  FOOD
     */
    food: {
        layout: "FoodLayout",

        components: [
            {
                type: "hero",
            },

            {
                type: "recipeList",
            },
        ],
    },
    "baby-shampoo": {
        layout: "BabyShampooLayout",

        components: [
            {
                type: "hero",
            },

            {
                type: "productGrid",
            },
        ],
    },
    insurance: {
        layout: "InsuranceLayout",

        components: [
            {
                type: "hero",
            },

            {
                type: "productGrid",
            },
        ],
    },
    "debt-relief": {
        layout: "DebtReliefLayout",

        components: [
            {
                type: "hero",
            },

            {
                type: "productGrid",
            },
        ],
    },
    dating: {
        layout: "InsuranceLayout",

        components: [
            {
                type: "hero",
            },

            {
                type: "productGrid",
            },
        ],
    },
    movie: {
        layout: "MovieLayout",

        components: [
            {
                type: "hero",
            },

            {
                type: "productGrid",
            },
        ],
    },
    games: {
        layout: "GamesLayout",

        components: [
            {
                type: "hero",
            },

            {
                type: "productGrid",
            },
        ],
    },
    skincare: {
        layout: "SkincareLayout",

        components: [
            {
                type: "hero",
            },

            {
                type: "filters",
            },

            {
                type: "trending",
            },

            {
                type: "productGrid",
            },
        ],
    },
    news: {
        layout: "NewsLayout",
        components: [
            {
                type: "hero",
            },

            {
                type: "breakingNews",
            },


            {
                type: "newsFeed",
            },
        ],
    },
    clarification: {
        layout: "DefaultLayout",
        components: [
            {
                type: "hero",
            },
        ],
    },
  /**
   * GENERIC DEFAULT
   */
  generic: {
        layout: "DefaultLayout",

        components: [
            {
                type: "hero",
            },
        ],
    },
};
