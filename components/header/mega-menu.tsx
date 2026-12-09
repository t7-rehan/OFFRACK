"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { shopCategories } from "@/data/categories";

type MegaMenuProps = {
  open: boolean;
  onClose: () => void;
  onNavigate: () => void;
};

export function MegaMenu({ open, onClose, onNavigate }: MegaMenuProps) {
  const [activeId, setActiveId] = useState(shopCategories[0].id);
  const active = shopCategories.find((c) => c.id === activeId) ?? shopCategories[0];

  const onKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "Escape") {
      event.stopPropagation();
      onClose();
      return;
    }
    if (event.key !== "ArrowDown" && event.key !== "ArrowUp") return;
    event.preventDefault();
    const items = Array.from(event.currentTarget.querySelectorAll<HTMLElement>("[data-nav-item]"));
    const index = items.indexOf(document.activeElement as HTMLElement);
    const next = event.key === "ArrowDown" ? index + 1 : index - 1;
    items[(next + items.length) % items.length]?.focus();
  };

  return (
    <div
      id="mega-menu"
      onKeyDown={onKeyDown}
      className="absolute inset-x-0 top-full z-50 hidden pt-3 md:block"
      hidden={!open}
    >
      <div className="grid grid-cols-12 gap-8 rounded-[2rem] border bg-paper p-4 shadow-[0_24px_60px_-24px_rgb(23_23_23/0.3)] lg:p-5">
        <ul className="col-span-6 flex flex-col justify-center gap-1 p-4 lg:p-6">
          {shopCategories.map((category) => (
            <li key={category.id}>
              <Link
                href={category.href}
                data-nav-item
                onClick={onNavigate}
                onMouseEnter={() => setActiveId(category.id)}
                onFocus={() => setActiveId(category.id)}
                className="group flex items-center justify-between gap-6 rounded-2xl px-4 py-3 transition-colors hover:bg-sand focus-visible:bg-sand"
              >
                <span>
                  <span className="text-display-m block">{category.title}</span>
                  <span className="text-caption block">{category.blurb}</span>
                </span>
                <ArrowUpRight
                  className="size-5 shrink-0 -translate-x-1 opacity-0 transition group-hover:translate-x-0 group-hover:opacity-100 group-focus-visible:translate-x-0 group-focus-visible:opacity-100"
                  aria-hidden="true"
                />
              </Link>
            </li>
          ))}
          <li className="mt-3 border-t pt-4 pl-4">
            <Link
              href="/shop"
              data-nav-item
              onClick={onNavigate}
              className="link-underline inline-flex h-11 items-center text-sm font-medium"
            >
              Shop everything
            </Link>
          </li>
        </ul>

        <div className="relative col-span-6 aspect-[16/10] overflow-hidden rounded-3xl bg-sand">
          {shopCategories.map((category) => (
            <Image
              key={category.id}
              src={category.image}
              alt=""
              fill
              sizes="(min-width: 1024px) 600px, 45vw"
              style={{ objectPosition: category.objectPosition }}
              className={`object-cover transition-opacity duration-300 ${
                category.id === active.id ? "opacity-100" : "opacity-0"
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
