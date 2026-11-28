// Cover photos for blog articles, from Unsplash (free to use under the Unsplash License).
// Images are hotlinked from Unsplash's CDN (keeping the `ixid` parameter), as the Unsplash API
// guidelines require, and every photo is credited to its photographer.
// To add a cover: pick a photo on Unsplash, register the download, and add an entry below.

export interface CoverPhoto {
  /** Unsplash `urls.raw` value, including its ixid parameter. */
  raw: string;
  alt: string;
  photographer: string;
  username: string;
  /** Unsplash photo page. */
  photoPage: string;
}

const UTM = "utm_source=twoclicks_media&utm_medium=referral";

export const covers: Record<string, CoverPhoto> = {
  "get-shopify-products-recommended-by-chatgpt": {
    raw: "https://images.unsplash.com/photo-1592179900370-57ae776846a2?ixid=M3wxMTQ3NjI0fDB8MXxzZWFyY2h8NXx8aGFuZHMlMjBob2xkaW5nJTIwcGhvbmUlMjBvbmxpbmUlMjBzaG9wcGluZ3xlbnwxfDB8fHwxNzk1ODk0OTUzfDA&ixlib=rb-4.1.0",
    alt: "Two hands holding a smartphone while scrolling a shopping feed",
    photographer: "Nathana Rebouças",
    username: "nathanareboucas",
    photoPage: "https://unsplash.com/photos/person-holding-white-iphone-5-c-xE5SAT0WeTQ",
  },
  "agentic-commerce-shopify-ai-shopping-agents": {
    raw: "https://images.unsplash.com/photo-1587293852726-70cdb56c2866?ixid=M3wxMTQ3NjI0fDB8MXxzZWFyY2h8MXx8d2FyZWhvdXNlJTIwcGFyY2VscyUyMHNoZWx2ZXN8ZW58MXwwfHx8MTc5NTg5NDk1M3ww&ixlib=rb-4.1.0",
    alt: "Tall warehouse racks stacked with cardboard boxes",
    photographer: "CHUTTERSNAP",
    username: "chuttersnap",
    photoPage: "https://unsplash.com/photos/brown-cardboard-boxes-on-white-metal-rack-BNBA1h-NgdY",
  },
  "ai-conversion-rate-optimization-shopify": {
    raw: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixid=M3wxMTQ3NjI0fDB8MXxzZWFyY2h8MXx8YW5hbHl0aWNzJTIwZGFzaGJvYXJkJTIwbGFwdG9wfGVufDF8MHx8fDE3OTU4OTQ5NTN8MA&ixlib=rb-4.1.0",
    alt: "Laptop screen showing website analytics graphs",
    photographer: "Luke Chesser",
    username: "lukechesser",
    photoPage: "https://unsplash.com/photos/graphs-of-performance-analytics-on-a-laptop-screen-JKUTrJ4vK00",
  },
  "geo-vs-seo-ecommerce": {
    raw: "https://images.unsplash.com/photo-1516382799247-87df95d790b7?ixid=M3wxMTQ3NjI0fDB8MXxzZWFyY2h8Mnx8bWFnbmlmeWluZyUyMGdsYXNzfGVufDF8MHx8fDE3OTU4OTQ5NTV8MA&ixlib=rb-4.1.0",
    alt: "Magnifying glass resting on a laptop keyboard",
    photographer: "Agence Olloweb",
    username: "olloweb",
    photoPage: "https://unsplash.com/photos/magnifying-glass-near-gray-laptop-computer-d9ILr-dbEdg",
  },
  "shopify-conversion-rate-benchmarks-2026": {
    raw: "https://images.unsplash.com/photo-1543286386-713bdd548da4?ixid=M3wxMTQ3NjI0fDB8MXxzZWFyY2h8Mnx8Y2hhcnRzJTIwZ3JhcGhzJTIwcHJpbnRlZCUyMHBhcGVyfGVufDF8MHx8fDE3OTU4OTQ5NTR8MA&ixlib=rb-4.1.0",
    alt: "Hand-drawn line graph on paper next to a metal ruler and pens",
    photographer: "Isaac Smith",
    username: "isaacmsmith",
    photoPage: "https://unsplash.com/photos/line-graph-with-ruler-and-pens-6EnTPvPPL6I",
  },
  "best-ai-tools-for-shopify": {
    raw: "https://images.unsplash.com/photo-1591382696684-38c427c7547a?ixid=M3wxMTQ3NjI0fDB8MXxzZWFyY2h8Nnx8d29ya3NwYWNlJTIwZGVzayUyMGxhcHRvcHxlbnwxfDB8fHwxNzk1ODk0OTU0fDA&ixlib=rb-4.1.0",
    alt: "Laptop on a wooden desk beside a sunny window and house plants",
    photographer: "Mikey Harris",
    username: "mikeyharris",
    photoPage: "https://unsplash.com/photos/macbook-pro-on-brown-wooden-table-kw0z6RyvC0s",
  },
  "shopify-product-pages-ai-assistants-cite": {
    raw: "https://images.unsplash.com/photo-1583209814683-c023dd293cc6?ixid=M3wxMTQ3NjI0fDB8MXxzZWFyY2h8M3x8c2tpbmNhcmUlMjBwcm9kdWN0cyUyMGZsYXQlMjBsYXl8ZW58MXwwfHx8MTc5NTg5NDk1NHww&ixlib=rb-4.1.0",
    alt: "Flat lay of pink skincare and cosmetic products on a pale background",
    photographer: "pmv chamara",
    username: "pmvch",
    photoPage: "https://unsplash.com/photos/pink-cosmetic-containers-and-makeup-brush-dMjkQJs58uo",
  },
  "ai-personalization-shopify-playbook": {
    raw: "https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?ixid=M3wxMTQ3NjI0fDB8MXxzZWFyY2h8MXx8Y2xvdGhpbmclMjBib3V0aXF1ZSUyMHNob3BwaW5nfGVufDF8MHx8fDE3OTU4OTQ5NTR8MA&ixlib=rb-4.1.0",
    alt: "Clothing boutique with racks of clothes under warm pendant lights",
    photographer: "Clark Street Mercantile",
    username: "mercantile",
    photoPage: "https://unsplash.com/photos/clothing-boutique-interior-with-hanging-racks-qnKhZJPKFD8",
  },
  "is-your-shopify-store-invisible-to-ai-checklist": {
    raw: "https://images.unsplash.com/photo-1754039985008-a15410211b67?ixid=M3wxMTQ3NjI0fDB8MXxzZWFyY2h8NHx8Y2hlY2tsaXN0JTIwbm90ZWJvb2slMjBwZW58ZW58MXwwfHx8MTc5NTg5NDk1NHww&ixlib=rb-4.1.0",
    alt: "Hand ticking items off a checklist in a notebook",
    photographer: "Jakub Żerdzicki",
    username: "jakubzerdzicki",
    photoPage: "https://unsplash.com/photos/someone-is-checking-items-off-a-checklist-weJ7qyjHYwk",
  },
  "shopify-sidekick-for-cro": {
    raw: "https://images.unsplash.com/photo-1753161618037-e6a8f740fd47?ixid=M3wxMTQ3NjI0fDB8MXxzZWFyY2h8NHx8c21hbGwlMjBidXNpbmVzcyUyMG93bmVyJTIwbGFwdG9wfGVufDF8MHx8fDE3OTU4OTQ5NTR8MA&ixlib=rb-4.1.0",
    alt: "Shop owner working on a laptop in a studio full of clothes",
    photographer: "Vitaly Gariev",
    username: "silverkblack",
    photoPage: "https://unsplash.com/photos/woman-working-on-a-laptop-surrounded-by-clothes-b4BUv1nnhys",
  },
  "why-shopify-conversion-rate-low": {
    raw: "https://images.unsplash.com/photo-1549187805-6079facea88d?ixid=M3wxMTQ3NjI0fDB8MXxzZWFyY2h8Mnx8ZW1wdHklMjBzaG9wcGluZyUyMGNhcnR8ZW58MXwwfHx8MTc5NTg5NDk1NXww&ixlib=rb-4.1.0",
    alt: "Empty shopping cart left in a parking lot",
    photographer: "David Clarke",
    username: "thethinblackframe",
    photoPage: "https://unsplash.com/photos/gray-shopping-cart-wQSe8GKVKoE",
  },
  "shopify-apps-improve-conversion": {
    raw: "https://images.unsplash.com/photo-1480694313141-fce5e697ee25?ixid=M3wxMTQ3NjI0fDB8MXxzZWFyY2h8Mnx8c21hcnRwaG9uZSUyMGFwcHMlMjBob21lJTIwc2NyZWVufGVufDF8MHx8fDE3OTU4OTQ5NTV8MA&ixlib=rb-4.1.0",
    alt: "Smartphone home screen full of app icons in low light",
    photographer: "Rami Al-zayat",
    username: "rami_alzayat",
    photoPage: "https://unsplash.com/photos/silver-android-smartphone-w33-zg-dNL4",
  },
  "speed-optimization-checklist": {
    raw: "https://images.unsplash.com/photo-1501290301209-7a0323622985?ixid=M3wxMTQ3NjI0fDB8MXxzZWFyY2h8M3x8bGlnaHQlMjB0cmFpbHMlMjBsb25nJTIwZXhwb3N1cmV8ZW58MXwwfHx8MTc5NTg5NDk1NXww&ixlib=rb-4.1.0",
    alt: "Light trails from traffic on a curving highway at night",
    photographer: "Robin Pierre",
    username: "robinpierre",
    photoPage: "https://unsplash.com/photos/high-angle-photography-of-road-at-nighttime-dPgPoiUIiXk",
  },
  "cro-experiments-increase-revenue": {
    raw: "https://images.unsplash.com/photo-1720581008323-9a43cc94c913?ixid=M3wxMTQ3NjI0fDB8MXxzZWFyY2h8MXx8dHdvJTIwcGF0aHMlMjBzcGxpdCUyMHJvYWR8ZW58MXwwfHx8MTc5NTg5NDk1NXww&ixlib=rb-4.1.0",
    alt: "Aerial view of a road splitting in two through a forest",
    photographer: "Cody Moore",
    username: "cody7brandon",
    photoPage: "https://unsplash.com/photos/an-aerial-view-of-a-road-in-the-middle-of-a-forest-UY_U5tXFbFU",
  },
};

export function getCover(slug: string): CoverPhoto | undefined {
  return covers[slug];
}

/** A cropped, CDN-optimised URL for a cover at the given size (keeps the ixid parameter). */
export function coverUrl(cover: CoverPhoto, width: number, height: number, format: "auto" | "jpg" = "auto"): string {
  const fmt = format === "jpg" ? "fm=jpg" : "auto=format";
  return `${cover.raw}&w=${width}&h=${height}&fit=crop&crop=entropy&${fmt}&q=75`;
}

/** A 16:9 srcset for responsive <img> tags. */
export function coverSrcSet(cover: CoverPhoto, widths = [480, 768, 1080, 1440, 2000]): string {
  return widths.map((w) => `${coverUrl(cover, w, Math.round((w * 9) / 16))} ${w}w`).join(", ");
}

/** 1200x630 JPEG for Open Graph / Twitter previews. */
export function coverOgImage(cover: CoverPhoto): string {
  return coverUrl(cover, 1200, 630, "jpg");
}

export function photographerUrl(cover: CoverPhoto): string {
  return `https://unsplash.com/@${cover.username}?${UTM}`;
}

export const unsplashUrl = `https://unsplash.com/?${UTM}`;
