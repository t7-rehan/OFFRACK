import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

type EditorialImageSectionProps = {
  eyebrow?: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  ctaLabel?: string;
  ctaHref?: string;
  reverse?: boolean;
};

export function EditorialImageSection({
  eyebrow,
  title,
  description,
  image,
  imageAlt,
  ctaLabel,
  ctaHref,
  reverse = false,
}: EditorialImageSectionProps) {
  return (
    <section className="section-y bg-cloud">
      <div className="container-x grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
        <div className={`lg:col-span-6 ${reverse ? "lg:order-2" : ""}`}>
          <div className="relative aspect-[4/5] overflow-hidden rounded-3xl bg-sand">
            <Image
              src={image}
              alt={imageAlt}
              fill
              sizes="(min-width: 1024px) 45vw, 100vw"
              className="object-cover"
            />
          </div>
        </div>
        <div className={`lg:col-span-6 ${reverse ? "lg:order-1" : ""}`}>
          {eyebrow && (
            <p className="text-xs font-semibold tracking-[0.14em] text-muted uppercase">{eyebrow}</p>
          )}
          <h2 className="text-display-l mt-3 text-balance">{title}</h2>
          <p className="text-body-l mt-4 max-w-lg text-pretty text-muted">{description}</p>
          {ctaLabel && ctaHref && (
            <Link
              href={ctaHref}
              className="mt-6 inline-flex h-12 items-center gap-2 rounded-full bg-foreground px-6 text-sm font-medium text-background transition-colors hover:bg-foreground/85"
            >
              {ctaLabel} <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          )}
        </div>
      </div>
    </section>
  );
}
