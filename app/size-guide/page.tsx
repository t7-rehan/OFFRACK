import { InfoLayout } from "@/components/info-layout";

export const metadata = {
  title: "Size Guide | OFFRACK",
  description: "Placeholder garment measurement tables for OFFRACK tops, outerwear, bottoms, and footwear.",
};

const apparelRows = [
  { size: "XS", chest: "[Add cm/in]", waist: "[Add cm/in]", length: "[Add cm/in]" },
  { size: "S", chest: "[Add cm/in]", waist: "[Add cm/in]", length: "[Add cm/in]" },
  { size: "M", chest: "[Add cm/in]", waist: "[Add cm/in]", length: "[Add cm/in]" },
  { size: "L", chest: "[Add cm/in]", waist: "[Add cm/in]", length: "[Add cm/in]" },
  { size: "XL", chest: "[Add cm/in]", waist: "[Add cm/in]", length: "[Add cm/in]" },
];

const denimRows = [
  { size: "28", waist: "[Add cm/in]", hip: "[Add cm/in]", inseam: "[Add cm/in]" },
  { size: "30", waist: "[Add cm/in]", hip: "[Add cm/in]", inseam: "[Add cm/in]" },
  { size: "32", waist: "[Add cm/in]", hip: "[Add cm/in]", inseam: "[Add cm/in]" },
  { size: "34", waist: "[Add cm/in]", hip: "[Add cm/in]", inseam: "[Add cm/in]" },
];

export default function SizeGuidePage() {
  return (
    <InfoLayout
      title="Size Guide"
      description="Placeholder measurement tables—replace bracketed values with final garment-flat specs."
      activeHref="/size-guide"
    >
      <div className="space-y-8">
        <section className="overflow-hidden rounded-3xl border border-hairline bg-paper p-6 md:p-8">
          <h2 className="text-display-s">Tops, Knitwear &amp; Outerwear (Placeholder)</h2>
          <p className="mt-1 text-xs text-muted">Measured flat across the garment. Expect a relaxed, boxy drape.</p>
          <div className="mt-5 overflow-x-auto">
            <table className="w-full min-w-[460px] text-left text-sm">
              <thead>
                <tr className="border-b border-hairline text-xs tracking-wider text-muted uppercase">
                  <th className="py-3 pr-4">Size</th>
                  <th className="py-3 pr-4">Chest</th>
                  <th className="py-3 pr-4">Waist</th>
                  <th className="py-3">Length</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-hairline">
                {apparelRows.map((row) => (
                  <tr key={row.size}>
                    <td className="py-3 pr-4 font-medium">{row.size}</td>
                    <td className="py-3 pr-4 text-muted">{row.chest}</td>
                    <td className="py-3 pr-4 text-muted">{row.waist}</td>
                    <td className="py-3 text-muted">{row.length}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="overflow-hidden rounded-3xl border border-hairline bg-paper p-6 md:p-8">
          <h2 className="text-display-s">Denim &amp; Waist Sizing (Placeholder)</h2>
          <div className="mt-5 overflow-x-auto">
            <table className="w-full min-w-[460px] text-left text-sm">
              <thead>
                <tr className="border-b border-hairline text-xs tracking-wider text-muted uppercase">
                  <th className="py-3 pr-4">Size</th>
                  <th className="py-3 pr-4">Waist</th>
                  <th className="py-3 pr-4">Hip</th>
                  <th className="py-3">Inseam</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-hairline">
                {denimRows.map((row) => (
                  <tr key={row.size}>
                    <td className="py-3 pr-4 font-medium">{row.size}</td>
                    <td className="py-3 pr-4 text-muted">{row.waist}</td>
                    <td className="py-3 pr-4 text-muted">{row.hip}</td>
                    <td className="py-3 text-muted">{row.inseam}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </InfoLayout>
  );
}
