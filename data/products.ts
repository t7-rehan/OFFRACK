export type ProductGender = "women" | "men" | "unisex";
export type ProductCategory = "clothing" | "accessories";

export type ProductColour = { name: string; hex: string };
export type SizeOption = { size: string; inStock: boolean };
export type ProductVariant = {
  colour: ProductColour;
  images: string[];
  sizes: SizeOption[];
};

export type Product = {
  id: string;
  slug: string;
  name: string;
  description: string;
  priceINR: number;
  salePriceINR?: number;
  gender: ProductGender;
  category: ProductCategory;
  subcategory: string;
  tags: string[];
  /** ISO date. */
  createdAt: string;
  isNew?: boolean;
  materials: string;
  care: string;
  variants: ProductVariant[];
  popularity?: number;
};

/* ------------------------------------------------------------------ */
/* Seed helpers (data-file only)                                       */
/* ------------------------------------------------------------------ */

const apparel = ["XS", "S", "M", "L", "XL"];
const waist = ["28", "30", "32", "34"];
const shoes = ["6", "7", "8", "9", "10", "11"];
const one = ["One size"];
const beltSizes = ["S", "M", "L"];
const hatSizes = ["S/M", "L/XL"];

const c = {
  charcoal: { name: "Charcoal", hex: "#3a3a3c" },
  black: { name: "Black", hex: "#171717" },
  cobalt: { name: "Cobalt", hex: "#4857F5" },
  butter: { name: "Butter", hex: "#F4E64D" },
  white: { name: "White", hex: "#F7F6F2" },
  cream: { name: "Cream", hex: "#EFE8D8" },
  tomato: { name: "Tomato", hex: "#FF684F" },
  olive: { name: "Olive", hex: "#6b6a43" },
  grey: { name: "Grey", hex: "#9a9a9a" },
  heather: { name: "Heather grey", hex: "#b9b8b4" },
  silver: { name: "Silver", hex: "#c9c9cc" },
  gold: { name: "Gold", hex: "#c9a24b" },
  lilac: { name: "Lilac", hex: "#C8B8F5" },
  indigo: { name: "Indigo", hex: "#2d3a6e" },
  navy: { name: "Navy", hex: "#1f2a4d" },
  stone: { name: "Stone", hex: "#cfc6b4" },
  brown: { name: "Brown", hex: "#6b4a2f" },
  oxblood: { name: "Oxblood", hex: "#4a2323" },
  washed: { name: "Washed blue", hex: "#6f8bb5" },
} satisfies Record<string, ProductColour>;

const care = {
  knit: "Hand wash cold or dry clean. Dry flat in shade. Do not tumble dry.",
  cotton: "Machine wash cold with like colours. Tumble dry low. Warm iron if needed.",
  wool: "Dry clean only. Steam to refresh. Store on a wide hanger.",
  denim: "Machine wash cold inside out. Hang to dry. Wash sparingly.",
  nylon: "Wipe clean or machine wash cold on a gentle cycle. Do not iron.",
  leather: "Wipe with a dry cloth. Keep away from water and direct heat.",
  metal: "Wipe with a soft dry cloth. Store apart from other pieces.",
  shoes: "Brush off dirt, spot clean with a damp cloth. Air dry away from heat.",
  generic: "Follow the care label sewn into the garment.",
};

type Seed = {
  id: string;
  slug?: string;
  name: string;
  gender: ProductGender;
  category?: ProductCategory;
  sub: string;
  price: number;
  sale?: number;
  desc: string;
  tags: string[];
  created: string;
  isNew?: boolean;
  pop: number;
  mat: string;
  care: string;
  colours: ProductColour[];
  images: string[];
  sizes: string[];
  /** Sizes that are out of stock (applied to every colour). */
  out?: string[];
  soldOut?: boolean;
};

