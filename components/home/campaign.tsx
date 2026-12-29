import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { campaignOfTheMonth } from "@/data/campaigns";
import { MaterialBackdrop, MaterialSwatch } from "@/components/ui/material";

export function Campaign() {
  const campaign = campaignOfTheMonth;

  return (
    <section
      id="campaign"
      aria-labelledby="campaign-heading"
      className="relative overflow-hidden bg-sand"
    >
      <MaterialBackdrop material="nylon" />

      <div className="relative mx-auto grid max-w-[1600px] gap-3 p-3 md:gap-4 md:p-6 lg:grid-cols-2 lg:p-8">
        <div className="relative aspect-[2/3] md:aspect-[4/5] overflow-hidden rounded-3xl md:aspect-[5/4] lg:aspect-auto lg:min-h-[44rem]">
          <Image
            src={campaign.image}
            alt={campaign.imageAlt}
            fill
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="object-contain md:object-cover object-top"
          />
        </div>

        <div className="flex flex-col justify-center gap-4 rounded-3xl bg-background px-5 py-6 md:gap-6 text-foreground md:px-10 md:py-16 lg:px-14 xl:px-20">
          <p className="inline-flex w-fit items-center gap-3 rounded-full border border-foreground/20 py-1.5 pr-4 pl-1.5 text-xs font-semibold tracking-[0.14em] uppercase">
            <MaterialSwatch material="nylon" className="size-6" />
            Collection {campaign.collectionNumber}
          </p>
          <h2 id="campaign-heading" className="text-display-xl text-balance">
            {campaign.headline}
          </h2>
          <p className="text-body-l max-w-md text-pretty">{campaign.copy}</p>
          <Link
            href={`/collections/${campaign.slug}`}
            className="mt-2 inline-flex h-12 w-fit items-center gap-2 rounded-full bg-butter px-5 md:h-14 md:px-8 text-[15px] font-semibold text-foreground transition-transform hover:-translate-y-0.5"
          >
            Explore Collection <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
