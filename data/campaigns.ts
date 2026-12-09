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
  image: "/images/campaign.webp",
  imageAlt: "A model with crossed arms in an oversized cobalt blue puffer jacket over a white tee",
};
