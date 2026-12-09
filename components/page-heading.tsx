import Image from "next/image";
import type { ReactNode } from "react";

type PageHeadingProps = {
  title: string;
  eyebrow?: string;
  description?: string;
  image?: string;
  imageAlt?: string;
  objectPosition?: string;
  children?: ReactNode;
};

export function PageHeading({
  title,
  eyebrow,
  description,
  image,
  imageAlt = "",
  objectPosition = "50% 35%",
  children,
}: PageHeadingProps) {
  return (
    <section className="border-b border-hairline bg-paper py-10 md:py-14">
      <div className="container-x">
        <div className={image ? "grid items-end gap-8 lg:grid-cols-12" : ""}>
          <div className={image ? "lg:col-span-7" : "max-w-3xl"}>
            {eyebrow && (
              <p className="text-xs font-semibold tracking-[0.14em] text-muted uppercase">{eyebrow}</p>
            )}
            <h1 className="text-display-xl mt-2 text-balance">{title}</h1>
            {description && <p className="text-body-l mt-4 max-w-xl text-pretty text-muted">{description}</p>}
            {children && <div className="mt-6">{children}</div>}
          </div>

          {image && (
            <div className="lg:col-span-5">
              <div className="relative aspect-[16/10] overflow-hidden rounded-3xl bg-sand">
                <Image
                  src={image}
                  alt={imageAlt}
                  fill
                  sizes="(min-width: 1024px) 40vw, 100vw"
                  className="object-cover"
                  style={{ objectPosition }}
                />
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
