import { primaryImage, productById } from "@/data/products";

type Look = {
  slug: string;
  title: string;
  collection: "Men" | "Women";
  description: string;
  imageAlt: string;
  // Editorial portraits stay with their original styling when catalogue photos change.
  portrait?: string;
  objectPosition?: string;
  productIds: [string, ...string[]];
};

const edits: Look[] = [
  {
    slug: "red-line",
    objectPosition: "50% 86%",
    title: "Red Line",
    collection: "Women",
    description: "The high neck and long sleeves keep the top half simple. A single panel falls from the waist to the floor.",
    imageAlt: "A vivid red mini dress with a floor-length draped panel.",
    productIds: ["sculpt-dress", "rope-chain", "night-bag"],
  },
  {
    slug: "rail-yard",
    title: "Rail Yard",
    collection: "Men",
    description: "Wear the overshirt open at the neck so the tie shows. Match the wash of the trousers to the jacket.",
    imageAlt: "A grey denim overshirt and matching trousers with a dark tie on a railway platform.",
    productIds: ["denim-set", "straight-trouser", "field-watch"],
  },
  {
    slug: "deep-green",
    title: "Deep Green",
    collection: "Women",
    description: "Layer forest green over a darker knit. Pale trousers and white sneakers lighten the bottom half.",
    imageAlt: "A long green coat worn open over cream trousers on a city pavement.",
    productIds: ["field-coat", "cream-wide-trouser", "court-sneaker"],
  },
  {
    slug: "blue-sky",
    title: "Blue Sky",
    collection: "Men",
    portrait: "/images/editorial/cutout-men-2.webp",
    description: "Pair a white hoodie with pale blue denim. Blue and white sneakers bring the two colours together.",
    imageAlt: "White sunglasses and a hoodie with sky blue jeans and matching sneakers.",
    productIds: ["heavy-hoodie", "washed-straight-jean", "court-sneaker"],
  },
  {
    slug: "earth-tones",
    objectPosition: "50% 17%",
    title: "Earth Tones",
    collection: "Women",
    portrait: "/images/editorial/cutout-women-1.webp",
    description: "Keep the top fitted to balance the wide legs and oversized pockets of the camouflage cargos.",
    imageAlt: "A sand-coloured cropped top worn with camouflage cargo trousers.",
    productIds: ["stone-cargo", "rib-halter-top", "court-sneaker"],
  },
  {
    slug: "lean-back",
    title: "Lean Back",
    collection: "Men",
    portrait: "/images/editorial/cutout-men-1.webp",
    description: "Leave a strip of white tee below the hoodie. A loose khaki trouser gathers over the sneakers.",
    imageAlt: "A model leaning back in a black hoodie, tan cargo trousers and light trainers.",
    productIds: ["heavy-hoodie", "core-tee", "court-sneaker"],
  },
  {
    slug: "first-light",
    title: "First Light",
    collection: "Men",
    description: "A dark beanie and a zipped fleece frame the pale wash of the jeans. Let the denim stack at the ankle.",
    imageAlt: "Light blue denim with a dark green fleece and beanie against a parked car.",
    productIds: ["washed-straight-jean", "fleece-crew", "field-watch"],
  },
  {
    slug: "red-shift",
    title: "Red Shift",
    collection: "Women",
    portrait: "/images/editorial/cutout-women-2.webp",
    description: "Tuck a plain white tee into bright red trousers and finish with grey running shoes.",
    imageAlt: "A white tee tucked into high-rise red trousers with grey sneakers.",
    productIds: ["core-tee", "straight-trouser", "butter-runner"],
  },
  {
    slug: "soft-focus",
    title: "Soft Focus",
    collection: "Men",
    description: "Pull the hood up over dark shades. The muted pink works especially well with faded denim.",
    imageAlt: "A model in a dusty pink hoodie, dark shades and blue jeans.",
    productIds: ["heavy-hoodie", "wrap-shades", "washed-straight-jean"],
  },
  {
    slug: "track-side",
    title: "Track Side",
    collection: "Women",
    description: "The white sleeve stripes stand out against red. Keep the rest dark, from the beanie to the trousers.",
    imageAlt: "A red track jacket with white stripes, a black beanie and dark trousers.",
    productIds: ["track-jacket", "straight-trouser", "court-sneaker"],
  },
  {
    slug: "wrap-around",
    title: "Wrap Around",
    collection: "Men",
    description: "The white hood catches the light under dark wraparound frames. Wear the collar high.",
    imageAlt: "A close portrait of sculpted black sunglasses worn with a white hoodie.",
    productIds: ["wrap-shades", "heavy-hoodie", "field-watch"],
  },
  {
    slug: "stone-and-white",
    title: "Stone & White",
    collection: "Women",
    description: "A sleeveless white top lets the folds of the cargo trousers take up space. Match the shoes to the top.",
    imageAlt: "A fitted white tank with stone cargo trousers and white trainers.",
    productIds: ["stone-cargo", "rib-halter-top", "court-sneaker"],
  },
  {
    slug: "number-27",
    portrait: "/images/latest-drop/number-jersey.jpg",
    title: "Number 27",
    collection: "Men",
    description: "A close-cut jersey meets a wide trouser. Tuck the hem in to keep the contrast sharp.",
    imageAlt: "A navy number 27 jersey tucked into wide black trousers.",
    productIds: ["heavy-jersey-tee", "straight-trouser", "rope-chain"],
  },
  {
    slug: "high-summer",
    portrait: "/images/latest-drop/tinted-shades.jpg",
    title: "High Summer",
    collection: "Women",
    description: "Blue lenses pick up the tips of the shoes. Keep everything in between in shades of green.",
    imageAlt: "Tinted wraparound glasses with a lime knit, sage trousers and blue heels.",
    productIds: ["wrap-shades", "stone-cargo", "buckle-belt"],
  },
  {
    slug: "washed-indigo",
    portrait: "/images/latest-drop/washed-jeans.jpg",
    title: "Washed Indigo",
    collection: "Men",
    description: "The faded panels take centre stage under a black half-zip. Leave the denim long enough to break over the shoe.",
    imageAlt: "A black zip-neck sweater with faded blue jeans and dark trainers.",
    productIds: ["washed-straight-jean", "fleece-crew", "field-watch"],
  },
  {
    slug: "the-city-edit",
    portrait: "/images/latest-drop/charcoal-coat.jpg",
    title: "The City Edit",
    collection: "Women",
    description: "Belt the coat high and button the collar all the way up. A lighter grey at the ankle breaks up the charcoal.",
    imageAlt: "A belted charcoal overcoat layered over loose grey trousers.",
    productIds: ["charcoal-overcoat", "wrap-shades", "field-watch"],
  },
  {
    slug: "studio-day",
    portrait: "/images/latest-drop/layered-tee.jpg",
    title: "Studio Day",
    collection: "Men",
    description: "Let a white sleeve show beneath the black tee. A narrow belt pulls the loose layers together.",
    imageAlt: "A black tee layered over white sleeves with dark jeans and tan boots.",
    productIds: ["core-tee", "washed-black-jean", "buckle-belt"],
  },
  {
    slug: "after-hours",
    portrait: "/images/latest-drop/black-shell.jpg",
    title: "After Hours",
    collection: "Women",
    description: "A high collar frames the shades. White piping on the shell carries the stripes up from the track pants.",
    imageAlt: "A black shell with white piping, narrow sunglasses and striped track pants.",
    productIds: ["shell-jacket", "wrap-shades", "straight-trouser"],
  },
  {
    slug: "gallery-opening",
    portrait: "/images/latest-drop/black-trousers.jpg",
    title: "Gallery Opening",
    collection: "Men",
    description: "Keep the jacket short and the trousers full. A white sneaker echoes the jacket at the hem.",
    imageAlt: "A white track jacket with black panels and full-length black trousers.",
    productIds: ["straight-trouser", "tech-bomber", "field-watch"],
  },
  {
    slug: "off-duty",
    portrait: "/images/latest-drop/olive-cargo.jpg",
    title: "Off Duty",
    collection: "Women",
    description: "A fitted grey tee leaves room for the oversized pockets and low waist of an olive cargo.",
    imageAlt: "A grey fitted tee with olive cargo trousers outside a shop.",
    productIds: ["stone-cargo", "rope-chain", "buckle-belt"],
  },
  {
    slug: "weekend-uniform",
    portrait: "/images/latest-drop/raglan-sweatshirt.jpg",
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
  return { ...look, items, image: look.portrait ?? primaryImage(items[0]), number: String(index + 1).padStart(2, "0") };
});

export const lookBySlug = (slug: string) => looks.find((look) => look.slug === slug);
