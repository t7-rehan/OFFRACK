import Link from "next/link";
import { FooterMascot } from "@/components/footer/footer-mascot";
import { NewsletterForm } from "@/components/footer/newsletter-form";
import { PixelScenery } from "@/components/footer/pixel-scenery";
import Image from "next/image";

const columns = [
  {
    title: "Shop",
    links: [
      { label: "New In", href: "/new-in" },
      { label: "Women", href: "/shop/women" },
      { label: "Men", href: "/shop/men" },
      { label: "Unisex", href: "/shop/unisex" },
      { label: "Accessories", href: "/shop/accessories" },
    ],
  },
  {
    title: "Customer Support",
    links: [
      { label: "Contact", href: "/contact" },
      { label: "Shipping & Returns", href: "/shipping-returns" },
      { label: "Size Guide", href: "/size-guide" },
      { label: "Track Order", href: "/track-order" },
    ],
  },
  {
    title: "About",
    links: [
      { label: "Our Story", href: "/about" },
      { label: "Looks", href: "/looks" },
      { label: "Shop All", href: "/shop" },
    ],
  },
];

const socials = [
  { label: "Instagram", href: "https://www.instagram.com/offrack" },
  { label: "TikTok", href: "https://www.tiktok.com/@offrack" },
  { label: "Pinterest", href: "https://www.pinterest.com/offrack" },
  { label: "YouTube", href: "https://www.youtube.com/@offrack" },
];

const policies = [
  { label: "Privacy Policy", href: "/privacy" },
  { label: "Terms", href: "/terms" },
  { label: "Cookies", href: "/cookies" },
  { label: "Shipping & Returns", href: "/shipping-returns" },
];

const linkClass = "link-underline inline-flex min-h-11 items-center text-sm sm:text-[15px] text-foreground/80 hover:text-foreground";

export function SiteFooter() {
  return (
    <footer className="relative isolate overflow-hidden border-t bg-cloud text-foreground">
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-36 bg-cloud md:h-44">
        <PixelScenery className="h-full w-full" />
        <FooterMascot />
      </div>

      <div className="container-x pt-40 pb-12 md:pt-52 md:pb-14">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
          <div className="min-w-0 lg:col-span-5">
            <Link href="/" aria-label="OFFRACK home"
              className="relative block aspect-[7.4] w-full max-w-[335px] overflow-hidden mix-blend-multiply">
              <Image src="/brand/offrack-official-logo.jpg" alt="OFFRACK" width={1024} height={1024}
                sizes="416px" className="absolute top-[-570%] left-[-12%] w-[123.45%] max-w-none" />
            </Link>
            <p className="mt-4 max-w-sm text-foreground/70">
              A fashion magazine that sells what it photographs. Small runs, loud ideas, styled before they ship.
            </p>
            <h2 className="text-display-s mt-8">Get the next drop before it hits the rack.</h2>
            <NewsletterForm />
          </div>

          <div className="grid grid-cols-2 gap-x-3 gap-y-6 sm:grid-cols-4 lg:col-span-7 lg:gap-5 xl:gap-10 xl:pl-10">
            {columns.map((column) => (
              <nav key={column.title} aria-label={column.title}>
                <h3 className="font-display text-base font-bold">{column.title}</h3>
                <ul className="mt-3">
                  {column.links.map((link) => (
                    <li key={link.label}>
                      <Link prefetch={false} href={link.href} className={linkClass}>
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            ))}
            <nav aria-label="Social">
              <h3 className="font-display text-base font-bold">Follow</h3>
              <ul className="mt-3">
                {socials.map((social) => (
                  <li key={social.label}>
                    <a
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${social.label} (opens in a new tab)`}
                      className={linkClass}
                    >
                      {social.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
        </div>

        <div className="mt-8 md:mt-16 flex flex-col gap-4 border-t pt-6 text-sm text-muted md:flex-row md:items-center md:justify-between">
          <p>&copy; {new Date().getFullYear()} OFFRACK. All rights reserved.</p>
          <nav aria-label="Policies">
            <ul className="flex flex-wrap gap-x-6">
              {policies.map((policy) => (
                <li key={policy.label}>
                  <Link prefetch={false} href={policy.href} className="link-underline inline-flex h-10 items-center hover:text-foreground">
                    {policy.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </div>
    </footer>
  );
}
