import type { LookPin } from "./looks";

export type CutoutLook = {
  slug: string;
  title: string;
  description: string;
  width: number;
  height: number;
  pins: LookPin[];
};

export const cutoutLooks: Record<"Men" | "Women", CutoutLook[]> = {
  Men: [
    {
      slug: "double-denim", title: "Double Denim", width: 341, height: 916,
      description: "A blue denim jacket and matching wide jeans with a shirt and tie.",
      pins: [{ productId: "denim-set", x: 48, y: 30 }, { productId: "washed-straight-jean", x: 58, y: 66 }],
    },
    {
      slug: "white-tee", title: "Weekend Uniform", width: 311, height: 1011,
      description: "A white T-shirt, faded blue jeans and a cap.",
      pins: [{ productId: "heavy-jersey-tee", x: 48, y: 29 }, { productId: "washed-straight-jean", x: 55, y: 67 }],
    },
    {
      slug: "track-day", title: "Track Day", width: 321, height: 991,
      description: "A striped sports shirt with loose grey trousers and white sneakers.",
      pins: [{ productId: "straight-trouser", x: 52, y: 62 }, { productId: "court-sneaker", x: 70, y: 96 }],
    },
    {
      slug: "charcoal-layers", title: "After Class", width: 399, height: 1230,
      description: "A charcoal crewneck over a white collar with washed black jeans.",
      pins: [{ productId: "loopback-sweatshirt", x: 49, y: 29 }, { productId: "washed-black-jean", x: 56, y: 65 }],
    },
  ],
  Women: [
    {
      slug: "graphic-denim", title: "Off Duty", width: 377, height: 1027,
      description: "A white graphic top with faded baggy jeans and white sneakers.",
      pins: [{ productId: "boxy-graphic-tee-w", x: 56, y: 25 }, { productId: "indigo-straight-jean", x: 46, y: 64 }],
    },
    {
      slug: "grey-studio", title: "Studio Grey", width: 388, height: 1209,
      description: "A sleeveless grey top tucked into wide charcoal trousers.",
      pins: [{ productId: "rib-halter-top", x: 58, y: 28 }, { productId: "straight-trouser", x: 62, y: 65 }],
    },
    {
      slug: "black-layers", title: "City Layers", width: 321, height: 1156,
      description: "A black cardigan over a white tee and black wide-leg pants.",
      pins: [{ productId: "marled-cardigan", x: 30, y: 26 }, { productId: "straight-trouser", x: 55, y: 68 }],
    },
    {
      slug: "pink-shirt", title: "Club Tie", width: 434, height: 1250,
      description: "A pink shirt and striped tie with brown cargo trousers.",
      pins: [{ productId: "poplin-camp-shirt", x: 58, y: 28 }, { productId: "stone-cargo", x: 56, y: 66 }],
    },
    {
      slug: "bermuda-shorts", title: "Long Weekend", width: 502, height: 1250,
      description: "A white blouse and black tie with long dark shorts and a shoulder bag.",
      pins: [{ productId: "poplin-camp-shirt", x: 65, y: 29 }, { productId: "night-bag", x: 16, y: 47 }],
    },
  ],
};
