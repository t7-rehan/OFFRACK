import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { shopCategoryById } from "@/data/categories";
import { materials } from "@/data/materials";
import { MaterialSwatch } from "@/components/ui/material";

const tiles = [
  {
    id: "women",
    layout: "col-span-2 aspect-[4/5] md:col-span-4 md:col-start-1 md:row-span-2 md:row-start-1 md:aspect-auto",
  },
  {
    id: "unisex",
    layout: "col-span-1 aspect-[3/4] md:col-span-4 md:col-start-5 md:row-start-1 md:aspect-auto",
  },
  {
    id: "men",
    layout: "col-span-1 aspect-[3/4] md:col-span-4 md:col-start-9 md:row-span-2 md:row-start-1 md:aspect-auto",
  },
  {
    id: "accessories",
    layout: "col-span-2 aspect-[5/4] md:col-span-4 md:col-start-5 md:row-start-2 md:aspect-auto",
  },
];

export function Categories() {
  return (
    <section id="categories" aria-labelledby="categories-heading" className="section-y">
      <div className="container-x">
        <div className="flex items-end justify-between gap-6">
          <h2 id="categories-heading" className="text-display-l">
            Shop by category
          </h2>
          <Link
            href="/shop"
            className="link-underline hidden h-11 items-center gap-1.5 text-sm font-medium md:inline-flex"
          >
            Shop all <ArrowUpRight className="size-4" aria-hidden="true" />
          </Link>
        </div>

        <ul className="mt-8 grid grid-cols-2 gap-3 md:mt-12 md:h-[clamp(560px,64vw,860px)] md:grid-cols-12 md:grid-rows-2 md:gap-4">
          {tiles.map((tile) => {
            const category = shopCategoryById(tile.id);
            if (!category) return null;
            const fullWidth = category.id === "women" || category.id === "accessories";
            const sizes = `(min-width: 1440px) 438px, (min-width: 768px) 33vw, ${fullWidth ? "100vw" : "50vw"}`;
            return (
              <li key={category.id} className={tile.layout}>
                <Link
                  href={category.href}
                  className="group @container relative block size-full overflow-hidden rounded-2xl bg-sand md:rounded-3xl"
                >
                  <Image
                    src={category.image}
                    alt={category.imageAlt}
                    fill
                    sizes={sizes}
                    style={{ objectPosition: category.objectPosition }}
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                  />
                  <div className="absolute inset-x-2 bottom-2 flex items-center gap-2 rounded-2xl bg-paper p-3 text-foreground @min-[340px]:inset-x-4 @min-[340px]:bottom-4 @min-[340px]:gap-3 @min-[340px]:rounded-3xl @min-[340px]:p-4">
                    <MaterialSwatch material={category.material} className="size-11 @max-[340px]:hidden @min-[400px]:size-14" />
                    <div className="min-w-0 flex-1">
                      <h3 className="font-display text-lg leading-tight font-semibold tracking-tight @min-[310px]:text-xl @min-[400px]:text-2xl">{category.title}</h3>
                      <p className="mt-0.5 hidden truncate text-sm text-muted @min-[310px]:block">
                        {materials[category.material].name} &middot; {category.blurb}
                      </p>
                    </div>
                    <span
                      aria-hidden="true"
                      className="hidden size-9 shrink-0 items-center justify-center rounded-full bg-foreground text-background transition-colors group-hover:bg-butter group-hover:text-foreground @min-[210px]:flex @min-[340px]:size-12"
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
