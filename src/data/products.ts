/**
 * DEMO CATALOGUE — static data. In production replace with a database / CMS
 * (the Product type is the contract). Prices are INR, tax-inclusive.
 */
export type CategoryKey =
  | "t-shirts"
  | "shirts"
  | "hoodies"
  | "sweatshirts"
  | "jackets"
  | "trousers"
  | "accessories";

export const CATEGORIES: { key: CategoryKey; label: string; singular: string }[] = [
  { key: "t-shirts", label: "T-Shirts", singular: "T-Shirt" },
  { key: "shirts", label: "Shirts", singular: "Shirt" },
  { key: "hoodies", label: "Hoodies", singular: "Hoodie" },
  { key: "sweatshirts", label: "Sweatshirts", singular: "Sweatshirt" },
  { key: "jackets", label: "Jackets", singular: "Jacket" },
  { key: "trousers", label: "Trousers", singular: "Trousers" },
  { key: "accessories", label: "Accessories", singular: "Accessory" },
];

export const PALETTE: Record<string, string> = {
  Black: "#111111",
  Charcoal: "#2f2f2f",
  Graphite: "#555555",
  Ivory: "#f3f0e9",
  Bone: "#e6e0d1",
  Stone: "#c9c2b4",
  Ash: "#a5a29b",
  Tan: "#a8825a",
};

export type Gender = "men" | "women" | "unisex";
export type CollectionKey = "essentials" | "after-hours";

export type Product = {
  id: string;
  sku: string;
  name: string;
  category: CategoryKey;
  gender: Gender;
  collection: CollectionKey;
  price: number;
  description: string;
  details: string[];
  fabric: string;
  care: string[];
  sizes: string[];
  soldOutSizes?: string[];
  colors: string[];
  images: string[];
  stock: number;
  popularity: number;
  releasedAt: string;
  isNew: boolean;
  signature?: boolean;
  tags: string[];
};

const img = (id: number | string) => `/images/p/${id}.jpg`;
const APPAREL = ["XS", "S", "M", "L", "XL"];
const APPAREL_M = ["S", "M", "L", "XL", "XXL"];
const WAIST = ["28", "30", "32", "34", "36"];
const ONE = ["One Size"];

const COTTON_CARE = ["Machine wash cold, inside out", "Wash with similar colours", "Tumble dry low or line dry", "Warm iron on reverse"];
const WOOL_CARE = ["Dry clean only", "Steam to refresh", "Store on a wide wooden hanger", "Brush gently along the nap"];
const LEATHER_CARE = ["Wipe with a dry soft cloth", "Keep away from direct heat and moisture", "Condition twice a year", "Store in the dust bag provided"];

