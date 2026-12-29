import { Lookbook } from "@/components/looks/lookbook";
import { looks } from "@/data/looks";

export const metadata = {
  title: "Looks | OFFRACK",
  description: "Browse OFFRACK outfits for men and women. Shop the featured pieces and our styling picks.",
};

export default function LooksPage() {
  return (
    <main className="paper-grain flex-1">
      <Lookbook looks={looks.map(({ slug, title, collection, imageAlt, image, objectPosition, number }) => ({
        slug, title, collection, imageAlt, image, objectPosition, number,
      }))} />
    </main>
  );
}
