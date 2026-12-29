export type CampaignTheme = "cobalt" | "tomato" | "lilac" | "butter";

export type Campaign = {
  slug: string;
  theme: CampaignTheme;
  collectionNumber: string;
  headline: string;
  copy: string;
  image: string;
  imageAlt: string;
};

export const campaignOfTheMonth: Campaign = {
  slug: "the-cobalt-hour",
  theme: "tomato",
  collectionNumber: "03",
  headline: "The Cobalt Hour",
  copy: "Eleven pieces built around one electric blue. Oversized puffers, clean white layers, all of it shot on a single afternoon.",
  image: "/images/editorial/campaign-cobalt-hour.webp",
  imageAlt: "A model in sunglasses, gold chains and a cobalt puffer over a cream top",
};
