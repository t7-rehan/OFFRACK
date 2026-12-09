import { InfoLayout } from "@/components/info-layout";

export const metadata = {
  title: "Terms & Conditions | OFFRACK",
  description: "Placeholder terms of use for OFFRACK.",
};

export default function TermsPage() {
  return (
    <InfoLayout
      title="Terms"
      eyebrow="Legal (Placeholder)"
      description="Editable placeholder terms of service. Replace bracketed sections before production launch."
      activeHref="/terms"
    >
      <div className="space-y-6 rounded-3xl border border-hairline bg-paper p-6 md:p-8 text-sm leading-relaxed text-muted">
        <section>
          <h2 className="text-base font-medium text-foreground">1. Scope</h2>
          <p className="mt-2">
            These terms govern your use of [Add store domain] operated by [Add legal company name].
          </p>
        </section>
        <section className="border-t border-hairline pt-5">
          <h2 className="text-base font-medium text-foreground">2. Pricing &amp; availability</h2>
          <p className="mt-2">
            Prices are displayed in INR (₹). [Add tax/GST inclusion note and order acceptance policy.]
          </p>
        </section>
        <section className="border-t border-hairline pt-5">
          <h2 className="text-base font-medium text-foreground">3. Governing law</h2>
          <p className="mt-2">[Add jurisdiction and dispute resolution details.]</p>
        </section>
      </div>
    </InfoLayout>
  );
}