export const products: Product[] = [
  {
    id: "monolith-trench",
    sku: "AF-JK-001",
    name: "Monolith Trench",
    category: "jackets",
    gender: "women",
    collection: "after-hours",
    price: 42500,
    description:
      "A long, weighted trench cut from double-faced Italian wool. Dropped shoulders and a hard collar give it the quiet authority of architecture.",
    details: ["Double-faced wool, unlined", "Oversized, dropped shoulder", "Concealed horn-button placket", "Two welt pockets with flap", "Falls 118 cm from shoulder (size M)"],
    fabric: "86% virgin wool, 14% cashmere. Woven in Biella, Italy.",
    care: WOOL_CARE,
    sizes: APPAREL,
    colors: ["Charcoal", "Ash"],
    images: ["/images/signature.jpg", img(32119926), img(20837189)],
    stock: 6,
    popularity: 98,
    releasedAt: "2026-02-20",
    isNew: true,
    signature: true,
    tags: ["trench", "coat", "overcoat", "wool", "outerwear"],
  },
  {
    id: "after-hours-bomber",
    sku: "AF-JK-002",
    name: "After Hours Bomber",
    category: "jackets",
    gender: "men",
    collection: "after-hours",
    price: 18900,
    description:
      "A matte technical bomber with a boxy, cropped shape and a whisper-soft hand. Built for late evenings and concrete rooftops.",
    details: ["Water-repellent technical twill", "Boxy fit, rib-knit trims", "Hidden zip pockets", "Satin-lined interior", "Tonal matte hardware"],
    fabric: "Shell: 100% recycled nylon. Lining: 100% cupro.",
    care: ["Spot clean or dry clean", "Do not tumble dry", "Cool iron on reverse, no steam"],
    sizes: APPAREL_M,
    colors: ["Black", "Graphite"],
    images: ["/images/afterhours.jpg", img(10077947), img(18919292)],
    stock: 14,
    popularity: 91,
    releasedAt: "2026-02-02",
    isNew: true,
    tags: ["bomber", "jacket", "outerwear", "night"],
  },
  {
    id: "void-leather-jacket",
    sku: "AF-JK-003",
    name: "Void Leather Jacket",
    category: "jackets",
    gender: "men",
    collection: "after-hours",
    price: 36000,
    description:
      "Vegetable-tanned lambskin cut to a clean, collarless silhouette. It softens, darkens and becomes yours.",
    details: ["Vegetable-tanned lambskin", "Collarless, straight hem", "Flush zip closure", "Single-piece back panel", "Silk-blend lining"],
    fabric: "100% lambskin leather, tanned in Kanpur, India. Lining: 70% silk, 30% cotton.",
    care: LEATHER_CARE,
    sizes: ["S", "M", "L", "XL"],
    soldOutSizes: ["S"],
    colors: ["Black"],
    images: [img(36611867), img(18541463)],
    stock: 3,
    popularity: 84,
    releasedAt: "2025-11-12",
    isNew: false,
    tags: ["leather", "jacket", "outerwear"],
  },
  {
    id: "core-heavyweight-tee",
    sku: "AF-TS-004",
    name: "Core Heavyweight Tee",
    category: "t-shirts",
    gender: "men",
    collection: "essentials",
    price: 3200,
    description: "300 GSM combed cotton with a structured drop and a clean, ribbed collar. The foundation of every look.",
    details: ["300 GSM combed cotton jersey", "Boxy, slightly cropped", "Double-needle hems", "Garment dyed and enzyme washed"],
    fabric: "100% long-staple Indian cotton.",
    care: COTTON_CARE,
    sizes: APPAREL_M,
    colors: ["Ivory", "Black", "Stone"],
    images: [img(36700228), img(36700232)],
    stock: 40,
    popularity: 95,
    releasedAt: "2026-01-18",
    isNew: true,
    tags: ["tee", "tshirt", "t-shirt", "cotton", "basic"],
  },
  {
    id: "boxy-everyday-tee",
    sku: "AF-TS-005",
    name: "Everyday Boxy Tee",
    category: "t-shirts",
    gender: "women",
    collection: "essentials",
    price: 2900,
    description: "A relaxed, cropped tee in fluid supima cotton. Cut wide through the shoulder for an easy, architectural line.",
    details: ["220 GSM supima jersey", "Relaxed cropped fit", "Narrow rib neckline", "Tonal back neck label"],
    fabric: "100% supima cotton.",
    care: COTTON_CARE,
    sizes: APPAREL,
    colors: ["Ivory", "Black"],
    images: [img(7665788), img(7326620)],
    stock: 32,
    popularity: 80,
    releasedAt: "2025-12-04",
    isNew: false,
    tags: ["tee", "tshirt", "t-shirt", "cotton", "basic"],
  },
  {
    id: "essentials-tee-trio",
    sku: "AF-TS-006",
    name: "Essentials Tee Trio",
    category: "t-shirts",
    gender: "unisex",
    collection: "essentials",
    price: 8200,
    description: "Three core tees — ivory, stone and black — folded together. A wardrobe reset in a single order.",
    details: ["Set of three 240 GSM tees", "Regular unisex fit", "Packed in a reusable cotton sleeve"],
    fabric: "100% organic cotton.",
    care: COTTON_CARE,
    sizes: APPAREL_M,
    colors: ["Ivory", "Stone", "Black"],
    images: ["/images/essentials.jpg", img(36700228)],
    stock: 18,
    popularity: 72,
    releasedAt: "2025-10-01",
    isNew: false,
    tags: ["set", "pack", "tee", "tshirt", "basics"],
  },
  {
    id: "linen-camp-shirt",
    sku: "AF-SH-007",
    name: "Linen Camp Shirt",
    category: "shirts",
    gender: "men",
    collection: "essentials",
    price: 6400,
    description: "Washed Belgian linen with an open camp collar and a relaxed, airy drape. Built for warm evenings.",
    details: ["Washed linen", "Camp collar, shell buttons", "Straight hem with side vents", "Chest patch pocket"],
    fabric: "100% European flax linen.",
    care: ["Machine wash cold, gentle", "Line dry in shade", "Iron damp for a crisp finish"],
    sizes: APPAREL_M,
    colors: ["Ivory", "Stone", "Black"],
    images: [img(5156491), img(5191435), img(18031039)],
    stock: 22,
    popularity: 77,
    releasedAt: "2026-01-30",
    isNew: true,
    tags: ["shirt", "linen", "summer"],
  },
  {
    id: "pleat-poplin-shirt",
    sku: "AF-SH-008",
    name: "Pleat Poplin Shirt",
    category: "shirts",
    gender: "women",
    collection: "essentials",
    price: 7200,
    description: "Crisp cotton poplin with a deep back pleat and an elongated cuff. Oversized, precise, endlessly wearable.",
    details: ["Cotton poplin", "Oversized fit", "Extended cuffs", "Concealed button placket"],
    fabric: "100% Egyptian cotton poplin.",
    care: COTTON_CARE,
    sizes: APPAREL,
    colors: ["Ivory", "Black"],
    images: [img(18532851), img(8946961)],
    stock: 16,
    popularity: 74,
    releasedAt: "2025-12-20",
    isNew: false,
    tags: ["shirt", "poplin", "oversized"],
  },
  {
    id: "ash-hoodie",
    sku: "AF-HD-009",
    name: "Ash Hoodie",
    category: "hoodies",
    gender: "men",
    collection: "after-hours",
    price: 8900,
    description: "A 480 GSM loopback hoodie with a double-layer hood that holds its shape. Heavy, calm and deliberate.",
    details: ["480 GSM brushed loopback fleece", "Double-layer structured hood", "Kangaroo pocket", "Ribbed cuffs and hem"],
    fabric: "100% organic cotton.",
    care: COTTON_CARE,
    sizes: APPAREL_M,
    colors: ["Black", "Charcoal", "Stone"],
    images: [img(14241847), img(19731501), img(16754028)],
    stock: 26,
    popularity: 99,
    releasedAt: "2026-02-10",
    isNew: true,
    tags: ["hoodie", "hooded", "fleece", "sweat"],
  },
  {
    id: "cocoon-hoodie",
    sku: "AF-HD-010",
    name: "Cocoon Hoodie",
    category: "hoodies",
    gender: "women",
    collection: "essentials",
    price: 9400,
    description: "An enveloping, oversized hoodie with a sculpted hood and dropped sleeves, in soft brushed cotton.",
    details: ["420 GSM brushed fleece", "Oversized cocoon shape", "Dropped shoulder seam", "Tonal drawcord"],
    fabric: "92% organic cotton, 8% recycled polyester.",
    care: COTTON_CARE,
    sizes: APPAREL,
    colors: ["Stone", "Ivory"],
    images: [img(7479818), img(7479813), img(16982868)],
    stock: 19,
    popularity: 88,
    releasedAt: "2026-01-08",
    isNew: true,
    tags: ["hoodie", "hooded", "oversized", "fleece"],
  },
  {
    id: "fleece-crew",
    sku: "AF-SW-011",
    name: "Fleece Crew",
    category: "sweatshirts",
    gender: "men",
    collection: "essentials",
    price: 7800,
    description: "A weighty crewneck with a clean, flat-seamed finish and a pre-washed hand. Minimal, with a little attitude.",
    details: ["420 GSM loopback fleece", "Flat-lock seams", "Relaxed fit", "Embroidered monogram at hem"],
    fabric: "100% organic cotton.",
    care: COTTON_CARE,
    sizes: APPAREL_M,
    colors: ["Charcoal", "Black"],
    images: [img(20596921), img(14447677)],
    stock: 21,
    popularity: 69,
    releasedAt: "2025-11-25",
    isNew: false,
    tags: ["sweatshirt", "crew", "crewneck", "fleece", "sweat"],
  },
  {
    id: "boxy-crew-sweatshirt",
    sku: "AF-SW-012",
    name: "Boxy Crew Sweatshirt",
    category: "sweatshirts",
    gender: "women",
    collection: "essentials",
    price: 7400,
    description: "A boxy, cropped crew in brushed cotton terry, finished with a wide rib and a soft, matte surface.",
    details: ["380 GSM cotton terry", "Cropped boxy fit", "Wide ribbed hem", "Pre-washed for softness"],
    fabric: "100% organic cotton terry.",
    care: COTTON_CARE,
    sizes: APPAREL,
    colors: ["Stone", "Ash"],
    images: [img(16982863), img(16982942)],
    stock: 0,
    popularity: 83,
    releasedAt: "2025-12-12",
    isNew: false,
    tags: ["sweatshirt", "crew", "crewneck", "sweat"],
  },
  {
    id: "wide-wool-trouser",
    sku: "AF-TR-013",
    name: "Wide Wool Trouser",
    category: "trousers",
    gender: "women",
    collection: "essentials",
    price: 11800,
    description: "High-waisted, wide-leg trousers in fluid wool crepe with a single front pleat and a long, clean line.",
    details: ["Wool crepe, half-lined", "High rise, wide leg", "Single forward pleat", "Side-adjuster waistband"],
    fabric: "96% wool, 4% elastane.",
    care: WOOL_CARE,
    sizes: APPAREL,
    colors: ["Stone", "Black"],
    images: [img(31400265), img(12156297), img(30887099)],
    stock: 12,
    popularity: 86,
    releasedAt: "2026-02-14",
    isNew: true,
    tags: ["trouser", "trousers", "pants", "wide leg", "wool"],
  },
  {
    id: "utility-cargo",
    sku: "AF-TR-014",
    name: "Utility Cargo",
    category: "trousers",
    gender: "men",
    collection: "after-hours",
    price: 9600,
    description: "A relaxed cargo with articulated knees and concealed pockets, cut in a dense cotton-nylon twill.",
    details: ["Cotton-nylon twill", "Relaxed, tapered leg", "Articulated knees", "Six concealed pockets", "Adjustable ankle toggles"],
    fabric: "70% cotton, 30% recycled nylon.",
    care: ["Machine wash cold", "Hang dry", "Do not bleach"],
    sizes: WAIST,
    colors: ["Black", "Charcoal"],
    images: [img(10077946), img(19259008)],
    stock: 17,
    popularity: 78,
    releasedAt: "2026-01-22",
    isNew: true,
    tags: ["cargo", "trouser", "trousers", "pants", "utility"],
  },
  {
    id: "sculpt-tote",
    sku: "AF-AC-015",
    name: "Sculpt Tote",
    category: "accessories",
    gender: "unisex",
    collection: "after-hours",
    price: 14500,
    description: "A structured tote in full-grain leather, formed around a single fold. Spacious, silent, unmistakable.",
    details: ["Full-grain calf leather", "Unlined suede interior", "Magnetic inner closure", "Fits a 14\" laptop"],
    fabric: "100% full-grain calf leather.",
    care: LEATHER_CARE,
    sizes: ONE,
    colors: ["Black", "Tan"],
    images: [img(8502484), img(15059374)],
    stock: 9,
    popularity: 90,
    releasedAt: "2026-02-05",
    isNew: true,
    signature: true,
    tags: ["bag", "tote", "leather", "accessory"],
  },
  {
    id: "mono-pouch",
    sku: "AF-AC-016",
    name: "Mono Pouch",
    category: "accessories",
    gender: "unisex",
    collection: "essentials",
    price: 5800,
    description: "A compact leather pouch with a double-pocket front and a hand-stitched edge. Carries what matters.",
    details: ["Soft nappa leather", "Two front pockets", "Hand-stitched edge", "Wrist strap"],
    fabric: "100% nappa leather.",
    care: LEATHER_CARE,
    sizes: ONE,
    colors: ["Tan", "Ivory"],
    images: [img(28028348), img(9595071)],
    stock: 24,
    popularity: 66,
    releasedAt: "2025-10-18",
    isNew: false,
    tags: ["pouch", "clutch", "bag", "leather", "accessory"],
  },
];

