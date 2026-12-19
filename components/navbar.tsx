"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ChevronDown, Heart, Menu, Search, ShoppingBag, User } from "lucide-react";
import { useStore } from "@/components/store-provider";
import { useCart } from "@/components/cart-context";
import { useWishlist } from "@/components/wishlist-context";
import { useUser } from "@/components/auth/auth-provider";
import { MegaMenu } from "@/components/header/mega-menu";
import { SearchOverlay } from "@/components/header/search-overlay";
import { BagDrawer } from "@/components/header/bag-drawer";
import { MobileMenu } from "@/components/header/mobile-menu";

const navLinkBase =
  "relative inline-flex h-11 items-center gap-1 text-[14px] xl:text-[15px] font-medium tracking-[0.015em] text-foreground after:absolute after:bottom-2 after:left-0 after:h-px after:w-full after:origin-left after:bg-foreground after:transition-transform after:duration-200 motion-reduce:after:transition-none";

export function Navbar() {
  const pathname = usePathname();
  const { panel, openPanel } = useStore();
  const { count } = useCart();
  const { count: wishlistCount } = useWishlist();
  const { user, profile } = useUser();
  const [menuOpen, setMenuOpen] = useState(false);
  const shopTrigger = useRef<HTMLButtonElement>(null);
  const shell = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!menuOpen) return;
    const onPointerDown = (event: PointerEvent) => {
      if (!shell.current?.contains(event.target as Node)) setMenuOpen(false);
    };
    document.addEventListener("pointerdown", onPointerDown);
    return () => document.removeEventListener("pointerdown", onPointerDown);
  }, [menuOpen]);

  const bagLabel = `Open bag, ${count} ${count === 1 ? "item" : "items"}`;
  const shopActive = pathname === "/shop" || pathname.startsWith("/shop/");
  const newInActive = pathname === "/new-in";
  const looksActive = pathname === "/looks" || pathname.startsWith("/looks/");

  const avatarUrl = profile?.avatar_url ?? (user?.user_metadata?.avatar_url as string | undefined);
  const userInitial = (profile?.full_name || user?.email || user?.phone || "U")[0]?.toUpperCase() ?? "U";

  return (
    <>
      <header className="pointer-events-none sticky top-0 z-40 bg-paper md:bg-transparent md:px-6 md:pt-4">
        <div
          ref={shell}
          onMouseLeave={() => setMenuOpen(false)}
          className="pointer-events-auto relative mx-auto max-w-[1440px]"
        >
          <div
            className="grid h-[60px] grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-center border-b border-hairline bg-paper px-2 md:rounded-full md:border md:h-[80px] md:gap-7 md:px-7 lg:h-[88px] xl:h-[96px] xl:px-9 md:shadow-[0_8px_24px_-14px_rgb(23_23_23/0.18)]"
          >
            {/* LEFT GROUP */}
            <div className="flex items-center justify-self-start md:gap-8 lg:gap-6 xl:gap-10">
              <button
                type="button"
                onClick={() => openPanel("menu")}
                aria-label="Open menu"
                className="flex size-11 items-center justify-center rounded-full text-foreground transition-colors hover:bg-sand md:hidden"
              >
                <Menu className="size-5" strokeWidth={1.5} aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={() => openPanel("search")}
                aria-label="Search"
                className="flex size-11 items-center justify-center rounded-full text-foreground transition-colors hover:bg-sand md:hidden"
              >
                <Search className="size-5" strokeWidth={1.5} aria-hidden="true" />
              </button>

              <nav aria-label="Primary" className="hidden items-center gap-7 lg:gap-6 xl:gap-10 md:flex">
                <button
                  ref={shopTrigger}
                  type="button"
                  aria-expanded={menuOpen}
                  aria-controls="mega-menu"
                  onMouseEnter={() => setMenuOpen(true)}
                  onClick={() => setMenuOpen((v) => !v)}
                  onKeyDown={(event) => {
                    if (event.key === "ArrowDown") {
                      event.preventDefault();
                      setMenuOpen(true);
                      requestAnimationFrame(() =>
                        document.querySelector<HTMLElement>("#mega-menu [data-nav-item]")?.focus(),
                      );
                    }
                  }}
                  className={`${navLinkBase} ${
                    shopActive || menuOpen ? "after:scale-x-100" : "after:scale-x-0 hover:after:scale-x-100"
                  }`}
                >
                  <span>Shop</span>
                  <ChevronDown
                    className={`size-3.5 transition-transform duration-150 ${menuOpen ? "rotate-180" : ""}`}
                    strokeWidth={1.5}
                    aria-hidden="true"
                  />
                </button>

                <Link
                  href="/new-in"
                  onMouseEnter={() => setMenuOpen(false)}
                  className={`${navLinkBase} whitespace-nowrap ${
                    newInActive ? "after:scale-x-100" : "after:scale-x-0 hover:after:scale-x-100"
                  }`}
                >
                  New In
                </Link>
              </nav>
            </div>

            {/* CENTRE LOGO */}
            <Link
              href="/"
              aria-label="OFFRACK home"
              className="inline-flex items-center justify-center justify-self-center rounded-lg focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-foreground"
            >
              <div className="relative aspect-[1.68/1] h-[41px] max-w-[36vw] overflow-hidden md:h-[52px] lg:h-[60px] xl:h-[70px]">
                <Image
                  src="/brand/offrack-official-logo.jpg"
                  alt="OFFRACK"
                  width={1024}
                  height={1024}
                  loading="eager"
                  sizes="(min-width: 768px) 140px, 86px"
                  className="pointer-events-none absolute top-[-50%] left-[-9.5%] h-auto w-[119%] max-w-none mix-blend-multiply"
                />
              </div>
            </Link>

            {/* RIGHT GROUP */}
            <div className="flex items-center justify-self-end md:gap-1 lg:gap-1.5 xl:gap-2">
              <Link
                href="/looks"
                onMouseEnter={() => setMenuOpen(false)}
                className={`${navLinkBase} max-lg:hidden whitespace-nowrap ${
                  looksActive ? "after:scale-x-100" : "after:scale-x-0 hover:after:scale-x-100"
                }`}
              >
                Looks
              </Link>

              <span aria-hidden="true" className="mx-2 hidden h-5 w-px bg-hairline lg:block xl:mx-3" />

              <Link
                href="/wishlist"
                aria-label={`Wishlist, ${wishlistCount} ${wishlistCount === 1 ? "item" : "items"}`}
                className="relative flex size-11 items-center justify-center rounded-full text-foreground transition-colors hover:bg-sand"
              >
                <Heart className="size-5" strokeWidth={1.5} aria-hidden="true" />
                {wishlistCount > 0 && (
                  <span
                    aria-hidden="true"
                    className="absolute -top-0.5 -right-0.5 flex size-[18px] items-center justify-center rounded-full bg-butter text-[10px] font-semibold text-foreground ring-2 ring-paper tabular-nums"
                  >
                    {wishlistCount}
                  </span>
                )}
              </Link>

              <button
                type="button"
                onClick={() => openPanel("search")}
                aria-label="Search"
                className="hidden size-11 items-center justify-center rounded-full text-foreground transition-colors hover:bg-sand md:flex"
              >
                <Search className="size-5" strokeWidth={1.5} aria-hidden="true" />
              </button>

              <Link
                href={user ? "/account" : "/login"}
                aria-label="Account"
                className="relative hidden md:flex size-11 items-center justify-center rounded-full text-foreground transition-colors hover:bg-sand"
              >
                {user ? (
                  avatarUrl ? (
                    <Image
                      src={avatarUrl}
                      alt=""
                      width={28}
                      height={28}
                      className="size-7 rounded-full object-cover"
                    />
                  ) : (
                    <span className="flex size-7 items-center justify-center rounded-full bg-sand text-xs font-semibold text-foreground">
                      {userInitial}
                    </span>
                  )
                ) : (
                  <User className="size-5" strokeWidth={1.5} aria-hidden="true" />
                )}
              </Link>

              <button
                type="button"
                onClick={() => openPanel("bag")}
                aria-label={bagLabel}
                className="relative inline-flex h-11 w-11 items-center justify-center rounded-full text-[14px] font-medium transition-colors hover:bg-sand md:w-auto md:bg-foreground md:text-background md:hover:bg-foreground/85 md:gap-2.5 md:pr-2 md:pl-5 xl:text-[15px]"
              >
                <ShoppingBag className="size-5 md:hidden" strokeWidth={1.5} aria-hidden="true" />
                <span className="hidden md:inline">Bag</span>
                <span
                  aria-hidden="true"
                  className="absolute top-0 right-0 flex size-[18px] items-center justify-center rounded-full bg-butter text-[10px] font-semibold text-foreground tabular-nums md:static md:size-6 md:text-xs"
                >
                  {count}
                </span>
              </button>
            </div>
          </div>

          {menuOpen && <MegaMenu
            open={menuOpen}
            onClose={() => {
              setMenuOpen(false);
              shopTrigger.current?.focus();
            }}
            onNavigate={() => setMenuOpen(false)}
          />}
        </div>
      </header>

      {panel === "search" && <SearchOverlay />}
      {panel === "bag" && <BagDrawer />}
      {panel === "menu" && <MobileMenu />}
    </>
  );
}
