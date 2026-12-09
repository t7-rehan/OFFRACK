import { InfoLayout } from "@/components/info-layout";

export const metadata = {
  title: "Returns | OFFRACK",
  description: "Return eligibility, exchange process, and refund placeholders for OFFRACK.",
};

export default function ReturnsPage() {
  return (
    <InfoLayout
      title="Returns"
      description="Placeholder returns policy—replace bracketed fields with your exact return window and refund terms."
      activeHref="/returns"
    >
      <div className="space-y-6 rounded-3xl border border-hairline bg-paper p-6 md:p-8">
        <section>
          <h2 className="text-display-s">Return window</h2>
          <p className="mt-2 text-sm leading-relaxed text-muted">
            We accept returns within [Add return period] of delivery. Items must be unworn, unwashed, and returned
            with original tags and packaging intact.
          </p>
        </section>

        <section className="border-t border-hairline pt-6">
          <h2 className="text-display-s">Exchanges &amp; refunds</h2>
          <p className="mt-2 text-sm leading-relaxed text-muted">
            Refunds are issued to the original payment method within [Add refund processing days] after inspection.
            [Add exchange or return shipping fee policy here.]
          </p>
        </section>
      </div>
    </InfoLayout>
  );
}