function make(seed: Seed): Product {
  return {
    id: seed.id,
    slug: seed.slug ?? seed.id,
    name: seed.name,
    description: seed.desc,
    priceINR: seed.price,
    salePriceINR: seed.sale,
    gender: seed.gender,
    category: seed.category ?? "clothing",
    subcategory: seed.sub,
    tags: seed.tags,
    createdAt: seed.created,
    isNew: seed.isNew,
    materials: seed.mat,
    care: seed.care,
    popularity: seed.pop,
    variants: seed.colours.map((colour) => ({
      colour,
      images: seed.images,
      sizes: seed.sizes.map((size) => ({
        size,
        inStock: !seed.soldOut && !(seed.out ?? []).includes(size),
      })),
    })),
  };
}

/* ------------------------------------------------------------------ */
/* Catalogue                                                           */
/* ------------------------------------------------------------------ */

export const products: Product[] = [
  /* ---- Women ---- */
  make({ id: "sculpt-dress", slug: "sculpt-dress", name: "Sculpt Dress", gender: "women", sub: "dresses", price: 14500, desc: "A column dress with a structured bodice and a clean, sweeping hem.", tags: ["dress", "tomato", "statement"], created: "2026-11-28", isNew: true, pop: 91, mat: "Stretch crepe, 94% polyester, 6% elastane. Lined.", care: care.generic, colours: [c.tomato], images: ["/images/editorial/sculpt-dress.webp"], sizes: apparel, out: ["XS"] }),
  make({ id: "cobalt-knit", slug: "cobalt-boxy-knit", name: "Cobalt Boxy Knit", gender: "women", sub: "knitwear", price: 7900, desc: "A cropped, boxy knit in a dense rib with a high neck.", tags: ["knit", "cobalt", "boxy"], created: "2026-11-30", isNew: true, pop: 84, mat: "Merino blend, 60% merino wool, 40% cotton.", care: care.knit, colours: [c.cobalt, c.black], images: ["/images/editorial/cobalt-knit.webp"], sizes: apparel }),
  make({ id: "field-coat", slug: "field-utility-coat", name: "Field Utility Coat", gender: "women", sub: "outerwear", price: 21500, sale: 17900, desc: "A utility coat with a drop shoulder, four patch pockets and a washed finish.", tags: ["coat", "utility", "olive"], created: "2026-11-20", isNew: true, pop: 72, mat: "Washed cotton twill, 100% cotton.", care: care.cotton, colours: [c.olive, c.black], images: ["/images/editorial/field-coat.webp"], sizes: apparel }),
  make({ id: "track-jacket", slug: "track-jacket", name: "Track Jacket", gender: "women", sub: "jackets", price: 12000, desc: "A funnel-neck track jacket with a full zip and ribbed cuffs.", tags: ["jacket", "tomato", "sport"], created: "2026-09-12", pop: 66, mat: "Brushed tricot, 100% recycled polyester.", care: care.nylon, colours: [c.tomato], images: ["/images/editorial/track-jacket.webp"], sizes: apparel }),
  make({ id: "long-wool-coat", slug: "longline-wool-coat", name: "Longline Wool Coat", gender: "women", sub: "outerwear", price: 23800, desc: "A floor-skimming coat in a heavy wool blend with a single-breasted front.", tags: ["coat", "wool", "longline"], created: "2026-12-01", isNew: true, pop: 95, mat: "Wool blend, 70% wool, 30% polyamide. Lined in viscose.", care: care.wool, colours: [c.black], images: ["/images/products/long-wool-coat.jpg"], sizes: apparel, out: ["XL"] }),
  make({ id: "charcoal-overcoat", slug: "charcoal-overcoat", name: "Charcoal Overcoat", gender: "women", sub: "outerwear", price: 24500, desc: "A relaxed overcoat with notch lapels and deep side pockets.", tags: ["coat", "wool", "charcoal"], created: "2026-12-02", isNew: true, pop: 88, mat: "Wool blend, 80% wool, 20% recycled wool.", care: care.wool, colours: [c.charcoal], images: ["/images/editorial/charcoal-overcoat.webp"], sizes: apparel }),
  make({ id: "cream-wide-trouser", slug: "cream-wide-trouser", name: "Cream Wide Trouser", gender: "women", sub: "trousers", price: 9800, desc: "A high-rise trouser with a wide leg and a soft drape.", tags: ["trouser", "wide", "cream"], created: "2026-10-04", pop: 70, mat: "Cotton twill, 98% cotton, 2% elastane.", care: care.cotton, colours: [c.white], images: ["/images/products/cream-wide-trouser.jpg"], sizes: apparel }),
  make({ id: "indigo-straight-jean", slug: "indigo-straight-jean", name: "Indigo Straight Jean", gender: "women", sub: "jeans", price: 7400, desc: "A straight-leg jean in rigid indigo denim with a high rise.", tags: ["jean", "denim", "indigo"], created: "2026-08-18", pop: 80, mat: "Rigid denim, 100% cotton, 12oz.", care: care.denim, colours: [c.indigo], images: ["/images/products/indigo-straight-jean.jpg"], sizes: waist, out: ["28"] }),
  make({ id: "pleat-midi-skirt", slug: "pleated-midi-skirt", name: "Pleated Midi Skirt", gender: "women", sub: "skirts", price: 8200, desc: "A knife-pleated midi skirt that swings with every step.", tags: ["skirt", "pleated", "cream"], created: "2026-09-30", pop: 63, mat: "Recycled polyester crepe.", care: care.generic, colours: [c.white], images: ["/images/products/pleat-midi-skirt.jpg"], sizes: apparel }),
  make({ id: "poplin-camp-shirt", name: "Poplin Camp Shirt", gender: "women", sub: "shirts", price: 6400, desc: "A boxy camp-collar shirt in crisp cotton poplin.", tags: ["shirt", "poplin", "summer"], created: "2026-10-22", pop: 58, mat: "Cotton poplin, 100% cotton.", care: care.cotton, colours: [c.white, c.lilac], images: ["/images/products/poplin-camp-shirt.webp"], sizes: apparel }),
  make({ id: "rib-halter-top", name: "Ribbed Halter Top", gender: "women", sub: "tops", price: 3800, desc: "A fitted halter in stretch rib with a clean, low back.", tags: ["top", "rib", "halter"], created: "2026-11-05", pop: 61, mat: "Cotton rib, 95% cotton, 5% elastane.", care: care.cotton, colours: [c.black, c.butter], images: ["/images/products/rib-halter-top.webp"], sizes: apparel }),
  make({ id: "boxy-graphic-tee-w", slug: "boxy-graphic-tee", name: "Boxy Graphic Tee", gender: "women", sub: "t-shirts", price: 3200, desc: "A boxy tee with a small chest print and a double-stitched hem.", tags: ["tee", "graphic", "boxy"], created: "2026-09-02", pop: 54, mat: "Cotton jersey, 100% cotton, 220gsm.", care: care.cotton, colours: [c.white, c.tomato], images: ["/images/products/boxy-graphic-tee-w.webp"], sizes: apparel }),
  make({ id: "rib-knit-coord", name: "Rib Knit Co-ord Set", gender: "women", sub: "co-ords", price: 11800, desc: "A matching rib knit top and long skirt, made to be worn together or apart.", tags: ["co-ord", "set", "knit"], created: "2026-11-14", isNew: true, pop: 76, mat: "Viscose blend rib, 68% viscose, 32% polyamide.", care: care.knit, colours: [c.cream, c.black], images: ["/images/products/rib-knit-coord.webp"], sizes: apparel, out: ["XS", "XL"] }),

  make({ id: "lilac-polo", slug: "lilac-knit-polo", name: "Lilac Knit Polo", gender: "women", sub: "polos", price: 7200, desc: "A fine-gauge knit polo with a ribbed collar and a short placket.", tags: ["polo", "knit", "lilac"], created: "2026-10-10", pop: 59, mat: "Cotton knit, 100% mercerised cotton.", care: care.knit, colours: [c.lilac], images: ["/images/editorial/lilac-polo.webp"], sizes: apparel }),
  make({ id: "stone-cargo", slug: "stone-cargo-trouser", name: "Stone Cargo Trouser", gender: "women", sub: "trousers", price: 8900, desc: "A relaxed cargo with articulated knees and flap pockets.", tags: ["cargo", "trouser", "stone"], created: "2026-09-22", pop: 68, mat: "Cotton ripstop, 100% cotton.", care: care.cotton, colours: [c.heather, c.olive], images: ["/images/editorial/stone-cargo.webp"], sizes: apparel }),

  /* ---- Men ---- */
  make({ id: "tech-bomber", slug: "tech-bomber", name: "Tech Bomber", gender: "men", sub: "jackets", price: 18900, desc: "A padded bomber with a matte shell, ribbed trims and a sleeve pocket.", tags: ["bomber", "technical", "charcoal"], created: "2026-11-26", isNew: true, pop: 97, mat: "Recycled nylon shell, polyester fill.", care: care.nylon, colours: [c.charcoal, c.black], images: ["/images/collection/varsity-bomber.jpg"], sizes: apparel }),
  make({ id: "wool-overshirt", slug: "boxy-wool-overshirt", name: "Boxy Wool Overshirt", gender: "men", sub: "shirts", price: 10500, desc: "A heavy overshirt with a boxy cut and snap fastenings.", tags: ["overshirt", "wool", "boxy"], created: "2026-11-18", isNew: true, pop: 74, mat: "Wool blend, 60% wool, 40% polyamide.", care: care.wool, colours: [c.grey, c.charcoal], images: ["/images/collection/clasp-jacket.jpg"], sizes: apparel }),
  make({ id: "heavy-jersey-tee", name: "Heavy Jersey Tee", gender: "men", sub: "t-shirts", price: 3400, desc: "A dense jersey tee with a wide neck and a boxy body.", tags: ["tee", "heavyweight", "basic"], created: "2026-08-30", pop: 77, mat: "Cotton jersey, 100% cotton, 260gsm.", care: care.cotton, colours: [c.white, c.black, c.cobalt], images: ["/images/latest-drop/number-jersey.jpg"], sizes: apparel }),
  make({ id: "washed-straight-jean", name: "Washed Straight Jean", gender: "men", sub: "jeans", price: 7800, desc: "A straight-leg jean with a stone-washed finish and a mid rise.", tags: ["jean", "denim", "washed"], created: "2026-09-08", pop: 65, mat: "Cotton denim, 100% cotton, 11oz.", care: care.denim, colours: [c.washed, c.indigo], images: ["/images/editorial/washed-straight-jean.webp"], sizes: waist }),
  make({ id: "pleated-poplin-short", name: "Pleated Poplin Short", gender: "men", sub: "shorts", price: 4800, desc: "A knee-length short with a single pleat and an elasticated back waist.", tags: ["short", "poplin", "summer"], created: "2026-07-14", pop: 41, mat: "Cotton poplin, 100% cotton.", care: care.cotton, colours: [c.stone, c.navy], images: ["/images/products/pleated-poplin-short.webp"], sizes: apparel }),
  make({ id: "zip-hoodie", name: "Zip-Through Hoodie", gender: "men", sub: "hoodies", price: 9400, desc: "A heavyweight zip hoodie with a double-layer hood.", tags: ["hoodie", "zip", "heavyweight"], created: "2026-10-27", pop: 82, mat: "Brushed-back fleece, 100% cotton, 420gsm.", care: care.cotton, colours: [c.heather, c.black], images: ["/images/products/zip-hoodie.webp"], sizes: apparel }),
  make({ id: "loopback-sweatshirt", name: "Loopback Sweatshirt", gender: "men", sub: "sweatshirts", price: 6900, desc: "A crew-neck sweatshirt in loopback jersey with a relaxed fit.", tags: ["sweatshirt", "crew", "loopback"], created: "2026-09-16", pop: 57, mat: "Loopback jersey, 100% organic cotton.", care: care.cotton, colours: [c.grey, c.navy], images: ["/images/editorial/loopback-sweatshirt.webp"], sizes: apparel, out: ["S"] }),
  make({ id: "chunky-cable-knit", name: "Chunky Cable Knit", gender: "men", sub: "knitwear", price: 9800, desc: "A heavy cable knit with a roll neck and a relaxed shoulder.", tags: ["knit", "cable", "roll neck"], created: "2026-11-09", isNew: true, pop: 69, mat: "Wool blend, 55% wool, 45% acrylic.", care: care.knit, colours: [c.cream, c.olive], images: ["/images/products/chunky-cable-knit.webp"], sizes: apparel }),
  make({ id: "quilted-liner-coat", name: "Quilted Liner Coat", gender: "men", sub: "outerwear", price: 22400, desc: "A long quilted coat with a stand collar and hidden snaps.", tags: ["coat", "quilted", "liner"], created: "2026-11-22", isNew: true, pop: 71, mat: "Recycled nylon shell, recycled polyester fill.", care: care.nylon, colours: [c.black, c.olive], images: ["/images/products/quilted-liner-coat.webp"], sizes: apparel }),

  /* ---- Unisex ---- */
  make({ id: "shell-jacket", slug: "zip-collar-shell", name: "Zip Collar Shell", gender: "unisex", sub: "jackets", price: 19500, desc: "A lightweight shell with a zip collar and taped seams.", tags: ["shell", "jacket", "technical"], created: "2026-11-24", isNew: true, pop: 79, mat: "Recycled nylon, bonded and taped.", care: care.nylon, colours: [c.black], images: ["/images/editorial/shell-jacket.webp"], sizes: apparel }),
  make({ id: "denim-set", slug: "denim-overshirt", name: "Denim Overshirt", gender: "unisex", sub: "jackets", price: 11200, desc: "A washed denim overshirt with a boxy body and chest pockets.", tags: ["denim", "overshirt", "indigo"], created: "2026-08-10", pop: 62, mat: "Cotton denim, 100% cotton, 9oz.", care: care.denim, colours: [c.indigo], images: ["/images/editorial/denim-overshirt.webp"], sizes: apparel }),
  make({ id: "heavy-hoodie", slug: "heavyweight-hoodie", name: "Heavyweight Hoodie", gender: "unisex", sub: "hoodies", price: 8900, desc: "A boxy pullover hoodie in brushed-back fleece.", tags: ["hoodie", "heavyweight", "heather"], created: "2026-11-12", isNew: true, pop: 90, mat: "Brushed-back fleece, 100% cotton, 400gsm.", care: care.cotton, colours: [c.heather, c.black, c.tomato], images: ["/images/editorial/heavy-hoodie.webp"], sizes: apparel }),
  make({ id: "core-tee", slug: "core-tee", name: "Core Tee", gender: "unisex", sub: "t-shirts", price: 3600, sale: 2900, desc: "The everyday tee: a clean neck, a straight hem and a soft hand feel.", tags: ["tee", "basic", "essential"], created: "2026-06-20", pop: 86, mat: "Cotton jersey, 100% organic cotton, 200gsm.", care: care.cotton, colours: [c.white, c.black], images: ["/images/editorial/core-tee.webp"], sizes: apparel }),
  make({ id: "straight-trouser", slug: "straight-trouser", name: "Straight Trouser", gender: "unisex", sub: "trousers", price: 9600, desc: "A straight-leg trouser with a centre crease and an adjustable waist.", tags: ["trouser", "straight", "black"], created: "2026-09-26", pop: 64, mat: "Wool-look twill, 100% recycled polyester.", care: care.generic, colours: [c.black], images: ["/images/editorial/straight-trouser-track.webp"], sizes: apparel }),
  make({ id: "washed-black-jean", slug: "washed-black-jean", name: "Washed Black Jean", gender: "unisex", sub: "jeans", price: 7600, desc: "A wide-leg jean in washed black denim with a faded finish.", tags: ["jean", "denim", "black"], created: "2026-08-02", pop: 83, mat: "Cotton denim, 100% cotton, 12oz.", care: care.denim, colours: [c.charcoal, c.black], images: ["/images/collection/flame-denim.jpg"], sizes: waist }),
  make({ id: "cobalt-puffer", slug: "cobalt-puffer", name: "Cobalt Puffer", gender: "unisex", sub: "outerwear", price: 25600, desc: "An oversized puffer in electric cobalt with a high collar.", tags: ["puffer", "cobalt", "campaign"], created: "2026-12-04", isNew: true, pop: 99, mat: "Recycled ripstop nylon, recycled down alternative fill.", care: care.nylon, colours: [c.cobalt], images: ["/images/campaign.webp"], sizes: apparel, out: ["XS", "XL"] }),
  make({ id: "fleece-crew", name: "Fleece Crew Sweatshirt", gender: "unisex", sub: "sweatshirts", price: 7200, desc: "A soft fleece crew with a dropped shoulder and a ribbed hem.", tags: ["sweatshirt", "fleece", "crew"], created: "2026-10-18", pop: 55, mat: "Cotton-blend fleece, 80% cotton, 20% polyester.", care: care.cotton, colours: [c.stone, c.cobalt], images: ["/images/collection/star-crew.jpg"], sizes: apparel }),
  make({ id: "marled-cardigan", name: "Marled Rib Cardigan", gender: "unisex", sub: "knitwear", price: 8800, desc: "A button-through cardigan in a marled rib with deep pockets.", tags: ["cardigan", "knit", "marled"], created: "2026-10-30", pop: 60, mat: "Wool blend, 50% wool, 50% cotton.", care: care.knit, colours: [c.heather, c.navy], images: ["/images/products/marled-cardigan.webp"], sizes: apparel }),
  make({ id: "butter-runner", slug: "butter-runner", name: "Butter Runner", gender: "unisex", sub: "footwear", price: 12900, desc: "A lightweight runner with a mesh upper and a sculpted sole.", tags: ["sneaker", "runner", "butter"], created: "2026-11-16", isNew: true, pop: 75, mat: "Mesh and synthetic suede upper, rubber sole.", care: care.shoes, colours: [c.butter, c.white], images: ["/images/newin-detail-2.webp"], sizes: shoes, out: ["6", "11"] }),
  make({ id: "lug-boot", slug: "lug-sole-boot", name: "Lug Sole Boot", gender: "unisex", sub: "footwear", price: 14200, desc: "A lace-up boot on a chunky lug sole with a padded collar.", tags: ["boot", "lug", "black"], created: "2026-10-08", pop: 92, mat: "Leather upper, rubber sole.", care: care.shoes, colours: [c.black], images: ["/images/products/lug-boot.jpg"], sizes: shoes }),
  make({ id: "court-sneaker", slug: "court-sneaker", name: "Court Sneaker", gender: "unisex", sub: "footwear", price: 8400, desc: "A minimal court sneaker with a clean toe and a flat sole.", tags: ["sneaker", "court", "white"], created: "2026-07-28", pop: 87, mat: "Leather upper, rubber cupsole.", care: care.shoes, colours: [c.white], images: ["/images/products/court-sneaker.jpg"], sizes: shoes, out: ["6"] }),
  make({ id: "penny-loafer", slug: "penny-loafer", name: "Penny Loafer", gender: "unisex", sub: "footwear", price: 11800, desc: "A polished penny loafer with a chunky sole and a saddle strap.", tags: ["loafer", "leather", "oxblood"], created: "2026-09-04", pop: 67, mat: "Leather upper, leather lining, rubber sole.", care: care.shoes, colours: [c.oxblood], images: ["/images/products/penny-loafer.jpg"], sizes: shoes }),

  /* ---- Accessories ---- */
  make({ id: "night-bag", slug: "night-shoulder-bag", name: "Night Shoulder Bag", gender: "unisex", category: "accessories", sub: "bags", price: 15200, desc: "A structured shoulder bag with a magnetic flap and a zip pocket inside.", tags: ["bag", "shoulder", "black"], created: "2026-11-27", isNew: true, pop: 85, mat: "Pebbled leather, cotton lining.", care: care.leather, colours: [c.black], images: ["/images/acc-bag.webp"], sizes: one }),
  make({ id: "canvas-tote", slug: "canvas-tote", name: "Canvas Tote", gender: "unisex", category: "accessories", sub: "bags", price: 3900, sale: 3100, desc: "A roomy everyday tote in heavy canvas with a reinforced base.", tags: ["bag", "tote", "canvas"], created: "2026-06-10", pop: 73, mat: "Cotton canvas, 100% cotton, 14oz.", care: care.cotton, colours: [c.heather], images: ["/images/products/canvas-tote.jpg"], sizes: one }),
  make({ id: "ring-set", slug: "stacked-ring-set", name: "Stacked Ring Set", gender: "unisex", category: "accessories", sub: "rings", price: 5600, desc: "Five slim rings made to be stacked or worn alone.", tags: ["ring", "silver", "set"], created: "2026-09-14", pop: 78, mat: "Recycled sterling silver.", care: care.metal, colours: [c.silver], images: ["/images/acc-jewel.webp"], sizes: one }),
  make({ id: "buckle-belt", slug: "chunk-buckle-belt", name: "Chunk Buckle Belt", gender: "unisex", category: "accessories", sub: "belts", price: 6800, desc: "A wide leather belt with a heavy, squared buckle.", tags: ["belt", "leather", "buckle"], created: "2026-08-24", pop: 56, mat: "Full-grain leather, zinc alloy buckle.", care: care.leather, colours: [c.black, c.tomato], images: ["/images/collection/silver-buckle.jpg"], sizes: beltSizes }),
  make({ id: "wrap-shades", slug: "wrap-shades", name: "Wrap Shades", gender: "unisex", category: "accessories", sub: "sunglasses", price: 9600, desc: "A wraparound frame with slim, dark lenses.", tags: ["sunglasses", "wrap", "black"], created: "2026-07-06", pop: 81, mat: "Acetate frame, polycarbonate lenses with UV400 protection.", care: care.generic, colours: [c.black, c.butter], images: ["/images/editorial/wrap-shades.webp"], sizes: one }),
  make({ id: "butter-scarf", slug: "butter-wool-scarf", name: "Butter Wool Scarf", gender: "unisex", category: "accessories", sub: "scarves-and-bandanas", price: 3200, desc: "A soft wool scarf in butter yellow with a brushed finish.", tags: ["scarf", "wool", "butter"], created: "2026-10-14", pop: 52, mat: "Lambswool, 100% wool.", care: care.knit, colours: [c.butter], images: ["/images/products/butter-scarf.jpg"], sizes: one }),
  make({ id: "field-watch", name: "Steel Field Watch", gender: "unisex", category: "accessories", sub: "watches", price: 15800, desc: "A 36mm field watch with a brushed steel case and a leather strap.", tags: ["watch", "steel", "field"], created: "2026-10-02", pop: 70, mat: "Stainless steel case, leather strap, mineral glass.", care: care.metal, colours: [c.silver, c.black], images: ["/images/collection/steel-watch.jpg"], sizes: one }),
  make({ id: "curb-bracelet", name: "Curb Chain Bracelet", gender: "unisex", category: "accessories", sub: "bracelets", price: 4800, desc: "A chunky curb chain bracelet with a toggle clasp.", tags: ["bracelet", "chain", "silver"], created: "2026-11-02", pop: 58, mat: "Recycled sterling silver.", care: care.metal, colours: [c.silver, c.gold], images: ["/images/products/curb-bracelet.webp"], sizes: one }),
  make({ id: "rope-chain", name: "Rope Chain Necklace", gender: "unisex", category: "accessories", sub: "necklaces-and-chains", price: 5400, desc: "A twisted rope chain at a collarbone length.", tags: ["necklace", "chain", "gold"], created: "2026-11-08", isNew: true, pop: 64, mat: "Gold-plated recycled brass.", care: care.metal, colours: [c.gold, c.silver], images: ["/images/collection/star-pendant.jpg"], sizes: one }),
  make({ id: "signet-pin-set", name: "Signet Pin Set", gender: "unisex", category: "accessories", sub: "jewellery", price: 3800, desc: "Three enamel-edged pins to wear on a lapel, a strap or a tote.", tags: ["pin", "set", "enamel"], created: "2026-09-20", pop: 44, mat: "Enamel on recycled brass.", care: care.metal, colours: [c.gold], images: ["/images/products/signet-pin-set.webp"], sizes: one }),
  make({ id: "sculpted-hoops", name: "Sculpted Hoop Earrings", gender: "unisex", category: "accessories", sub: "earrings", price: 4200, desc: "Chunky, hollow hoops that stay light on the ear.", tags: ["earrings", "hoop", "silver"], created: "2026-10-12", pop: 66, mat: "Recycled sterling silver.", care: care.metal, colours: [c.silver, c.gold], images: ["/images/products/sculpted-hoops.webp"], sizes: one }),
  make({ id: "bucket-hat", name: "Cotton Bucket Hat", gender: "unisex", category: "accessories", sub: "headwear", price: 3400, desc: "A soft bucket hat with a wide brim and a washed finish.", tags: ["hat", "bucket", "cotton"], created: "2026-07-22", pop: 53, mat: "Cotton twill, 100% cotton.", care: care.cotton, colours: [c.stone, c.black], images: ["/images/products/bucket-hat.webp"], sizes: hatSizes }),
  make({ id: "merino-beanie", name: "Merino Rib Beanie", gender: "unisex", category: "accessories", sub: "caps-and-beanies", price: 2600, desc: "A close-fitting rib beanie with a deep cuff.", tags: ["beanie", "merino", "rib"], created: "2026-11-11", isNew: true, pop: 61, mat: "Merino wool, 100% wool.", care: care.knit, colours: [c.cobalt, c.charcoal, c.cream], images: ["/images/products/merino-beanie.webp"], sizes: one }),
  make({ id: "slim-cardholder", name: "Slim Leather Cardholder", gender: "unisex", category: "accessories", sub: "wallets-and-cardholders", price: 3600, desc: "A slim cardholder with four slots and a centre pocket.", tags: ["wallet", "cardholder", "leather"], created: "2026-09-28", pop: 59, mat: "Full-grain leather.", care: care.leather, colours: [c.black, c.brown], images: ["/images/products/slim-cardholder.webp"], sizes: one }),
  make({ id: "rib-crew-socks", name: "Ribbed Crew Socks, Pair", gender: "unisex", category: "accessories", sub: "socks", price: 1200, desc: "A pair of ribbed crew socks with a cushioned sole.", tags: ["socks", "rib", "crew"], created: "2026-08-14", pop: 49, mat: "Combed cotton, polyamide, elastane.", care: care.cotton, colours: [c.white, c.black, c.butter], images: ["/images/products/rib-crew-socks.webp"], sizes: beltSizes }),
  make({ id: "enamel-key-ring", name: "Enamel Key Ring", gender: "unisex", category: "accessories", sub: "keychains", price: 1800, desc: "A solid-brass key ring with a hand-finished enamel tag.", tags: ["keyring", "enamel", "brass"], created: "2026-10-24", pop: 38, mat: "Enamel on solid brass.", care: care.metal, colours: [c.tomato, c.cobalt], images: ["/images/products/enamel-key-ring.webp"], sizes: one }),
  make({ id: "satin-claw-clips", name: "Satin Claw Clip Set", gender: "unisex", category: "accessories", sub: "hair-accessories", price: 1400, desc: "Two satin-wrapped claw clips in different sizes.", tags: ["hair", "clip", "satin"], created: "2026-10-20", pop: 42, mat: "Satin-covered acetate.", care: care.generic, colours: [c.black, c.lilac], images: ["/images/products/satin-claw-clips.webp"], sizes: one, soldOut: true }),
];

/* ------------------------------------------------------------------ */
/* Lookups and formatting                                              */
/* ------------------------------------------------------------------ */

export const productById = (id: string) => products.find((p) => p.id === id);
export const productBySlug = (slug: string) => products.find((p) => p.slug === slug);

export const effectivePrice = (p: Product) => p.salePriceINR ?? p.priceINR;
export const isOnSale = (p: Product) => p.salePriceINR !== undefined && p.salePriceINR < p.priceINR;

export const productColours = (p: Product): ProductColour[] => p.variants.map((v) => v.colour);
export const primaryImage = (p: Product) => p.variants[0]?.images[0] ?? "";
export const secondaryImage = (p: Product) => p.variants[0]?.images[1];
export const hasStock = (p: Product) => p.variants.some((v) => v.sizes.some((s) => s.inStock));

const inr = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 0,
});

export const formatINR = (value: number) => inr.format(value);

export const popularSearches = ["Bomber", "Knit", "Sneakers", "Bags", "Outerwear", "Rings"];
