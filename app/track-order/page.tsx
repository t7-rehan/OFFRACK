import Link from "next/link";
import { InfoLayout } from "@/components/info-layout";

export const metadata = {
  title: "Track Order | OFFRACK",
  description: "Placeholder order tracking page for OFFRACK.",
};

export default function TrackOrderPage() {
  return (
    <InfoLayout
      title="Track Order"
      description="Order tracking placeholder—connect your fulfillment/carrier API here."
      activeHref="/track-order"
    >
      <div className="rounded-3xl border border-hairline bg-paper p-6 md:p-8">
        <h2 className="text-display-s">Order lookup (placeholder)</h2>
        <p className="mt-2 max-w-lg text-sm text-muted">
          [Add carrier tracking integration or order status lookup here.] If you placed a prototype order in checkout,
          no real shipment was created.
        </p>
        <Link
          href="/contact"
          className="mt-5 inline-flex h-11 items-center rounded-full bg-foreground px-5 text-sm font-medium text-background"
        >
          Contact support
        </Link>
      </div>
    </InfoLayout>
  );
}
