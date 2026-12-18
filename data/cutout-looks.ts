type CutoutPin = {
  name: string;
  x: number;
  y: number;
  similarProductId?: string;
};

export type CutoutLook = {
  slug: string;
  title: string;
  description: string;
  width: number;
  height: number;
  pins: CutoutPin[];
};

export const cutoutLooks: Record<"Men" | "Women", CutoutLook[]> = {
  Men: [
    {
      slug: "double-denim", title: "Double Denim", width: 341, height: 916,
      description: "A blue denim jacket and matching wide jeans with a shirt and tie.",
      pins: [
        { name: "Blue denim jacket", x: 34, y: 30, similarProductId: "denim-set" },
        { name: "Wide-leg blue jeans", x: 64, y: 66, similarProductId: "washed-straight-jean" },
      ],
    },
    {
      slug: "white-tee", title: "Weekend Uniform", width: 311, height: 1011,
      description: "A white T-shirt, faded blue jeans and a cap.",
      pins: [
        { name: "White crewneck tee", x: 48, y: 29, similarProductId: "heavy-jersey-tee" },
        { name: "Faded blue jeans", x: 62, y: 67, similarProductId: "washed-straight-jean" },
      ],
    },
    {
      slug: "track-day", title: "Track Day", width: 321, height: 991,
      description: "A striped sports shirt with loose grey trousers and white sneakers.",
      pins: [
        { name: "Striped football jersey", x: 48, y: 28 },
        { name: "Wide grey trousers", x: 63, y: 65, similarProductId: "straight-trouser" },
        { name: "White sneakers", x: 65, y: 95, similarProductId: "court-sneaker" },
      ],
    },
    {
      slug: "charcoal-layers", title: "After Class", width: 399, height: 1230,
      description: "A charcoal crewneck over a white collar with washed black jeans.",
      pins: [
        { name: "Charcoal crewneck", x: 49, y: 29, similarProductId: "loopback-sweatshirt" },
        { name: "Washed black jeans", x: 67, y: 65, similarProductId: "washed-black-jean" },
      ],
    },
  ],
  Women: [
    {
      slug: "graphic-denim", title: "Off Duty", width: 377, height: 1027,
      description: "A white graphic top with faded baggy jeans and white sneakers.",
      pins: [
        { name: "Cropped graphic top", x: 56, y: 25, similarProductId: "boxy-graphic-tee-w" },
        { name: "Faded baggy jeans", x: 36, y: 64, similarProductId: "indigo-straight-jean" },
      ],
    },
    {
      slug: "grey-studio", title: "Studio Grey", width: 388, height: 1209,
      description: "A grey knit vest with wide pleated charcoal trousers.",
      pins: [
        { name: "Grey knit vest", x: 58, y: 28 },
        { name: "Pleated charcoal trousers", x: 67, y: 65, similarProductId: "straight-trouser" },
      ],
    },
    {
      slug: "black-layers", title: "City Layers", width: 321, height: 1156,
      description: "A black zip hoodie over a white tee and black wide-leg pants.",
      pins: [
        { name: "Black zip hoodie", x: 20, y: 26, similarProductId: "zip-hoodie" },
        { name: "Black trousers", x: 62, y: 68, similarProductId: "straight-trouser" },
      ],
    },
    {
      slug: "pink-shirt", title: "Club Tie", width: 434, height: 1250,
      description: "A pink shirt and striped tie with brown cargo trousers.",
      pins: [
        { name: "Pink striped shirt", x: 66, y: 28, similarProductId: "poplin-camp-shirt" },
        { name: "Brown cargo trousers", x: 65, y: 66, similarProductId: "stone-cargo" },
      ],
    },
    {
      slug: "bermuda-shorts", title: "Long Weekend", width: 502, height: 1250,
      description: "A white blouse and black tie with long dark shorts and a shoulder bag.",
      pins: [
        { name: "White tie-front blouse", x: 65, y: 29, similarProductId: "poplin-camp-shirt" },
        { name: "Olive shoulder bag", x: 15, y: 47, similarProductId: "night-bag" },
        { name: "Long denim shorts", x: 63, y: 60 },
      ],
    },
  ],
};
