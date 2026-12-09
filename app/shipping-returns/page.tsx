import Link from "next/link";
import { InfoLayout } from "@/components/info-layout";

export const metadata = {
  title: "Shipping & Returns | OFFRACK",
  description: "Overview of OFFRACK shipping and return placeholder policies.",
};

export default function ShippingReturnsPage() {
  return (
    <InfoLayout
      title="Shipping & Returns"
      description="Combined summary of dispatch and return placeholders."
      activeHref="/shipping-returns"
    >
      <div className="grid gap-6 md:grid-cols-2">
        <div className="rounded-3xl border border-hairline bg-paper p-6">
          <h2 className="text-display-s">Shipping</h2>
          <p className="mt-2 text-sm leading-relaxed text-muted">
            Dispatch within [Add dispatch window]. Domestic &amp; international timelines: [Add delivery estimates].
          </p>
          <Link href="/shipping" className="link-underline mt-4 inline-block text-sm font-medium">
            Read full shipping info
          </Link>
        </div>

        <div className="rounded-3xl border border-hairline bg-paper p-6">
          <h2 className="text-display-s">Returns</h2>
          <p className="mt-2 text-sm leading-relaxed text-muted">
            Returns accepted within [Add return period] for unworn pieces with original tags.
          </p>
          <Link href="/returns" className="link-underline mt-4 inline-block text-sm font-medium">
            Read full returns policy
          </Link>
        </div>
      </div>
    </InfoLayout>
  );
}
