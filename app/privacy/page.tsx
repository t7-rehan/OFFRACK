import { InfoLayout } from "@/components/info-layout";

export const metadata = {
  title: "Privacy Policy | OFFRACK",
  description: "Placeholder privacy notice for OFFRACK.",
};

export default function PrivacyPage() {
  return (
    <InfoLayout
      title="Privacy Policy"
      eyebrow="Legal (Placeholder)"
      description="Editable placeholder privacy notice. Replace bracketed sections with your legal entity's policy."
      activeHref="/privacy"
    >
      <div className="space-y-6 rounded-3xl border border-hairline bg-paper p-6 md:p-8 text-sm leading-relaxed text-muted">
        <section>
          <h2 className="text-base font-medium text-foreground">1. Data controller</h2>
          <p className="mt-2">
            [Add legal company name and registered address] operates OFFRACK. Contact [Add privacy email] for data
            inquiries.
          </p>
        </section>
        <section className="border-t border-hairline pt-5">
          <h2 className="text-base font-medium text-foreground">2. Information stored locally</h2>
          <p className="mt-2">
            In this prototype storefront, your shopping bag, wishlist, recent searches, and recently viewed items are
            stored locally in your browser via <code>localStorage</code>.
          </p>
        </section>
        <section className="border-t border-hairline pt-5">
          <h2 className="text-base font-medium text-foreground">3. Your rights</h2>
          <p className="mt-2">[Add applicable regional privacy rights, retention period, and deletion instructions.]</p>
        </section>
      </div>
    </InfoLayout>
  );
}
