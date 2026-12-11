import { Hero } from "@/components/hero";
import { Categories } from "@/components/home/categories";
import { PointOfView } from "@/components/home/point-of-view";
import { TryTheLook } from "@/components/home/try-the-look";
import { LatestDrop } from "@/components/home/latest-drop";
import { Campaign } from "@/components/home/campaign";
import { MaterialStrip } from "@/components/ui/material";

export default function HomePage() {
  return (
    <main className="paper-grain flex-1">
      <Hero />
      <MaterialStrip material="cotton" />
      <Categories />
      <PointOfView />
      <MaterialStrip material="canvas" />
      <TryTheLook />
      <MaterialStrip material="denim" />
      <LatestDrop />
      <MaterialStrip material="suede" />
      <Campaign />
    </main>
  );
}
