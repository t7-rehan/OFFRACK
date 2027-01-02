import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { shopCategoryById } from "@/data/categories";
import { materials } from "@/data/materials";
import { MaterialSwatch } from "@/components/ui/material";

const tiles = [
  {
    id: "men",
    image: "/images/latest-drop/number-jersey.jpg",
    imageAlt: "A model in a navy number 27 jersey and wide black trousers",
    layout: "col-span-1 aspect-[2/3] md:col-span-4 md:col-start-1 md:row-span-2 md:row-start-1 md:aspect-auto",
  },
  {
    id: "women",
    layout: "col-span-1 aspect-[2/3] md:col-span-4 md:col-start-9 md:row-span-2 md:row-start-1 md:aspect-auto",
  },
  {
    id: "unisex",
    image: "/images/cat-unisex.jpg",
    imageAlt: "Two models in washed black denim jackets, wide-leg jeans and black beanies",
    layout: "col-span-1 aspect-[2/3] md:col-span-4 md:col-start-5 md:row-start-1 md:aspect-auto",
  },
  {
    id: "accessories",
    image: "/images/editorial/wrap-shades.webp",
    imageAlt: "A model wearing black wraparound sunglasses and a white hoodie",
    objectPosition: "50% 30%",
    layout: "col-span-1 aspect-[2/3] md:col-span-4 md:col-start-5 md:row-start-2 md:aspect-auto",
  },
];

export function Categories() {
  return (
    <section id="categories" aria-labelledby="categories-heading" className="section-y">
      <div className="container-x">
        <div className="flex items-center justify-between gap-2">
          <h2 id="categories-heading" className="text-display-l max-[380px]:!text-[7.5vw]">
            Shop by category
          </h2>
          <Link
            href="/shop"
            className="link-underline inline-flex h-11 shrink-0 items-center gap-1 text-xs font-medium md:text-sm"
          >
            Shop all <ArrowUpRight className="size-4" aria-hidden="true" />
          </Link>
        </div>

        <ul className="mt-4 grid grid-cols-2 gap-2 md:mt-12 md:h-[clamp(560px,64vw,860px)] md:grid-cols-12 md:grid-rows-2 md:gap-4">
          {tiles.map((tile) => {
            const category = shopCategoryById(tile.id);
            if (!category) return null;
            const sizes = `(min-width: 1440px) 438px, (min-width: 768px) 33vw, 50vw`;
            return (
              <li key={category.id} className={tile.layout}>
                <Link
                  href={category.href}
                  className="group @container relative block size-full overflow-hidden rounded-2xl bg-sand md:rounded-3xl"
                >
                  <Image
                    src={tile.image ?? category.image}
                    alt={tile.imageAlt ?? category.imageAlt}
                    fill
                    sizes={sizes}
                    style={{ objectPosition: tile.objectPosition ?? category.objectPosition }}
                    className="object-contain md:object-cover transition-transform duration-700 ease-out md:group-hover:scale-[1.04]"
                  />
                  <div className="absolute inset-x-2 bottom-2 flex items-center justify-between gap-1 rounded-2xl bg-paper p-3 text-foreground max-md:inset-x-0 max-md:bottom-0 max-md:rounded-none max-md:bg-transparent max-md:bg-gradient-to-t max-md:from-black/80 max-md:pt-10 max-md:text-white @min-[340px]:inset-x-4 @min-[340px]:bottom-4 @min-[340px]:gap-3 @min-[340px]:rounded-3xl @min-[340px]:p-4">
                    <MaterialSwatch material={category.material} className="size-11 @max-[340px]:hidden @min-[400px]:size-14" />
                    <div className="min-w-0 flex-1">
                      <h3 className="font-display text-[clamp(14px,4vw,18px)] leading-tight md:text-lg font-semibold tracking-tight @min-[310px]:text-xl @min-[400px]:text-2xl">{category.title}</h3>
                      <p className="mt-0.5 hidden truncate text-sm text-muted @min-[310px]:block">
                        {materials[category.material].name} &middot; {category.blurb}
                      </p>
                    </div>
                    <span
                      aria-hidden="true"
                      className="flex size-9 shrink-0 items-center max-md:size-4 max-md:bg-transparent max-md:text-white md:hidden justify-center rounded-full bg-foreground text-background transition-colors group-hover:bg-butter group-hover:text-foreground @min-[210px]:flex @min-[340px]:size-12"
                    >
                      <ArrowUpRight className="size-5" />
                    </span>
                  </div>
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
