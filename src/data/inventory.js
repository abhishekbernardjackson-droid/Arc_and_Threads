// ============================================================================
// ARCH & THREAD — INVENTORY & EDITORIAL DATA
// ============================================================================
// PLUG IN REAL INVENTORY DATA HERE:
// 1. Replace `PRODUCTS` below with an API fetch (e.g. Shopify Storefront API,
//    Supabase, or a JSON/CSV endpoint generated from `products.csv`).
// 2. Each product supports:
//    - id, product_name, category, discounted_price, original_price, discount_percent
//    - image_url (primary), gallery (array of image URLs)
//    - sizes (array), stock (integer: 0 = "Sold out", 1..3 = "Only a few left")
//    - description (short editorial copy)
// ============================================================================

export const BRAND = {
  name: "ARCH & THREAD",
  tagline: "COUTURE / STYLE / STORIES",
  logo: "https://res.cloudinary.com/gg4v5ywy/image/upload/f_auto,q_auto:good,w_800,c_limit/Brand/arch_and_thread_logo.png",
};

export const HERO_VIDEOS = [
  {
    id: "HERO-001",
    section: "hero",
    category: "Sweatshirt",
    video_url:
      "https://res.cloudinary.com/gg4v5ywy/video/upload/f_auto,q_auto:good,w_1280,c_limit/Sweatshirts/4c17dfcca8776063b21372af37ae4c80_720w_f092b673_1080p.mp4",
  },
  {
    id: "HERO-002",
    section: "hero",
    category: "Sweatshirt",
    video_url:
      "https://res.cloudinary.com/gg4v5ywy/video/upload/f_auto,q_auto:good,w_1280,c_limit/Sweatshirts/model_wearing_sweatshirt_in_video_1095a5f5_1080p.mp4",
  },
];

