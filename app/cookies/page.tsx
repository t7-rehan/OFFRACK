import { InfoLayout } from "@/components/info-layout";

export const metadata = {
  title: "Cookies | OFFRACK",
  description: "Placeholder cookie and local storage policy for OFFRACK.",
};

export default function CookiesPage() {
  return (
    <InfoLayout
      title="Cookies"
      eyebrow="Legal (Placeholder)"
      description="Editable placeholder cookie and browser storage notice."
      activeHref="/cookies"
    >
      <div className="space-y-4 rounded-3xl border border-hairline bg-paper p-6 md:p-8 text-sm leading-relaxed text-muted">
        <h2 className="text-base font-medium text-foreground">Essential browser storage</h2>
        <p>
          This site uses browser <code>localStorage</code> to remember your bag, wishlist, recent searches, and
          recently viewed pieces. [Add analytics or third-party cookie disclosures here if enabled.]
        </p>
      </div>
    </InfoLayout>
  );
}
