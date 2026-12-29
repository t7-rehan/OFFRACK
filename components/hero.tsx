import Image, { getImageProps } from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { HeroTypewriter } from "@/components/hero-typewriter";
import { shopCategories } from "@/data/categories";

export function Hero() {
  const { props: wide } = getImageProps({
    src: "/images/editorial/hero-group-car-alt.webp", alt: "", fill: true, sizes: "max(62vw, 135svh)",
  });
  return (
    <section aria-labelledby="hero-heading" className="relative overflow-hidden">
      <nav aria-label="Shop departments" className="scrollbar-none flex items-center justify-between gap-3 overflow-x-auto bg-paper px-4 text-[12px] min-[360px]:text-[13px] font-medium whitespace-nowrap md:hidden">
        <Link className="flex h-11 items-center" href="/new-in">New In</Link>
        {shopCategories.map(({ href, title }) => (
          <Link key={href} className="flex h-11 items-center" href={href}>{title}</Link>
        ))}
      </nav>
      <div className="relative mx-auto flex max-w-[1600px] flex-col-reverse bg-paper md:block md:min-h-[calc(100svh-5.5rem)] md:bg-background">
        <div className="relative z-10 w-full px-5 pt-5 pb-7 text-foreground md:flex md:min-h-[inherit] md:w-[38%] md:flex-col md:justify-end md:bg-none md:px-8 md:pt-0 md:pb-20 md:text-foreground lg:pl-12">
          <p className="mb-3 flex items-center gap-2 text-[11px] font-semibold tracking-[0.16em] uppercase md:hidden">
            <span className="h-px w-7 bg-butter" /> The Spring Drop
          </p>
          <h1 id="hero-heading" className="text-display-hero">
            <span className="reveal block max-md:text-[clamp(2.75rem,13vw,4rem)] max-md:leading-[0.96]" style={{ "--d": "100ms" } as React.CSSProperties}>
              Beyond the
            </span>
            <span className="reveal block max-md:text-[clamp(2.75rem,13vw,4rem)] max-md:leading-[0.96]" style={{ "--d": "200ms" } as React.CSSProperties}>
              Ordinary.
            </span>
            <span className="reveal hidden md:block" style={{ "--d": "240ms" } as React.CSSProperties}>
              <HeroTypewriter />
            </span>
          </h1>

          <div
            className="reveal mt-5 flex max-w-sm flex-col items-start gap-5 md:mt-12"
            style={{ "--d": "200ms" } as React.CSSProperties}
          >
            <p className="text-body-l hidden text-pretty md:block">
              Small runs, loud ideas and clothes with a point of view. Shot, styled and sold by one team.
            </p>
            <Link
              href="/new-in"
              className="link-underline group inline-flex min-h-12 items-center gap-4 text-sm font-semibold text-foreground max-md:rounded-full max-md:bg-butter max-md:px-6 md:gap-2 md:text-[15px] md:font-medium"
            >
              Shop New In
              <ArrowRight
                className="size-4 transition-transform group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>
          </div>
        </div>

        <div
          className="reveal-wipe relative aspect-[3/2] w-full overflow-hidden bg-cloud md:absolute md:inset-y-0 md:right-0 md:aspect-auto md:w-[62%]"
          style={{ "--d": "0ms" } as React.CSSProperties}
        >
          <picture>
            <source media="(min-width: 768px)" srcSet={wide.srcSet} sizes={wide.sizes} />
            <Image
              src="/images/editorial/hero-group-car.webp"
              alt="Two friends in white shirts sitting on a parked car outside a brick building"
              fill
              fetchPriority="high"
              loading="eager"
              sizes="100vw"
              className="object-contain md:object-cover"
            />
          </picture>
          <p className="text-editorial absolute right-12 bottom-8 hidden rounded-full bg-paper px-5 py-2 text-2xl text-foreground md:block">
            The Spring Drop
          </p>
        </div>
      </div>
    </section>
  );
}