export const PRODUCTS = [
  {
    id: "PROD-004",
    product_name: "Beige Sweatshirt",
    category: "Sweatshirt",
    discounted_price: 1499,
    original_price: 2199,
    discount_percent: "32%",
    image_url: "https://res.cloudinary.com/gg4v5ywy/image/upload/f_auto,q_auto:good,w_1200,c_limit/Sweatshirts/biege_sweathsirt.png",
    gallery: [
      "https://res.cloudinary.com/gg4v5ywy/image/upload/f_auto,q_auto:good,w_1200,c_limit/Sweatshirts/biege_sweathsirt.png",
      "https://res.cloudinary.com/gg4v5ywy/image/upload/f_auto,q_auto:good,w_1200,c_limit/Sweatshirts/black_sweathsirt.png",
    ],
    sizes: ["S", "M", "L", "XL"],
    stock: 11,
    tagline: "Wrap yourself in effortless warmth.",
    description:
      "Crafted from ultra-dense 520 GSM heavy-gauge cotton in timeless warm beige, this sweatshirt is built to hold its structured, relaxed silhouette season after season. Inside, it’s lined with an impossibly soft brushed fleece that feels calm, gentle, and comforting against your skin from the very first wear.",
    highlights: [
      {
        label: "Zero-Lint Guarantee",
        text: "Tightly knit premium fibers resist pilling and shedding, keeping it looking fresh wash after wash.",
      },
      {
        label: "Cloud-Soft Interior",
        text: "100% plush inside for all-day warmth without the bulk.",
      },
      {
        label: "Elevated Craftsmanship",
        text: "Ribbed cuffs, reinforced seams, and a heavy drape that feels unmistakably high-end.",
      },
    ],
  },
  {
    id: "PROD-005",
    product_name: "Black Sweatshirt",
    category: "Sweatshirt",
    discounted_price: 1499,
    original_price: 2199,
    discount_percent: "32%",
    image_url: "https://res.cloudinary.com/gg4v5ywy/image/upload/f_auto,q_auto:good,w_1200,c_limit/Sweatshirts/black_sweathsirt.png",
    gallery: [
      "https://res.cloudinary.com/gg4v5ywy/image/upload/f_auto,q_auto:good,w_1200,c_limit/Sweatshirts/black_sweathsirt.png",
      "https://res.cloudinary.com/gg4v5ywy/image/upload/f_auto,q_auto:good,w_1200,c_limit/Sweatshirts/burgundy_sweathsirt.png",
    ],
    sizes: ["S", "M", "L", "XL"],
    stock: 3, // Triggers "Only a few left"
    tagline: "Wrap yourself in effortless warmth.",
    description:
      "Crafted from ultra-dense 520 GSM heavy-gauge cotton in deep, rich black, this sweatshirt is built to hold its structured, relaxed silhouette season after season. Inside, it’s lined with an impossibly soft brushed fleece that feels calm, gentle, and comforting against your skin from the very first wear.",
    highlights: [
      {
        label: "Zero-Lint Guarantee",
        text: "Tightly knit premium fibers resist pilling and shedding, keeping it looking fresh wash after wash.",
      },
      {
        label: "Cloud-Soft Interior",
        text: "100% plush inside for all-day warmth without the bulk.",
      },
      {
        label: "Elevated Craftsmanship",
        text: "Ribbed cuffs, reinforced seams, and a heavy drape that feels unmistakably high-end.",
      },
    ],
  },
  {
    id: "PROD-006",
    product_name: "Burgundy Sweatshirt",
    category: "Sweatshirt",
    discounted_price: 1499,
    original_price: 2199,
    discount_percent: "32%",
    image_url: "https://res.cloudinary.com/gg4v5ywy/image/upload/f_auto,q_auto:good,w_1200,c_limit/Sweatshirts/burgundy_sweathsirt.png",
    gallery: [
      "https://res.cloudinary.com/gg4v5ywy/image/upload/f_auto,q_auto:good,w_1200,c_limit/Sweatshirts/burgundy_sweathsirt.png",
      "https://res.cloudinary.com/gg4v5ywy/image/upload/f_auto,q_auto:good,w_1200,c_limit/Sweatshirts/purple_sweatshirt.png",
    ],
    sizes: ["S", "M", "L", "XL"],
    stock: 5,
    tagline: "Wrap yourself in effortless warmth.",
    description:
      "Crafted from ultra-dense 520 GSM heavy-gauge cotton in rich burgundy, this sweatshirt is built to hold its structured, relaxed silhouette season after season. Inside, it’s lined with an impossibly soft brushed fleece that feels calm, gentle, and comforting against your skin from the very first wear.",
    highlights: [
      {
        label: "Zero-Lint Guarantee",
        text: "Tightly knit premium fibers resist pilling and shedding, keeping it looking fresh wash after wash.",
      },
      {
        label: "Cloud-Soft Interior",
        text: "100% plush inside for all-day warmth without the bulk.",
      },
      {
        label: "Elevated Craftsmanship",
        text: "Ribbed cuffs, reinforced seams, and a heavy drape that feels unmistakably high-end.",
      },
    ],
  },
  {
    id: "PROD-007",
    product_name: "Purple Sweatshirt",
    category: "Sweatshirt",
    discounted_price: 1499,
    original_price: 2199,
    discount_percent: "32%",
    image_url: "https://res.cloudinary.com/gg4v5ywy/image/upload/f_auto,q_auto:good,w_1200,c_limit/Sweatshirts/purple_sweatshirt.png",
    gallery: [
      "https://res.cloudinary.com/gg4v5ywy/image/upload/f_auto,q_auto:good,w_1200,c_limit/Sweatshirts/purple_sweatshirt.png",
      "https://res.cloudinary.com/gg4v5ywy/image/upload/f_auto,q_auto:good,w_1200,c_limit/Sweatshirts/biege_sweathsirt.png",
    ],
    sizes: ["S", "M", "L", "XL"],
    stock: 0, // Triggers "Sold out"
    tagline: "Wrap yourself in effortless warmth.",
    description:
      "Crafted from ultra-dense 520 GSM heavy-gauge cotton in deep archive purple, this sweatshirt is built to hold its structured, relaxed silhouette season after season. Inside, it’s lined with an impossibly soft brushed fleece that feels calm, gentle, and comforting against your skin from the very first wear.",
    highlights: [
      {
        label: "Zero-Lint Guarantee",
        text: "Tightly knit premium fibers resist pilling and shedding, keeping it looking fresh wash after wash.",
      },
      {
        label: "Cloud-Soft Interior",
        text: "100% plush inside for all-day warmth without the bulk.",
      },
      {
        label: "Elevated Craftsmanship",
        text: "Ribbed cuffs, reinforced seams, and a heavy drape that feels unmistakably high-end.",
      },
    ],
  },
];

