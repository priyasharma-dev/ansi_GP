"use client";

const LOWERCASE_WORDS = new Set([
  "a",
  "an",
  "and",
  "as",
  "at",
  "by",
  "for",
  "in",
  "of",
  "on",
  "or",
  "the",
  "to",
  "under",
  "with",
]);

function formatWord(word, index) {
  if (!word) {
    return word;
  }

  if (/\d/.test(word) || word === word.toUpperCase()) {
    return word;
  }

  const normalized = word.toLowerCase();

  if (index > 0 && LOWERCASE_WORDS.has(normalized)) {
    return normalized;
  }

  return normalized.charAt(0).toUpperCase() + normalized.slice(1);
}

export function formatCategoryPageTitle(query = "", categoryLabel = "Results") {
  const trimmedQuery = String(query || "").trim();

  if (!trimmedQuery) {
    return categoryLabel;
  }

  return trimmedQuery
    .split(/\s+/)
    .map((word, index) => formatWord(word, index))
    .join(" ");
}

export function resolveCategoryPageTitle({
  query = "",
  contentTitle = "",
  categoryLabel = "Results",
}) {
  const trimmedContentTitle = String(contentTitle || "").trim();

  if (trimmedContentTitle) {
    return trimmedContentTitle;
  }

  return formatCategoryPageTitle(query, categoryLabel);
}

function createSourceItem({
  id,
  title,
  subtitle,
  description,
  badge,
  meta,
  logoText,
  image,
  href,
  kind,
}) {
  return {
    id,
    title,
    subtitle,
    description,
    badge,
    meta,
    logoText,
    image,
    href,
    kind,
  };
}

function buildSourceItemsFromSources(sources = []) {
  return sources.map((source, index) =>
    createSourceItem({
      id: source.id || source.title || `source-${index}`,
      title: source.title || source.name || "Recommended source",
      subtitle: source.domain || source.source || "Source",
      description: source.note || source.description || "",
      badge: source.logo || source.status || "Source",
      meta: source.domain || source.note || "",
      logoText: source.logoText || source.logo || source.domain?.[0] || "S",
      image: source.image || source.thumbnail || "",
      href: source.url || source.href || "",
      kind: "source",
    })
  );
}

function buildSourceItemsFromWebsites(websites = []) {
  return websites.map((website, index) =>
    createSourceItem({
      id: website.id || website.name || `website-${index}`,
      title: website.name || website.title || "Website",
      subtitle: website.domain || "Trusted source",
      description: website.note || "",
      badge: website.rank ? `#${website.rank}` : website.rating || "Site",
      meta: website.rating ? `${website.rating} rating` : website.domain || "",
      logoText: website.logoText || website.name?.[0] || "W",
      image: website.image || website.thumbnail || "",
      href: website.url || website.href || "",
      kind: "website",
    })
  );
}

function buildSourceItemsFromProducts(products = []) {
  return products.map((product, index) =>
    createSourceItem({
      id: product.id || product.title || `product-${index}`,
      title: product.title || "Recommended product",
      subtitle: product.subtitle || product.brand || "Product",
      description: product.description || "",
      badge: product.price || product.rating || "Product",
      meta:
        product.rating && product.reviews
          ? `${product.rating} · ${product.reviews}`
          : product.brand || "",
      logoText: product.brand?.[0] || product.title?.[0] || "P",
      image: product.image || product.thumbnail || "",
      href: product.url || product.href || "",
      kind: "product",
    })
  );
}

function resolveCountFromLookedAtSites(lookedAtSites = []) {
  if (!Array.isArray(lookedAtSites) || lookedAtSites.length === 0) {
    return null;
  }

  return lookedAtSites.reduce((count, item) => {
    if (typeof item !== "string") {
      return count + 1;
    }

    const extraMatch = item.match(/^\+(\d+)$/);

    if (extraMatch) {
      return count + Number(extraMatch[1]);
    }

    return count + 1;
  }, 0);
}

export function buildRightPanelContent(content = {}) {
  const sourceItems = buildSourceItemsFromSources(content.topSources || []);
  const websiteItems = buildSourceItemsFromWebsites(content.topWebsites || []);
  const productItems = buildSourceItemsFromProducts(content.topRatedProducts || []);

  const items =
    sourceItems.length > 0
      ? sourceItems
      : websiteItems.length > 0
        ? websiteItems
        : productItems;

  const countFromLookedAtSites = resolveCountFromLookedAtSites(content.lookedAtSites);
  const count = countFromLookedAtSites || items.length;
  const labelByKind =
    sourceItems.length > 0
      ? count === 1
        ? "source"
        : "sources"
      : websiteItems.length > 0
        ? count === 1
          ? "site"
          : "sites"
        : count === 1
          ? "product"
          : "products";
  const countLabel = count > 0 ? `${count} ${labelByKind}` : "Sources";
  const questions = Array.isArray(content.relatedSearches) && content.relatedSearches.length > 0
    ? content.relatedSearches
    : Array.isArray(content.recentQueries)
      ? content.recentQueries.map((item) => item.label).filter(Boolean)
      : [];

  return {
    items,
    countLabel,
    title: content.websitePanelTitle || "Top sources",
    questions,
  };
}
