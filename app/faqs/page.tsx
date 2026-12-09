import { InfoLayout } from "@/components/info-layout";

export const metadata = {
  title: "FAQs | OFFRACK",
  description: "Frequently asked questions about OFFRACK orders, sizing, and drops.",
};

const faqs = [
  {
    q: "How do OFFRACK drops work?",
    a: "We release small runs rather than continuous mass restocks. [Add restock or drop cadence policy here.]",
  },
  {
    q: "How do I choose between sizes?",
    a: "Most OFFRACK silhouettes are cut boxy or relaxed. Check the garment measurements on our Size Guide or [Add fit consultation note].",
  },
  {
    q: "When will my order ship?",
    a: "[Add dispatch timeline, e.g. within X business days] after confirmation. Tracking details are sent once dispatched.",
  },
  {
    q: "What is your return window?",
    a: "Unworn items with tags attached can be returned within [Add return period]. See Returns for full details.",
  },
];

export default function FaqsPage() {
  return (
    <InfoLayout
      title="FAQs"
      description="Quick answers on drops, sizing, dispatch, and returns. Bracketed sections are editable placeholders."
      activeHref="/faqs"
    >
      <div className="divide-y divide-hairline rounded-3xl border border-hairline bg-paper px-6 md:px-8">
        {faqs.map((item) => (
          <div key={item.q} className="py-6">
            <h2 className="text-base font-medium">{item.q}</h2>
            <p className="mt-2 text-sm leading-relaxed text-muted">{item.a}</p>
          </div>
        ))}
      </div>
    </InfoLayout>
  );
}