// Upcoming Shoes & Watch catalog definitions preserved without media (shown as Coming Soon)
export const UPCOMING_PRODUCTS = [
  {
    id: "PROD-001",
    product_name: "Beige Sports",
    category: "Shoes",
    discounted_price: 2999,
    original_price: 5999,
    discount_percent: "50%",
    image_url: "",
    gallery: [],
    sizes: ["UK 7", "UK 8", "UK 9", "UK 10"],
    stock: 0,
    comingSoon: true,
    tagline: "Built to go the distance. Designed to feel like nothing.",
    description:
      "Step into effortless support in warm neutral beige that lasts from your first morning errand to late-night plans. Engineered with ultra-responsive cushioning, the Beige Sports silhouette absorbs impact with every stride—giving you a true walk-on-clouds sensation without sacrificing stability.",
    highlights: [
      {
        label: "All-Day Wearability",
        text: "Lightweight, breathable construction keeps your feet cool and fatigue-free for hours.",
      },
      {
        label: "Built to Last",
        text: "Reinforced stitching and a high-traction, wear-resistant outsole handle daily concrete, commutes, and long walks with ease.",
      },
      {
        label: "Versatile Everyday Style",
        text: "Clean beige lines that transition seamlessly from casual outings to active days.",
      },
    ],
  },
  {
    id: "PROD-002",
    product_name: "Court Air",
    category: "Shoes",
    discounted_price: 2999,
    original_price: 5999,
    discount_percent: "50%",
    image_url: "",
    gallery: [],
    sizes: ["UK 7", "UK 8", "UK 9", "UK 10"],
    stock: 0,
    comingSoon: true,
    tagline: "Built to go the distance. Designed to feel like nothing.",
    description:
      "Step into effortless court-inspired support that lasts from your first morning errand to late-night plans. Engineered with ultra-responsive air cushioning, Court Air absorbs impact with every stride—giving you a true walk-on-clouds sensation without sacrificing stability.",
    highlights: [
      {
        label: "All-Day Wearability",
        text: "Lightweight, breathable construction keeps your feet cool and fatigue-free for hours.",
      },
      {
        label: "Built to Last",
        text: "Reinforced stitching and a high-traction, wear-resistant outsole handle daily concrete, commutes, and long walks with ease.",
      },
      {
        label: "Versatile Everyday Style",
        text: "Clean court lines that transition seamlessly from casual outings to active days.",
      },
    ],
  },
  {
    id: "PROD-003",
    product_name: "Court Low",
    category: "Shoes",
    discounted_price: 2999,
    original_price: 5999,
    discount_percent: "50%",
    image_url: "",
    gallery: [],
    sizes: ["UK 7", "UK 8", "UK 9", "UK 10"],
    stock: 0,
    comingSoon: true,
    tagline: "Built to go the distance. Designed to feel like nothing.",
    description:
      "Step into effortless low-profile support that lasts from your first morning errand to late-night plans. Engineered with ultra-responsive cushioning, Court Low absorbs impact with every stride—giving you a true walk-on-clouds sensation without sacrificing stability.",
    highlights: [
      {
        label: "All-Day Wearability",
        text: "Lightweight, breathable construction keeps your feet cool and fatigue-free for hours.",
      },
      {
        label: "Built to Last",
        text: "Reinforced stitching and a high-traction, wear-resistant outsole handle daily concrete, commutes, and long walks with ease.",
      },
      {
        label: "Versatile Everyday Style",
        text: "Clean low-top lines that transition seamlessly from casual outings to active days.",
      },
    ],
  },
  {
    id: "PROD-008",
    product_name: "Classic 1",
    category: "Watch",
    discounted_price: 3999,
    original_price: 7999,
    discount_percent: "50%",
    image_url: "",
    gallery: [],
    sizes: ["38mm", "40mm"],
    stock: 0,
    comingSoon: true,
    tagline: "Pure luxury, the retro way.",
    description:
      "A timeless statement piece for the modern wrist. Combining vintage-inspired proportions with unmistakable precision, Classic 1 brings retro stainless steel horology into your everyday rotation.",
    highlights: [
      {
        label: "100% Stainless Steel",
        text: "Solid, corrosion-resistant construction with a refined finish that ages gracefully.",
      },
      {
        label: "Classic Analog Dial",
        text: "Crisp, minimalist indices beneath a clear lens for effortless readability and understated sophistication.",
      },
      {
        label: "Timeless Appeal",
        text: "Dress it up for formal evenings or pair it with a casual tee—its retro silhouette elevates every look.",
      },
    ],
  },
  {
    id: "PROD-009",
    product_name: "Phantom 1",
    category: "Watch",
    discounted_price: 3999,
    original_price: 7999,
    discount_percent: "50%",
    image_url: "",
    gallery: [],
    sizes: ["40mm", "42mm"],
    stock: 0,
    comingSoon: true,
    tagline: "Pure luxury, the retro way.",
    description:
      "A bold, timeless statement piece for the modern wrist. Combining vintage-inspired proportions with stealth precision, Phantom 1 brings classic stainless steel horology into your everyday rotation.",
    highlights: [
      {
        label: "100% Stainless Steel",
        text: "Solid, corrosion-resistant construction with a refined finish that ages gracefully.",
      },
      {
        label: "Classic Analog Dial",
        text: "Crisp, minimalist indices beneath a clear lens for effortless readability and understated sophistication.",
      },
      {
        label: "Timeless Appeal",
        text: "Dress it up for formal evenings or pair it with a casual tee—its retro silhouette elevates every look.",
      },
    ],
  },
  {
    id: "PROD-010",
    product_name: "Phantom 2",
    category: "Watch",
    discounted_price: 3999,
    original_price: 7999,
    discount_percent: "50%",
    image_url: "",
    gallery: [],
    sizes: ["40mm", "42mm"],
    stock: 0,
    comingSoon: true,
    tagline: "Pure luxury, the retro way.",
    description:
      "A refined second-edition statement piece for the modern wrist. Combining vintage-inspired proportions with unmistakable precision, Phantom 2 brings classic stainless steel horology into your everyday rotation.",
    highlights: [
      {
        label: "100% Stainless Steel",
        text: "Solid, corrosion-resistant construction with a refined finish that ages gracefully.",
      },
      {
        label: "Classic Analog Dial",
        text: "Crisp, minimalist indices beneath a clear lens for effortless readability and understated sophistication.",
      },
      {
        label: "Timeless Appeal",
        text: "Dress it up for formal evenings or pair it with a casual tee—its retro silhouette elevates every look.",
      },
    ],
  },
];

