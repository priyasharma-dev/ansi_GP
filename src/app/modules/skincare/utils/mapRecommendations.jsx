export function mapRecommendations(data = []) {
  return data.map((product) => ({
    id: product.product_id,

    title: product.title,

    brand: product.brand,

    category: product.subcategory,

    subtitle: product.brand,

    image:
      "https://images.unsplash.com/photo-1556228578-8c89e6adf883",

    price: product.price,

    originalPrice:
      Math.round(
        product.price /
          (1 - product.discount_percentage / 100)
      ),

    discount: product.discount_percentage,

    rating: product.rating,

    reviews: product.review_count,

    description:
      `${product.subcategory} by ${product.brand}`,

    tags:
      product.tags?.[0]
        ?.split(";")
        ?.slice(0, 2) || [],

    badge: "Best Overall",
  }));
}