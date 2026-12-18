import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { HeroTypewriter } from "@/components/hero-typewriter";

export function Hero() {
  return (
    <section aria-labelledby="hero-heading" className="relative overflow-hidden">
      <div className="relative mx-auto max-w-[1600px] md:min-h-[calc(100svh-5.5rem)]">
        <div className="relative z-10 px-5 pt-8 md:flex md:min-h-[inherit] md:w-[38%] md:flex-col md:justify-end md:px-8 md:pt-0 md:pb-20 lg:pl-12">
          <h1 id="hero-heading" className="text-display-hero">
            <span className="reveal block" style={{ "--d": "100ms" } as React.CSSProperties}>
              Beyond the
            </span>
            <span className="reveal block" style={{ "--d": "200ms" } as React.CSSProperties}>
              Ordinary.
            </span>
            <span className="reveal block" style={{ "--d": "360ms" } as React.CSSProperties}>
              <HeroTypewriter />
            </span>
          </h1>

          <div
            className="reveal mt-10 flex max-w-sm flex-col items-start gap-5 md:mt-12"
            style={{ "--d": "600ms" } as React.CSSProperties}
          >
            <p className="text-body-l text-pretty">
              Small runs, loud ideas and clothes with a point of view. Shot, styled and sold by one team.
            </p>
            <Link
              href="/#new-in"
              className="link-underline group inline-flex min-h-11 items-center gap-2 text-[15px] font-medium"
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
          className="reveal-wipe relative mt-10 ml-auto aspect-[4/5] w-[88%] bg-cloud md:absolute md:inset-y-0 md:right-0 md:mt-0 md:aspect-auto md:w-[62%]"
          style={{ "--d": "150ms" } as React.CSSProperties}
        >
          <Image
            src="/images/main-section.png"
            alt="Four models in layered streetwear posing beside a yellow car under a blue sky"
            fill
            preload
            sizes="(min-width: 768px) 62vw, 88vw"
            className="object-cover object-[50%_40%]"
          />
          <p className="text-editorial absolute right-4 bottom-4 rounded-full bg-paper px-5 py-2 text-xl text-foreground md:right-12 md:bottom-8 md:text-2xl">
            The Spring Drop
          </p>
        </div>
      </div>
    </section>
  );
}
