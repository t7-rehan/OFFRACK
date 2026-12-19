"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import { LogOut } from "lucide-react";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { PageHeading } from "@/components/page-heading";
import { useUser } from "@/components/auth/auth-provider";

const navItems = [
  { label: "Overview & Profile", href: "/account" },
  { label: "Orders", href: "/account/orders" },
  { label: "Addresses", href: "/account/addresses" },
  { label: "Wishlist", href: "/account/wishlist" },
  { label: "Support", href: "/account/support" },
  { label: "Settings", href: "/account/settings" },
];

type AccountShellProps = {
  title: string;
  description?: string;
  activeHref: string;
  children: ReactNode;
};

export function AccountShell({ title, description, activeHref, children }: AccountShellProps) {
  const { signOut, user } = useUser();

  return (
    <main className="paper-grain flex-1">
      <div className="container-x pt-6">
        <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Account", href: "/account" }, { label: title }]} />
      </div>

      <PageHeading title={title} eyebrow="Account" description={description} />

      <div className="container-x py-5 md:py-14">
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12 lg:gap-10">
          <aside aria-label="Account navigation" className="min-w-0 lg:col-span-3">
            <nav className="sticky top-24 rounded-3xl border border-hairline bg-cloud p-3 lg:top-28 lg:p-4">
              {user && (
                <p className="hidden truncate px-3 pb-3 text-xs font-medium text-muted lg:block">
                  {user.email ?? user.phone}
                </p>
              )}
              <ul className="scrollbar-none flex gap-1.5 overflow-x-auto lg:block lg:space-y-1">
                {navItems.map((item) => {
                  const active = item.href === activeHref;
                  return (
                    <li key={item.href} className="shrink-0">
                      <Link
                        href={item.href}
                        aria-current={active ? "page" : undefined}
                        className={`flex min-h-11 items-center rounded-2xl px-3.5 py-2.5 text-sm whitespace-nowrap transition-colors ${
                          active
                            ? "bg-foreground font-medium text-background"
                            : "text-foreground/80 hover:bg-sand hover:text-foreground"
                        }`}
                      >
                        {item.label}
                      </Link>
                    </li>
                  );
                })}
              </ul>
              <button
                type="button"
                onClick={signOut}
                className="mt-3 flex w-full items-center gap-2 rounded-2xl border border-hairline bg-paper px-3.5 py-2.5 text-sm font-medium text-foreground transition-colors hover:border-foreground lg:mt-4 lg:flex"
              >
                <LogOut className="size-4" aria-hidden="true" />
                Sign out
              </button>
            </nav>
          </aside>

          <div className="min-w-0 lg:col-span-9">{children}</div>
        </div>
      </div>
    </main>
  );
}
