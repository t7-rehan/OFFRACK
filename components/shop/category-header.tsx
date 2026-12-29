import Image from "next/image";
import Link from "next/link";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { MaterialStrip } from "@/components/ui/material";
import type { ShopCategory } from "@/data/categories";

type CategoryHeaderProps = {
  category: ShopCategory;
  productCount: number;
};

const features = {
  men: [
    { src: "/images/editorial/denim-overshirt.webp", alt: "Washed denim with a shirt and tie" },
    { src: "/images/editorial/washed-straight-jean.webp", alt: "Faded blue jeans and dark layers" },
    { src: "/images/editorial/loopback-sweatshirt.webp", alt: "A pale sweatshirt worn with grey trousers by the lake" },
  ],
  unisex: [
    { src: "/images/collection/plaid-denim.jpg", alt: "Wide jeans with red tartan panels" },
    { src: "/images/editorial/unisex-category-duo.webp", alt: "Two models in layered black outfits" },
    { src: "/images/collection/web-denim.jpg", alt: "Washed denim with a spiderweb print", contain: true },
  ],
};

function CollectionStrip({ segment }: { segment: keyof typeof features }) {
  return (
    <div className="grid grid-cols-3 gap-1 md:mt-8 md:gap-4">
      {features[segment].map((photo) => (
        <div key={photo.src} className="relative aspect-[3/4] w-full overflow-hidden rounded-lg bg-sand md:rounded-3xl">
          <Image
            src={photo.src}
            alt={photo.alt}
            fill
            sizes="(min-width: 1440px) 438px, (min-width: 768px) 32vw, 15vw"
            className={"contain" in photo && photo.contain ? "bg-white object-contain" : "object-contain md:object-cover object-[50%_25%]"}
          />
        </div>
      ))}
    </div>
  );
}

export function CategoryHeader({ category, productCount }: CategoryHeaderProps) {
  const chips = (
    <div className="shop-rail mt-3 flex flex-wrap gap-2 md:mt-6" aria-label={`${category.title} subcategories`}>
      <Link
        href={category.href}
        className="inline-flex h-9 items-center rounded-full border border-foreground bg-foreground px-4 text-xs font-medium text-background"
      >
        All {category.title}
      </Link>
      {category.subcategories.map((sub) => (
        <Link
          key={sub.slug}
          prefetch={false}
          href={`${category.href}/${sub.slug}`}
          className="inline-flex h-9 items-center rounded-full border border-hairline bg-paper px-4 text-xs font-medium transition-colors hover:border-foreground"
        >
          {sub.label}
        </Link>
      ))}
    </div>
  );

  const strip = category.id === "men" || category.id === "unisex";
  const shared = category.id === "unisex";
  return (
    <>
      <section className={`border-b border-hairline pt-4 pb-2 md:py-14 ${shared ? "bg-cloud" : "bg-paper"}`}>
        <div className="container-x">
          <Breadcrumbs className="hidden md:block" items={[{ label: "Home", href: "/" }, { label: "Shop", href: "/shop" }, { label: category.title }]} />
          <div className={`grid grid-cols-[1fr_auto] items-center gap-x-2 md:mt-6 md:gap-x-8 ${strip ? "md:block" : "md:grid-cols-12"}`}>
            <div className={strip ? "md:flex md:items-end md:justify-between md:gap-8" : "md:col-span-7 md:self-end"}>
              <div>
                <p className="hidden font-semibold tracking-[0.14em] text-muted uppercase md:block md:text-xs">
                  {shared && "Shared rack · "}{productCount} {productCount === 1 ? "piece" : "pieces"}
                </p>
                <p className="text-[10px] font-semibold tracking-[0.14em] text-muted uppercase md:hidden">{shared ? "Shared rack" : "Collection"}</p>
                <h1 className="text-display-xl mt-1 md:mt-2">{category.title}</h1>
              </div>
              <div className="hidden md:block">
                {shared && <p className="text-editorial mb-3 text-3xl">{category.blurb}.</p>}
                <p className={`text-body-l text-pretty text-muted ${strip ? "max-w-md" : "mt-4 max-w-xl"}`}>{category.description}</p>
              </div>
            </div>
            {category.id === "men" || category.id === "unisex" ? (
              <div className="w-[44vw] md:w-full"><CollectionStrip segment={category.id} /></div>
            ) : (
              <div className="relative aspect-[2/3] md:aspect-[4/5] w-14 overflow-hidden rounded-xl bg-sand md:col-span-5 md:row-span-2 md:max-h-[460px] md:w-full md:rounded-3xl">
                <Image src={category.image} alt={category.imageAlt} fill loading="eager"
                  sizes="(min-width: 768px) 38vw, 56px" className="object-contain md:object-cover"
                  style={{ objectPosition: category.objectPosition }} />
              </div>
            )}
            <div className="col-span-full md:col-span-7 md:self-start">{chips}</div>
          </div>
        </div>
      </section>
      {category.id === "accessories" && <MaterialStrip material={category.material} />}
    </>
  );
}
