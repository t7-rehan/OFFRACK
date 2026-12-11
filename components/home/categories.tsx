import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { shopCategories, type ShopCategory } from "@/data/categories";
import { materials } from "@/data/materials";
import { MaterialSwatch } from "@/components/ui/material";

const tileLayout: Record<ShopCategory["id"], string> = {
  women: "col-span-2 aspect-[4/5] md:col-span-4 md:col-start-1 md:row-span-2 md:row-start-1 md:aspect-auto",
  men: "col-span-1 aspect-[3/4] md:col-span-4 md:col-start-5 md:row-start-1 md:aspect-auto",
  unisex: "col-span-1 aspect-[3/4] md:col-span-4 md:col-start-9 md:row-span-2 md:row-start-1 md:aspect-auto",
  accessories: "col-span-2 aspect-[5/4] md:col-span-4 md:col-start-5 md:row-start-2 md:aspect-auto",
};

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
          {shopCategories.map((category, index) => (
            <li key={category.id} className={tileLayout[category.id]}>
              <Link
                href={category.href}
                className="group relative block size-full overflow-hidden rounded-2xl bg-sand md:rounded-3xl"
              >
                <Image
                  src={category.image}
                  alt={category.imageAlt}
                  fill
                  sizes={index < 2 ? "(min-width: 768px) 55vw, 100vw" : "(min-width: 768px) 30vw, 50vw"}
                  style={{ objectPosition: category.objectPosition }}
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                />
                <div className="absolute inset-x-2 bottom-2 flex items-center gap-3 rounded-2xl bg-paper p-3 text-foreground md:inset-x-4 md:bottom-4 md:rounded-3xl md:p-4">
                  <MaterialSwatch material={category.material} className="hidden size-11 min-[480px]:inline-block md:size-14" />
                  <div className="min-w-0 flex-1">
                    <h3 className="text-display-s break-words md:text-display-m">{category.title}</h3>
                    <p className="mt-0.5 hidden truncate text-sm text-muted-foreground md:block">
                      {materials[category.material].name} &middot; {category.blurb}
                    </p>
                  </div>
                  <span
                    aria-hidden="true"
                    className="hidden size-10 shrink-0 items-center justify-center rounded-full bg-foreground text-background transition-colors group-hover:bg-butter group-hover:text-foreground min-[480px]:flex md:size-12"
                  >
                    <ArrowUpRight className="size-5" />
                  </span>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
