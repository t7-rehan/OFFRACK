"use client";

import Image from "next/image";
import Link from "next/link";
import { X } from "lucide-react";
import { PanelDialog } from "@/components/panel-dialog";
import { useStore } from "@/components/store-provider";
import { useWishlist } from "@/components/wishlist-context";
import { useUser } from "@/components/auth/auth-provider";
import { shopCategories } from "@/data/categories";

export function MobileMenu() {
  const { panel, closePanel } = useStore();
  const { count: wishlistCount } = useWishlist();
  const { user } = useUser();

  return (
    <PanelDialog
      open={panel === "menu"}
      onClose={closePanel}
      label="Menu"
      variant="drawer"
      className="panel-rounded"
    >
      <div className="flex h-full flex-col bg-paper text-foreground">
        <div className="flex items-center justify-between border-b border-hairline px-6 py-4">
          <Link href="/" onClick={closePanel} aria-label="OFFRACK home" className="inline-flex items-center">
            <div className="relative aspect-[1.68/1] h-10 overflow-hidden">
              <Image
                src="/brand/offrack-official-logo.jpg"
                alt="OFFRACK"
                width={1024}
                height={1024}
                sizes="80px"
                className="pointer-events-none absolute top-[-50%] left-[-9.5%] h-auto w-[119%] max-w-none mix-blend-multiply"
              />
            </div>
          </Link>
          <button
            type="button"
            onClick={closePanel}
            aria-label="Close menu"
            className="flex size-11 items-center justify-center rounded-full bg-foreground text-background"
          >
            <X className="size-5" strokeWidth={1.5} aria-hidden="true" />
          </button>
        </div>

        <nav aria-label="Mobile" className="flex-1 overflow-y-auto px-6 pb-8">
          <p className="text-caption mt-5 text-muted">Shop</p>
          <ul className="mt-2 divide-y">
            <li>
              <Link
                href="/shop"
                onClick={closePanel}
                className="text-display-m flex min-h-13 items-center justify-between"
              >
                Shop All
              </Link>
            </li>
            {shopCategories.map((category) => (
              <li key={category.id}>
                <Link
                  href={category.href}
                  onClick={closePanel}
                  className="text-display-m flex min-h-13 items-center justify-between"
                >
                  <span className="flex items-center gap-4 py-2">
                    <Image src={category.image} alt="" width={48} height={56} className="h-14 w-12 rounded-lg object-contain md:object-cover object-top" />
                    {category.title}
                  </span>
                </Link>
              </li>
            ))}
          </ul>

          <ul className="mt-6 border-t border-hairline pt-4">
            <li>
              <Link href="/new-in" onClick={closePanel} className="text-display-s flex min-h-12 items-center">
                New In
              </Link>
            </li>
            <li>
              <Link href="/looks" onClick={closePanel} className="text-display-s flex min-h-12 items-center">
                Looks
              </Link>
            </li>
            <li>
              <Link
                href="/wishlist"
                onClick={closePanel}
                className="text-display-s flex min-h-12 items-center justify-between"
              >
                <span>Wishlist</span>
                <span className="inline-flex size-7 items-center justify-center rounded-full bg-butter text-xs font-semibold text-foreground tabular-nums">
                  {wishlistCount}
                </span>
              </Link>
            </li>
            <li>
              <Link
                href={user ? "/account" : "/login"}
                onClick={closePanel}
                className="text-display-s flex min-h-12 items-center"
              >
                {user ? "Account" : "Sign in"}
              </Link>
            </li>
          </ul>
        </nav>
      </div>
    </PanelDialog>
  );
}