export const COLLECTIONS: { key: CollectionKey; name: string; tagline: string; image: string; blurb: string }[] = [
  {
    key: "essentials",
    name: "The Essentials",
    tagline: "Quiet foundations.",
    image: "/images/essentials.jpg",
    blurb: "Heavyweight cottons, washed linens and clean wool in a stone-and-ivory palette. The pieces you reach for every day.",
  },
  {
    key: "after-hours",
    name: "After Hours",
    tagline: "Built for the dark.",
    image: "/images/afterhours.jpg",
    blurb: "Technical shells, leather and utility cuts in black and graphite. Designed to hold their shape from dusk until dawn.",
  },
];

export const getProduct = (id: string) => products.find((p) => p.id === id);
export const categoryLabel = (key: CategoryKey) => CATEGORIES.find((c) => c.key === key)?.label ?? key;
export const getRelated = (p: Product, n = 4) => {
  const same = products.filter((x) => x.id !== p.id && x.category === p.category);
  const rest = products.filter((x) => x.id !== p.id && x.category !== p.category && x.collection === p.collection);
  return [...same, ...rest, ...products.filter((x) => x.id !== p.id)].filter((v, i, a) => a.indexOf(v) === i).slice(0, n);
};
export const newArrivals = () => [...products].sort((a, b) => b.releasedAt.localeCompare(a.releasedAt)).filter((p) => p.isNew);
export const ALL_SIZES = ["XS", "S", "M", "L", "XL", "XXL", "28", "30", "32", "34", "36", "One Size"];

const norm = (s: string) => s.toLowerCase().replace(/[^a-z0-9 ]/g, " ");
const stem = (w: string) => (w.length > 3 && w.endsWith("s") ? w.slice(0, -1) : w);

export function searchProducts(query: string, list: Product[] = products): Product[] {
  const tokens = norm(query).split(/\s+/).filter(Boolean).map(stem);
  if (!tokens.length) return list;
  return list.filter((p) => {
    const hay = norm(
      [p.name, categoryLabel(p.category), p.gender, p.collection.replace("-", " "), p.colors.join(" "), p.tags.join(" "), p.sku].join(" "),
    )
      .split(/\s+/)
      .map(stem)
      .join(" ");
    return tokens.every((t) => hay.includes(t));
  });
}