export const COMING_SOON_CATEGORIES = ["Shoes", "Watch", "Watches"];

export const CATEGORIES = ["All", "Shoes", "Sweatshirt", "Watch"];

export const CRAFT_STEPS = [
  {
    step: "01",
    title: "Sketch",
    subtitle: "Architectural Proportion",
    copy: "Every silhouette begins as a single continuous line on heavy cotton vellum—balancing negative space, posture, and quiet restraint.",
    image: "https://res.cloudinary.com/gg4v5ywy/image/upload/f_auto,q_auto:good,w_1200,c_limit/Sweatshirts/black_sweathsirt.png",
  },
  {
    step: "02",
    title: "Cut",
    subtitle: "Precision Patterning",
    copy: "480gsm French terry, full-grain hides, and brushed steel components are hand-marked and cut to millimeter tolerances.",
    image: "https://res.cloudinary.com/gg4v5ywy/image/upload/f_auto,q_auto:good,w_1200,c_limit/Sweatshirts/biege_sweathsirt.png",
  },
  {
    step: "03",
    title: "Stitch",
    subtitle: "The Thread Motif",
    copy: "High-tensile waxed thread binds each panel with reinforced lockstitching—built to soften with age without losing structure.",
    image: "https://res.cloudinary.com/gg4v5ywy/image/upload/f_auto,q_auto:good,w_1200,c_limit/Sweatshirts/burgundy_sweathsirt.png",
  },
  {
    step: "04",
    title: "Finish",
    subtitle: "Numbered & Inspected",
    copy: "Each garment, pair, and timepiece undergoes a 14-point atelier inspection before receiving its champagne-gold seal.",
    image: "https://res.cloudinary.com/gg4v5ywy/image/upload/f_auto,q_auto:good,w_1200,c_limit/Sweatshirts/purple_sweatshirt.png",
  },
];

