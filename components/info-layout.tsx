import Link from "next/link";
import type { ReactNode } from "react";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { PageHeading } from "@/components/page-heading";

const supportLinks = [
  { label: "Contact", href: "/contact" },
  { label: "FAQs", href: "/faqs" },
  { label: "Shipping", href: "/shipping" },
  { label: "Returns", href: "/returns" },
  { label: "Shipping & Returns", href: "/shipping-returns" },
  { label: "Size Guide", href: "/size-guide" },
  { label: "Track Order", href: "/track-order" },
  { label: "Privacy Policy", href: "/privacy" },
  { label: "Terms", href: "/terms" },
  { label: "Cookies", href: "/cookies" },
];

type InfoLayoutProps = {
  title: string;
  eyebrow?: string;
  description?: string;
  activeHref: string;
  children: ReactNode;
};

export function InfoLayout({
  title,
  eyebrow = "Support & Info",
  description,
  activeHref,
  children,
}: InfoLayoutProps) {
  return (
    <main className="paper-grain flex-1">
      <div className="container-x pt-6">
        <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: title }]} />
      </div>

      <PageHeading title={title} eyebrow={eyebrow} description={description} />

      <div className="container-x py-5 md:py-14">
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12 lg:gap-10">
          <aside aria-label="Information pages" className="min-w-0 lg:col-span-3">
            <nav className="sticky top-24 rounded-3xl border border-hairline bg-cloud p-3 lg:top-28 lg:p-4">
              <p className="hidden px-3 pb-2 text-xs font-semibold tracking-[0.14em] text-muted uppercase lg:block">
                Index
              </p>
              <ul className="scrollbar-none flex gap-1.5 overflow-x-auto lg:block lg:space-y-1">
                {supportLinks.map((item) => {
                  const active = item.href === activeHref;
                  return (
                    <li key={item.href} className="shrink-0">
                      <Link
                        href={item.href}
                        prefetch={false}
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
            </nav>
          </aside>

          <div className="min-w-0 space-y-8 lg:col-span-9">{children}</div>
        </div>
      </div>
    </main>
  );
}
