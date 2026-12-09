import { InfoLayout } from "@/components/info-layout";
import { ContactForm } from "@/components/contact-form";

export const metadata = {
  title: "Contact | OFFRACK",
  description: "Reach out to OFFRACK support, sizing, or editorial press inquiries.",
};

export default function ContactPage() {
  return (
    <InfoLayout
      title="Contact"
      description="Questions about sizing, orders, or editorial press? Use the prototype form below or update the placeholder contact channels."
      activeHref="/contact"
    >
      <div className="grid gap-4 sm:grid-cols-3">
        <div className="rounded-3xl border border-hairline bg-paper p-5">
          <p className="text-xs font-semibold tracking-wider text-muted uppercase">Customer Care</p>
          <p className="mt-2 text-sm font-medium">[Add support email]</p>
          <p className="mt-1 text-xs text-muted">[Add support hours]</p>
        </div>
        <div className="rounded-3xl border border-hairline bg-paper p-5">
          <p className="text-xs font-semibold tracking-wider text-muted uppercase">Press &amp; Styling</p>
          <p className="mt-2 text-sm font-medium">[Add press email]</p>
          <p className="mt-1 text-xs text-muted">[Add showroom city]</p>
        </div>
        <div className="rounded-3xl border border-hairline bg-paper p-5">
          <p className="text-xs font-semibold tracking-wider text-muted uppercase">Studio Address</p>
          <p className="mt-2 text-sm font-medium">[Add street address]</p>
          <p className="mt-1 text-xs text-muted">[Add city &amp; postal code]</p>
        </div>
      </div>

      <ContactForm />
    </InfoLayout>
  );
}
