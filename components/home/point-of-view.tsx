import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export function PointOfView() {
  return (
    <section id="point-of-view" aria-labelledby="pov-heading" className="bg-cloud">
      <div className="mx-auto grid max-w-[1600px] md:grid-cols-[45%_1fr]">
        <div className="relative aspect-[5/4] bg-sand md:aspect-auto md:min-h-[min(50vw,760px)]">
          <Image
            src="/images/women-category.jpg"
            alt="A model in a grey checked suit and black boots photographed from below against city towers"
            fill
            sizes="(min-width: 1600px) 720px, (min-width: 768px) 45vw, 100vw"
            className="object-cover object-[50%_22%]"
          />
        </div>
        <div className="flex flex-col items-start justify-center px-5 py-10 text-left md:px-[5vw] md:py-14 xl:px-20">
          <p className="border-b border-foreground pb-1 text-xs font-medium tracking-[0.14em] uppercase">
            Our point of view
          </p>
          <h2 id="pov-heading" className="mt-8 font-display text-[clamp(2.65rem,11vw,5.5rem)] leading-[0.97] font-bold tracking-[-0.055em] md:text-[min(5.7vw,5.75rem)]">
            Beyond the<br />Ordinary.{" "}
            <span className="text-editorial mt-1 block text-[1.04em] tracking-[-0.045em] text-cobalt">
              Outside the Rack.
            </span>
          </h2>
          <p className="mt-7 max-w-[45ch] text-base leading-relaxed text-pretty lg:text-lg">
            OFFRACK is a magazine that sells what it photographs. We make fewer pieces, in stronger ideas, and
            style every one of them before it ships, so what you see is how it was meant to be worn.
          </p>
          <Link href="/about" className="link-underline mt-6 inline-flex min-h-11 items-center gap-3 font-medium">
            Our Story <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
