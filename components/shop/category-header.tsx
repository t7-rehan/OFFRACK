import Image from "next/image";
import Link from "next/link";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { MaterialStrip } from "@/components/ui/material";
import type { ShopCategory } from "@/data/categories";

type CategoryHeaderProps = {
  category: ShopCategory;
  productCount: number;
};

export function CategoryHeader({ category, productCount }: CategoryHeaderProps) {
  const chips = (
    <div className="mt-6 flex flex-wrap gap-2" aria-label={`${category.title} subcategories`}>
      <Link
        href={category.href}
        className="inline-flex h-9 items-center rounded-full border border-foreground bg-foreground px-4 text-xs font-medium text-background"
      >
        All {category.title}
      </Link>
      {category.subcategories.map((sub) => (
        <Link
          key={sub.slug}
          href={`${category.href}/${sub.slug}`}
          className="inline-flex h-9 items-center rounded-full border border-hairline bg-paper px-4 text-xs font-medium transition-colors hover:border-foreground"
        >
          {sub.label}
        </Link>
      ))}
    </div>
  );

  if (category.id === "women") {
    return (
      <section className="border-b border-hairline bg-paper py-10 md:py-14">
        <div className="container-x">
          <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Shop", href: "/shop" }, { label: category.title }]} />
          <div className="mt-6 grid items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="text-xs font-semibold tracking-[0.14em] text-muted uppercase">
                {productCount} {productCount === 1 ? "piece" : "pieces"}
              </p>
              <h1 className="text-display-xl mt-2">{category.title}</h1>
              <p className="text-body-l mt-4 max-w-xl text-pretty text-muted">{category.description}</p>
              {chips}
            </div>
            <div className="lg:col-span-5">
              <div className="relative aspect-[4/5] max-h-[460px] w-full overflow-hidden rounded-3xl bg-sand">
                <Image
                  src={category.image}
                  alt={category.imageAlt}
                  fill
                  priority
                  sizes="(min-width: 1024px) 38vw, 100vw"
                  className="object-cover"
                  style={{ objectPosition: category.objectPosition }}
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    );
  }

  if (category.id === "men") {
    return (
      <section className="border-b border-hairline bg-paper py-10 md:py-14">
        <div className="container-x">
          <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Shop", href: "/shop" }, { label: category.title }]} />
          <div className="mt-6 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-semibold tracking-[0.14em] text-muted uppercase">
                {productCount} {productCount === 1 ? "piece" : "pieces"}
              </p>
              <h1 className="text-display-xl mt-2">{category.title}</h1>
            </div>
            <p className="text-body-l max-w-md text-pretty text-muted">{category.description}</p>
          </div>
          <div className="relative mt-8 aspect-[16/7] overflow-hidden rounded-3xl bg-sand">
            <Image
              src={category.image}
              alt={category.imageAlt}
              fill
              priority
              sizes="100vw"
              className="object-cover"
              style={{ objectPosition: category.objectPosition }}
            />
          </div>
          {chips}
        </div>
      </section>
    );
  }

  if (category.id === "unisex") {
    return (
      <section className="border-b border-hairline bg-cloud py-10 md:py-14">
        <div className="container-x">
          <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Shop", href: "/shop" }, { label: category.title }]} />
          <div className="mt-6 grid items-end gap-8 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <p className="text-xs font-semibold tracking-[0.14em] text-muted uppercase">
                Shared rack · {productCount} {productCount === 1 ? "piece" : "pieces"}
              </p>
              <h1 className="text-display-xl mt-2">{category.title}</h1>
            </div>
            <div className="lg:col-span-6">
              <p className="text-editorial text-2xl text-foreground md:text-3xl">{category.blurb}.</p>
              <p className="text-body-l mt-3 max-w-lg text-pretty text-muted">{category.description}</p>
            </div>
          </div>
          {chips}
        </div>
      </section>
    );
  }

  return (
    <>
      <section className="border-b border-hairline bg-paper py-10 md:py-14">
        <div className="container-x">
          <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Shop", href: "/shop" }, { label: category.title }]} />
          <div className="mt-6 max-w-3xl">
            <p className="text-xs font-semibold tracking-[0.14em] text-muted uppercase">
              {productCount} {productCount === 1 ? "piece" : "pieces"}
            </p>
            <h1 className="text-display-xl mt-2">{category.title}</h1>
            <p className="text-body-l mt-4 max-w-xl text-pretty text-muted">{category.description}</p>
            {chips}
          </div>
        </div>
      </section>
      <MaterialStrip material={category.material} />
    </>
  );
}
