import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export function PointOfView() {
  return (
    <section id="point-of-view" aria-labelledby="pov-heading" className="section-y overflow-hidden bg-cloud">
      <div className="container-x grid items-start gap-12 lg:grid-cols-12 lg:gap-10">
        <div className="flex flex-col gap-10 lg:col-span-7 lg:gap-14 lg:pt-6">
          <p className="text-sm font-medium tracking-[0.14em] uppercase">Our point of view</p>

          <h2 id="pov-heading" className="text-display-xl text-balance">
            Beyond the Ordinary.{" "}
            <span className="text-editorial block text-[1.15em] font-medium text-cobalt">
              Outside the Rack.
            </span>
          </h2>

          <div className="flex max-w-xl flex-col gap-6">
            <p className="text-body-l text-pretty">
              OFFRACK is a magazine that sells what it photographs. We make fewer pieces, in stronger ideas, and
              style every one of them before it ships, so what you see is how it was meant to be worn.
            </p>
            <Link
              href="/about"
              className="inline-flex h-12 w-fit items-center gap-2 rounded-full bg-foreground px-6 text-sm font-medium text-background transition-colors hover:bg-foreground/85"
            >
              Our Story <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </div>
        </div>

        <div className="relative lg:col-span-5 lg:mt-20">
          <div className="relative aspect-[4/5] overflow-hidden rounded-3xl bg-sand">
            <Image
              src="/images/pov.webp"
              alt="A model in a long charcoal coat and wide trousers walking through a concrete underpass"
              fill
              sizes="(min-width: 1024px) 38vw, 100vw"
              className="object-cover"
            />
          </div>
          <p className="text-editorial absolute -bottom-5 left-5 rounded-full bg-paper px-5 py-2 text-xl text-foreground shadow-sm md:left-8 md:text-2xl">
            Made for the ones who never fit the rack.
          </p>
        </div>
      </div>
    </section>
  );
}
