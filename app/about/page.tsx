import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Breadcrumbs } from "@/components/breadcrumbs";

export const metadata = {
  title: "Our Story | OFFRACK",
  description: "Beyond the Ordinary. Outside the Rack. The editorial point of view behind OFFRACK.",
};

const values = [
  {
    number: "01",
    title: "Smaller runs, stronger ideas",
    copy: "We release tight edits instead of endless seasonal clutter. Every silhouette earns its place on the rail.",
  },
  {
    number: "02",
    title: "Styled before it ships",
    copy: "OFFRACK is built like a magazine first—we photograph, proportion, and pair every piece so you see how it moves.",
  },
  {
    number: "03",
    title: "Shared proportions",
    copy: "Gender labels are a starting point, never a wall. Cuts are boxy, drape-led, and made to be borrowed.",
  },
];

export default function AboutPage() {
  return (
    <main className="paper-grain flex-1">
      <div className="container-x pt-6">
        <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "About" }]} />
      </div>

      <section className="border-b border-hairline bg-paper py-12 md:py-18">
        <div className="container-x grid items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="text-xs font-semibold tracking-[0.14em] text-muted uppercase">Editorial Brand Story</p>
            <h1 className="text-display-xl mt-3 text-balance">
              Beyond the Ordinary.{" "}
              <span className="block text-cobalt">
                Outside the Rack.
              </span>
            </h1>
            <p className="text-body-l mt-6 max-w-xl text-pretty text-muted">
              OFFRACK is a fashion publication that sells what it photographs. Born from the friction between loud street
              silhouettes and quiet editorial restraint, we make garments for people who dress with a point of view.
            </p>
          </div>

          <div className="lg:col-span-5">
            <div className="relative aspect-[2/3] md:aspect-[4/5] overflow-hidden rounded-3xl bg-sand">
              <Image
                src="/images/editorial/about-hero-overcoat.webp"
                alt="A long black overcoat worn with white trainers outside a concrete building"
                fill
                priority
                sizes="(min-width: 1024px) 40vw, 100vw"
                className="object-contain md:object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="section-y bg-cloud">
        <div className="container-x grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold tracking-[0.14em] text-muted uppercase">Philosophy &amp; Perspective</p>
            <h2 className="text-display-l mt-3 text-balance">
              Clothes with weight, colour with intent.
            </h2>
          </div>
          <div className="space-y-5 text-base leading-relaxed text-muted lg:col-span-7">
            <p>
              Most racks feel like an algorithm repeating itself. We started OFFRACK to slow the scroll down: fewer
              SKUs, heavier cottons, sharper outerwear, and one electric accent—Butter—used only where it matters.
            </p>
            <p>
              Our visual identity pairs stark monochrome typography with tactile fabric studies, raw concrete backdrops,
              and our triceratops mascot—a reminder that stubbornness is a good trait in a world of disposable trends.
            </p>
          </div>
        </div>
      </section>

      <section className="section-y bg-paper">
        <div className="container-x">
          <p className="text-xs font-semibold tracking-[0.14em] text-muted uppercase">Values</p>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {values.map((v) => (
              <div key={v.number} className="rounded-3xl border border-hairline bg-cloud p-7">
                <span className="inline-block rounded-full bg-butter px-3 py-1 text-xs font-semibold tabular-nums">
                  {v.number}
                </span>
                <h3 className="mt-5 text-lg font-medium">{v.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{v.copy}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-y border-t border-hairline bg-sand">
        <div className="container-x grid items-center gap-8 lg:grid-cols-12">
          <div className="grid grid-cols-2 gap-4 lg:col-span-6">
            <div className="relative aspect-[2/3] md:aspect-[4/5] overflow-hidden rounded-3xl bg-paper">
              <Image
                src="/images/editorial/about-closing-bomber.webp"
                alt="Black bomber jacket over a hoodie with black denim and a cap"
                fill
                sizes="(min-width: 1024px) 22vw, 45vw"
                className="object-contain md:object-cover object-top"
              />
            </div>
            <div className="relative mt-8 aspect-[2/3] md:aspect-[4/5] overflow-hidden rounded-3xl bg-paper">
              <Image
                src="/images/editorial/about-closing-bomber-alt.webp"
                alt="A black bomber jacket and faded grey jeans"
                fill
                sizes="(min-width: 1024px) 22vw, 45vw"
                className="object-contain md:object-cover"
              />
            </div>
          </div>

          <div className="lg:col-span-6 lg:pl-8">
            <p className="text-xs font-semibold tracking-[0.14em] text-muted uppercase">Closing Statement</p>
            <h2 className="text-display-l mt-3 text-balance">
              Made for the ones who never fit the rack.
            </h2>
            <p className="text-body-l mt-4 max-w-lg text-pretty text-muted">
              Explore the current drop, study the lookbook, and build a wardrobe that doesn&apos;t ask for permission.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link
                href="/shop"
                className="inline-flex h-12 items-center gap-2 rounded-full bg-foreground px-6 text-sm font-medium text-background transition-colors hover:bg-foreground/85"
              >
                Shop the rack <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
              <Link
                href="/looks"
                className="inline-flex h-12 items-center rounded-full border border-hairline bg-paper px-6 text-sm font-medium transition-colors hover:border-foreground"
              >
                View Looks
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
