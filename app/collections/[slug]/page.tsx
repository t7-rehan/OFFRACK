import Image from "next/image";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { ProductGrid } from "@/components/product-grid";
import { campaignOfTheMonth } from "@/data/campaigns";
import { products } from "@/data/products";

export function generateStaticParams() {
  return [{ slug: campaignOfTheMonth.slug }];
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  if (slug !== campaignOfTheMonth.slug) return {};
  return {
    title: `${campaignOfTheMonth.headline} | OFFRACK`,
    description: campaignOfTheMonth.copy,
  };
}

export default async function CollectionPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  if (slug !== campaignOfTheMonth.slug) notFound();

  const campaign = campaignOfTheMonth;
  const collectionProducts = products.filter(
    (p) => p.tags.includes("cobalt") || p.tags.includes("campaign") || p.isNew,
  ).slice(0, 12);

  return (
    <main className="paper-grain flex-1">
      <div className="container-x pt-6">
        <Breadcrumbs
          items={[
            { label: "Home", href: "/" },
            { label: "Shop", href: "/shop" },
            { label: campaign.headline },
          ]}
        />
      </div>

      <section className="container-x py-10 md:py-14">
        <div className="grid items-center gap-8 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <span className="inline-block rounded-full bg-butter px-3.5 py-1 text-xs font-semibold tracking-[0.14em] uppercase">
              Collection {campaign.collectionNumber}
            </span>
            <h1 className="text-display-xl mt-4">{campaign.headline}</h1>
            <p className="text-body-l mt-4 max-w-lg text-pretty text-muted">{campaign.copy}</p>
          </div>
          <div className="lg:col-span-6">
            <div className="relative aspect-[2/3] md:aspect-[16/11] overflow-hidden rounded-3xl bg-sand">
              <Image
                src={campaign.image}
                alt={campaign.imageAlt}
                fill
                priority
                sizes="(min-width: 1024px) 46vw, 100vw"
                className="object-contain md:object-cover object-top"
              />
            </div>
          </div>
        </div>

        <div className="mt-16 border-t border-hairline pt-12">
          <h2 className="text-display-m mb-8">From the collection</h2>
          <ProductGrid products={collectionProducts} />
        </div>
      </section>
    </main>
  );
}