export const JOURNAL_ARTICLES = [
  {
    id: "JRN-01",
    category: "Atelier Notes",
    date: "December 2026",
    title: "The Geometry of Quiet Luxury",
    excerpt:
      "Why we stripped away loud branding in favor of proportion, weight, and a single gold thread.",
    readTime: "4 min read",
    image: "https://res.cloudinary.com/gg4v5ywy/image/upload/f_auto,q_auto:good,w_1200,c_limit/Sweatshirts/black_sweathsirt.png",
    body: [
      "True luxury rarely announces itself across a room. At Arch & Thread, our design language begins with subtraction—removing extraneous hardware until only silhouette and material honesty remain.",
      "Our heavyweight 480gsm French terry is milled to hold an architectural drape, while our footwear lasts are sculpted to mirror natural movement without visual bulk.",
    ],
  },
  {
    id: "JRN-02",
    category: "Horology",
    date: "November 2026",
    title: "Inside the Phantom Chronograph",
    excerpt:
      "Pairing matte PVD steel with warm champagne baton indices for day-to-evening versatility.",
    readTime: "5 min read",
    image: "https://res.cloudinary.com/gg4v5ywy/image/upload/f_auto,q_auto:good,w_1200,c_limit/Sweatshirts/burgundy_sweathsirt.png",
    body: [
      "When designing the Phantom series, we wanted a timepiece that felt equally composed beneath a tailored cuff or a relaxed crewneck.",
      "By brushing the indices in antique gold against a deep obsidian dial, light catches the face only when you turn your wrist.",
    ],
  },
  {
    id: "JRN-03",
    category: "Craftsmanship",
    date: "October 2026",
    title: "From Vellum to Vulcanized Rubber",
    excerpt:
      "A look inside our footwear workshop where suede, calfskin, and natural rubber meet.",
    readTime: "3 min read",
    image: "https://res.cloudinary.com/gg4v5ywy/image/upload/f_auto,q_auto:good,w_1200,c_limit/Sweatshirts/biege_sweathsirt.png",
    body: [
      "A sneaker should age like a leather dress shoe. We select unlined suede and full-grain calfskin that mold to the wearer over dozens of wears.",
      "Every pair is finished with tonal waxed cotton laces and a subtle heel stitch echoing our atelier needle.",
    ],
  },
];

export const STORES = [
  {
    city: "New Delhi",
    name: "Flagship Atelier — Mehrauli",
    address: "14 Ambawatta One, Mehrauli, New Delhi 110030",
    hours: "Tue – Sun · 11:00 AM – 8:00 PM",
    phone: "+91 11 4100 8820",
  },
  {
    city: "Mumbai",
    name: "Kala Ghoda Salon",
    address: "28 Rope Walk Lane, Fort, Mumbai 400001",
    hours: "Mon – Sun · 11:30 AM – 8:30 PM",
    phone: "+91 22 4902 3310",
  },
  {
    city: "Bengaluru",
    name: "Lavelle Road Studio",
    address: "9 Lavelle Road, Shanthala Nagar, Bengaluru 560001",
    hours: "Tue – Sun · 11:00 AM – 8:00 PM",
    phone: "+91 80 4122 7740",
  },
];
