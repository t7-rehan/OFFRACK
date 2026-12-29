import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { LookPieces } from "@/components/looks/look-shop-all-button";
import { lookBySlug, looks } from "@/data/looks";

export function generateStaticParams() {
  return looks.map((l) => ({ slug: l.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const look = lookBySlug(slug);
  if (!look) return {};
  return {
    title: `${look.title} · Look ${look.number} | OFFRACK`,
    description: look.description,
  };
}

export default async function LookDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const look = lookBySlug(slug);
  if (!look) notFound();

  const next = looks[(looks.indexOf(look) + 1) % looks.length];

  return (
    <main className="paper-grain flex-1">
      <div className="container-x pb-14 md:pb-24">
        <nav aria-label="Look navigation" className="flex items-center justify-between py-2 text-sm font-medium md:py-5">
          <Link href="/looks" className="inline-flex h-11 items-center gap-2 hover:text-cobalt">
            <ArrowLeft size={17} aria-hidden="true" /> All looks
          </Link>
          <Link href={`/looks/${next.slug}`} className="inline-flex h-11 items-center gap-2 hover:text-cobalt">
            Next look <ArrowRight size={17} aria-hidden="true" />
          </Link>
        </nav>
        <div className="grid items-start gap-7 md:grid-cols-2 md:gap-10 xl:gap-20">
          <div className="relative aspect-[2/3] md:aspect-[3/4] overflow-hidden rounded-3xl bg-cloud md:sticky md:top-28">
            <Image src={look.image} alt={look.imageAlt} style={{ objectPosition: look.objectPosition }} fill loading="eager"
              sizes="(min-width: 1440px) 632px, (min-width: 768px) 46vw, 100vw"
              className="object-contain md:object-cover md:object-[50%_30%]" />
          </div>
          <section className="my-auto min-w-0 md:py-4">
            <p className="font-display text-sm font-bold tracking-widest text-cobalt uppercase">Look {look.number}</p>
            <h1 className="text-display-l mt-2">{look.title}</h1>
            <p className="mt-4 max-w-lg text-pretty text-muted">{look.description}</p>
            <LookPieces key={slug} stylingOnly={Boolean(look.portrait)} lookTitle={look.title} items={look.items} />
          </section>
        </div>
      </div>
    </main>
  );
}
