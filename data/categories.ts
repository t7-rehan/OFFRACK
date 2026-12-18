import type { MaterialId } from "@/data/materials";

export type ShopSegment = "women" | "men" | "unisex" | "accessories";

export type Subcategory = { slug: string; label: string };

export type ShopCategory = {
  id: ShopSegment;
  title: string;
  href: string;
  blurb: string;
  /** Editorial description used in page headers. */
  description: string;
  image: string;
  imageAlt: string;
  objectPosition: string;
  material: MaterialId;
  subcategories: Subcategory[];
};

const sub = (label: string, slug?: string): Subcategory => ({
  label,
  slug:
    slug ??
    label
      .toLowerCase()
      .replace(/&/g, "and")
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)/g, ""),
});

export const shopCategories: ShopCategory[] = [
  {
    id: "women",
    title: "Women",
    href: "/shop/women",
    blurb: "Dresses, knits, coats",
    description:
      "Shapes that move first and explain later. Sculpted dresses, long coats and soft knits, cut for people who dress for the street, not the rack.",
    image: "/images/women-category.jpg",
    imageAlt: "A model wearing a grey checked suit and tall black boots against the skyline",
    objectPosition: "50% 20%",
    material: "knit",
    subcategories: [
      sub("Tops"),
      sub("Shirts"),
      sub("T-shirts"),
      sub("Dresses"),
      sub("Jeans"),
      sub("Trousers"),
      sub("Skirts"),
      sub("Jackets"),
      sub("Co-ords"),
      sub("Knitwear"),
      sub("Outerwear"),
    ],
  },
  {
    id: "men",
    title: "Men",
    href: "/shop/men",
    blurb: "Overshirts, knits, outerwear",
    description:
      "Boxy overshirts, heavy knits and outerwear with some weight to it. Easy proportions, honest fabric, nothing that tries too hard.",
    image: "/images/latest-drop/number-jersey.jpg",
    imageAlt: "A model in a navy number 27 jersey and wide black trousers",
    objectPosition: "50% 20%",
    material: "denim",
    subcategories: [
      sub("T-shirts"),
      sub("Shirts"),
      sub("Polos"),
      sub("Jeans"),
      sub("Trousers"),
      sub("Shorts"),
      sub("Jackets"),
      sub("Hoodies"),
      sub("Sweatshirts"),
      sub("Knitwear"),
      sub("Outerwear"),
    ],
  },
  {
    id: "unisex",
    title: "Unisex",
    href: "/shop/unisex",
    blurb: "Shared wardrobes, no sizing rules",
    description:
      "One rack, no sides. Heavyweight basics, shells and footwear designed to be shared, sized to be argued over.",
    image: "/images/cat-unisex.jpg",
    imageAlt: "Two models wearing matching washed black denim jackets, graphic wide-leg jeans and black beanies against a white studio backdrop",
    objectPosition: "50% 20%",
    material: "cotton",
    subcategories: [
      sub("T-shirts"),
      sub("Hoodies"),
      sub("Sweatshirts"),
      sub("Jackets"),
      sub("Trousers"),
      sub("Jeans"),
      sub("Knitwear"),
      sub("Outerwear"),
      sub("Footwear"),
    ],
  },
  {
    id: "accessories",
    title: "Accessories",
    href: "/shop/accessories",
    blurb: "Bags, rings, belts, eyewear",
    description:
      "The small things that finish the picture. Leather, metal and wool, picked to be worn with everything and noticed on their own.",
    image: "/images/collection/sling-bag.jpg",
    imageAlt: "Cream crossbody bag with burgundy trim and strap",
    objectPosition: "50% 70%",
    material: "leather",
    subcategories: [
      sub("Watches"),
      sub("Belts"),
      sub("Jewellery"),
      sub("Necklaces and chains"),
      sub("Rings"),
      sub("Bracelets"),
      sub("Earrings"),
      sub("Headwear"),
      sub("Caps and beanies"),
      sub("Scarves and bandanas"),
      sub("Wallets and cardholders"),
      sub("Bags"),
      sub("Socks"),
      sub("Sunglasses"),
      sub("Keychains"),
      sub("Hair accessories"),
    ],
  },
];

export const shopCategoryById = (id: string) => shopCategories.find((c) => c.id === id);

export const subcategoryLabel = (segment: ShopSegment, slug: string) =>
  shopCategoryById(segment)?.subcategories.find((s) => s.slug === slug)?.label ?? slug;

/** Label for any subcategory slug, regardless of which segment it belongs to. */
export const anySubcategoryLabel = (slug: string) => {
  for (const category of shopCategories) {
    const match = category.subcategories.find((s) => s.slug === slug);
    if (match) return match.label;
  }
  return slug;
};
