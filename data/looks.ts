import { primaryImage, productById } from "@/data/products";

type Look = {
  slug: string;
  title: string;
  collection: "Men" | "Women";
  description: string;
  imageAlt: string;
  // The lead product supplies the portrait. The rest are styling suggestions.
  productIds: [string, ...string[]];
};

const edits: Look[] = [
  {
    slug: "number-27",
    title: "Number 27",
    collection: "Men",
    description: "A close-cut jersey meets a wide trouser. Tuck the hem in to keep the contrast sharp.",
    imageAlt: "A navy number 27 jersey tucked into wide black trousers.",
    productIds: ["heavy-jersey-tee", "straight-trouser", "rope-chain"],
  },
  {
    slug: "high-summer",
    title: "High Summer",
    collection: "Women",
    description: "Blue lenses pick up the tips of the shoes. Keep everything in between in shades of green.",
    imageAlt: "Tinted wraparound glasses with a lime knit, sage trousers and blue heels.",
    productIds: ["wrap-shades", "stone-cargo", "buckle-belt"],
  },
  {
    slug: "washed-indigo",
    title: "Washed Indigo",
    collection: "Men",
    description: "The faded panels take centre stage under a black half-zip. Leave the denim long enough to break over the shoe.",
    imageAlt: "A black zip-neck sweater with faded blue jeans and dark trainers.",
    productIds: ["washed-straight-jean", "fleece-crew", "field-watch"],
  },
  {
    slug: "the-city-edit",
    title: "The City Edit",
    collection: "Women",
    description: "Belt the coat high and button the collar all the way up. A lighter grey at the ankle breaks up the charcoal.",
    imageAlt: "A belted charcoal overcoat layered over loose grey trousers.",
    productIds: ["charcoal-overcoat", "wrap-shades", "field-watch"],
  },
  {
    slug: "studio-day",
    title: "Studio Day",
    collection: "Men",
    description: "Let a white sleeve show beneath the black tee. A narrow belt pulls the loose layers together.",
    imageAlt: "A black tee layered over white sleeves with dark jeans and tan boots.",
    productIds: ["core-tee", "washed-black-jean", "buckle-belt"],
  },
  {
    slug: "after-hours",
    title: "After Hours",
    collection: "Women",
    description: "A high collar frames the shades. White piping on the shell carries the stripes up from the track pants.",
    imageAlt: "A black shell with white piping, narrow sunglasses and striped track pants.",
    productIds: ["shell-jacket", "wrap-shades", "straight-trouser"],
  },
  {
    slug: "gallery-opening",
    title: "Gallery Opening",
    collection: "Men",
    description: "Keep the jacket short and the trousers full. A white sneaker echoes the jacket at the hem.",
    imageAlt: "A white track jacket with black panels and full-length black trousers.",
    productIds: ["straight-trouser", "tech-bomber", "field-watch"],
  },
  {
    slug: "off-duty",
    title: "Off Duty",
    collection: "Women",
    description: "A fitted grey tee leaves room for the oversized pockets and low waist of an olive cargo.",
    imageAlt: "A grey fitted tee with olive cargo trousers outside a shop.",
    productIds: ["stone-cargo", "rope-chain", "buckle-belt"],
  },
  {
    slug: "weekend-uniform",
    title: "Weekend Uniform",
    collection: "Men",
    description: "Light denim brings out the grey in the raglan sleeves. A low cap finishes the silhouette.",
    imageAlt: "A black and grey raglan sweatshirt with baggy jeans and a baseball cap.",
    productIds: ["loopback-sweatshirt", "washed-straight-jean", "field-watch"],
  },
];

export const looks = edits.map((look, index) => {
  const items = look.productIds.map((id) => {
    const product = productById(id);
    if (!product) throw new Error(`Unknown product ${id} in ${look.slug}`);
    return product;
  });
  return { ...look, items, image: primaryImage(items[0]), number: String(index + 1).padStart(2, "0") };
});

export const lookBySlug = (slug: string) => looks.find((look) => look.slug === slug);
