export type MaterialId = "cotton" | "denim" | "knit" | "canvas" | "leather" | "suede" | "nylon";

export type Material = {
  id: MaterialId;
  name: string;
  image: string;
  alt: string;
};

export const materials: Record<MaterialId, Material> = {
  cotton: {
    id: "cotton",
    name: "Cotton",
    image: "/materials/cotton.webp",
    alt: "Close-up of off-white cotton jersey",
  },
  denim: {
    id: "denim",
    name: "Denim",
    image: "/materials/denim.webp",
    alt: "Close-up of indigo twill denim",
  },
  knit: {
    id: "knit",
    name: "Knit",
    image: "/materials/knit.webp",
    alt: "Close-up of heather grey rib knit",
  },
  canvas: {
    id: "canvas",
    name: "Canvas",
    image: "/materials/canvas.webp",
    alt: "Close-up of natural cotton canvas",
  },
  leather: {
    id: "leather",
    name: "Leather",
    image: "/materials/leather.webp",
    alt: "Close-up of black pebbled leather",
  },
  suede: {
    id: "suede",
    name: "Suede",
    image: "/materials/suede.webp",
    alt: "Close-up of tan suede",
  },
  nylon: {
    id: "nylon",
    name: "Nylon",
    image: "/materials/nylon.webp",
    alt: "Close-up of cobalt ripstop nylon",
  },
};
