import { InfoLayout } from "@/components/info-layout";

export const metadata = {
  title: "Shipping | OFFRACK",
  description: "Shipping timelines, regions, and carrier placeholders for OFFRACK.",
};

export default function ShippingPage() {
  return (
    <InfoLayout
      title="Shipping"
      description="Placeholder shipping policy—replace bracketed fields with your regional carrier and dispatch terms."
      activeHref="/shipping"
    >
      <div className="space-y-6 rounded-3xl border border-hairline bg-paper p-6 md:p-8">
        <section>
          <h2 className="text-display-s">Dispatch &amp; processing</h2>
          <p className="mt-2 text-sm leading-relaxed text-muted">
            Orders are processed within [Add dispatch window] excluding weekends and public holidays. You will receive
            a confirmation email with tracking once your parcel leaves [Add warehouse city].
          </p>
        </section>

        <section className="border-t border-hairline pt-6">
          <h2 className="text-display-s">Rates &amp; delivery estimates</h2>
          <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-muted">
            <li>Domestic standard shipping: [Add domestic rate and estimated business days].</li>
            <li>Express shipping: [Add express rate and estimated business days].</li>
            <li>International shipping: [Add supported countries, rates, and duties/taxes policy].</li>
          </ul>
        </section>
      </div>
    </InfoLayout>
  );
}
