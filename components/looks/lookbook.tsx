"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { useState } from "react";
import type { looks } from "@/data/looks";

type Portrait = Pick<(typeof looks)[number], "slug" | "title" | "collection" | "imageAlt" | "image" | "objectPosition" | "number">;
const collections = ["All looks", "Women", "Men"] as const;

export function Lookbook({ looks }: { looks: Portrait[] }) {
  const [collection, setCollection] = useState<(typeof collections)[number]>("All looks");
  const visible = looks.filter((look) => collection === "All looks" || look.collection === collection);

  return (
    <div className="container-x pt-6 pb-16 md:pt-10 md:pb-24">
      <div className="mb-6 flex flex-wrap items-end justify-between gap-5 md:mb-9">
        <h1 className="text-display-xl flex items-start gap-2">
          Looks<sup aria-live="polite" className="static mt-1 text-xl leading-none tracking-tight text-cobalt md:text-3xl">
            ({String(visible.length).padStart(2, "0")})
          </sup>
        </h1>
        <div role="group" aria-label="Filter looks" className="flex gap-1.5 max-sm:w-full">
          {collections.map((name) => (
            <button key={name} type="button" aria-pressed={name === collection}
              onClick={() => setCollection(name)}
              className="h-11 flex-1 rounded-full border border-hairline px-3 text-sm font-medium whitespace-nowrap transition-colors hover:border-foreground aria-pressed:bg-foreground aria-pressed:text-background sm:px-6">
              {name}
            </button>
          ))}
        </div>
      </div>

      <ul className="grid grid-cols-2 gap-x-3 gap-y-7 md:grid-cols-3 md:gap-x-5 md:gap-y-10">
        {visible.map((look, index) => (
          <li key={look.slug} className={index === 0 && visible.length % 2 ? "max-md:col-span-2" : ""}>
            <Link href={`/looks/${look.slug}`} prefetch={false} className="group block" aria-label={look.title}>
              <div className="relative aspect-[2/3] md:aspect-[3/4] overflow-hidden rounded-2xl bg-cloud md:rounded-3xl">
                <Image src={look.image} alt={look.imageAlt} style={{ objectPosition: look.objectPosition }} fill loading={index < 3 ? "eager" : "lazy"}
                  sizes={`(min-width: 1440px) 435px, (min-width: 768px) 31vw, ${index === 0 && visible.length % 2 ? "100vw" : "48vw"}`}
                  className="object-contain md:object-cover md:object-[50%_30%] motion-safe:transition-transform motion-safe:duration-500 md:group-hover:scale-[1.035]" />
                <span className="absolute top-3 left-3 rounded-full bg-butter px-2.5 py-1 font-display text-xs font-bold tabular-nums md:top-5 md:left-5">
                  {look.number}
                </span>
              </div>
              <div className="mt-2 flex items-center justify-between gap-1 md:mt-3">
                <h2 className="font-display text-base leading-tight font-bold tracking-tight md:text-2xl">{look.title}</h2>
                <ArrowUpRight aria-hidden="true" className="size-5 shrink-0 transition-colors group-hover:text-cobalt md:size-6" />
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
