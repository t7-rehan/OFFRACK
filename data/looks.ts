export type LookPin = {
  productId: string;
  /** Horizontal position in percent (0-100) relative to the look frame. */
  x: number;
  /** Vertical position in percent (0-100) relative to the look frame. */
  y: number;
};

export type Look = {
  slug: string;
  number: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  productIds: string[];
  pins: LookPin[];
};

export const looks: Look[] = [
  {
    slug: "the-city-edit",
    number: "01",
    title: "The City Edit",
    description: "A long black coat over wide trousers and lug boots. Built for concrete and bad weather.",
    image: "/images/look-1.webp",
    imageAlt: "A model in a long black coat, black trousers and lug sole boots on a concrete rooftop",
    productIds: ["long-wool-coat", "straight-trouser", "lug-boot"],
    pins: [
      { productId: "long-wool-coat", x: 54, y: 34 },
      { productId: "straight-trouser", x: 46, y: 62 },
      { productId: "lug-boot", x: 53, y: 86 },
    ],
  },
  {
    slug: "gallery-opening",
    number: "02",
    title: "Gallery Opening",
    description: "A charcoal overcoat, cream wide trousers and white sneakers. Quiet colour, loud shape.",
    image: "/images/pov.webp",
    imageAlt: "A model striding through a concrete underpass in a charcoal overcoat, cream wide trousers and white sneakers",
    productIds: ["charcoal-overcoat", "cream-wide-trouser", "court-sneaker"],
    pins: [
      { productId: "charcoal-overcoat", x: 48, y: 36 },
      { productId: "cream-wide-trouser", x: 55, y: 64 },
      { productId: "court-sneaker", x: 47, y: 88 },
    ],
  },
  {
    slug: "studio-day",
    number: "03",
    title: "Studio Day",
    description: "A lilac knit polo with stone cargos and loafers. Easy, soft and a little bit sharp.",
    image: "/images/look-3.webp",
    imageAlt: "A model seated on a wooden bench in a lilac knit polo, stone cargo trousers and loafers",
    productIds: ["lilac-polo", "stone-cargo", "penny-loafer"],
    pins: [
      { productId: "lilac-polo", x: 52, y: 34 },
      { productId: "stone-cargo", x: 45, y: 60 },
      { productId: "penny-loafer", x: 54, y: 85 },
    ],
  },
  {
    slug: "after-hours",
    number: "04",
    title: "After Hours",
    description: "A technical bomber, washed black jeans and lace-up boots. Dressed for the second half of the night.",
    image: "/images/hero.webp",
    imageAlt: "A model in a charcoal technical bomber, washed black jeans and black lace-up boots against a grey wall",
    productIds: ["tech-bomber", "washed-black-jean", "lug-boot"],
    pins: [
      { productId: "tech-bomber", x: 50, y: 34 },
      { productId: "washed-black-jean", x: 46, y: 62 },
      { productId: "lug-boot", x: 52, y: 86 },
    ],
  },
  {
    slug: "weekend-uniform",
    number: "05",
    title: "Weekend Uniform",
    description: "An indigo overshirt, straight jeans, a black belt and a butter scarf. The easiest kind of outfit.",
    image: "/images/look-4.webp",
    imageAlt: "A model in an indigo denim overshirt, straight jeans, black belt and a butter yellow scarf on a tiled platform",
    productIds: ["denim-set", "butter-scarf", "buckle-belt", "indigo-straight-jean"],
    pins: [
      { productId: "butter-scarf", x: 54, y: 24 },
      { productId: "denim-set", x: 44, y: 38 },
      { productId: "buckle-belt", x: 50, y: 52 },
      { productId: "indigo-straight-jean", x: 52, y: 68 },
    ],
  },
  {
    slug: "off-duty",
    number: "06",
    title: "Off-Duty",
    description: "A tomato track jacket, a cream pleated skirt and a canvas tote. Sunday on the way somewhere.",
    image: "/images/look-2.webp",
    imageAlt: "A woman in a tomato-red track jacket and a cream pleated skirt, holding a canvas tote, in a sunny courtyard",
    productIds: ["track-jacket", "pleat-midi-skirt", "canvas-tote", "court-sneaker"],
    pins: [
      { productId: "track-jacket", x: 48, y: 34 },
      { productId: "canvas-tote", x: 64, y: 50 },
      { productId: "pleat-midi-skirt", x: 46, y: 62 },
      { productId: "court-sneaker", x: 52, y: 87 },
    ],
  },
];

export const lookBySlug = (slug: string) => looks.find((l) => l.slug === slug);
