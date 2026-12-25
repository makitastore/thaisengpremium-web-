/**
 * Home page content (was Slider Revolution + Elementor on the old site).
 * Images are the originals from thaisengpremium.com/wp-content/uploads.
 */
export const heroSlides = [
  {
    eyebrow: "Menswear",
    title: "XGT Beyond Limits",
    cta: { label: "Shop now", href: "/product-category/clothing" },
    image: "/images/hero-menswear.webp",
  },
  {
    eyebrow: "Branded gear",
    title: "Innovation",
    cta: { label: "Shop now", href: "/product-category/gear" },
    image: "/images/hero-gear.webp",
  },
  {
    eyebrow: "Headwear",
    title: "XGT Beyond Limits",
    cta: { label: "Shop now", href: "/product-category/headwear" },
    image: "/images/hero-headwear.webp",
  },
];

/** Banner artwork already contains its headline text; only the link is added. */
export const banners = [
  { alt: "Find your gear: Thermal Mug, from Thaiseng Premium Goods", href: "/product/mug-cup-24pcs", image: "/images/banner-thermal-mug.webp" },
  { alt: "Find your new gear: Makita Cap, now arrival", href: "/product/cap-100pcs", image: "/images/banner-makita-cap.webp" },
  { alt: "Find your gear: XGT Polo Shirt, from Thaiseng Premium Goods", href: "/product/xgt-polo-shirt-50pcs", image: "/images/banner-xgt-polo.webp", light: true },
];

/** Slugs shown under "Best Seller of 2025". */
export const bestSellers = [
  "key-holder-type-driver-drill-300-pcs",
  "key-holder-type-grinder-300-pcs",
  "carabiner-multi-tool-24pcs",
];

export const homeTabs = ["clothing", "headwear", "gear"];
