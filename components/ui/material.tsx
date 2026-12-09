import Image from "next/image";
import { materials, type MaterialId } from "@/data/materials";

type MaterialStripProps = {
  material: MaterialId;
  className?: string;
};

/** Thin real-fabric divider placed between homepage sections. Decorative only. */
export function MaterialStrip({ material, className = "" }: MaterialStripProps) {
  return (
    <div aria-hidden="true" className={`relative h-5 w-full overflow-hidden bg-sand md:h-7 ${className}`}>
      <Image src={materials[material].image} alt="" fill sizes="100vw" className="object-cover" />
    </div>
  );
}

type MaterialSwatchProps = {
  material: MaterialId;
  className?: string;
};

/** Round fabric chip. Size comes from `className`. */
export function MaterialSwatch({ material, className = "size-10" }: MaterialSwatchProps) {
  return (
    <span
      aria-hidden="true"
      className={`relative inline-block shrink-0 overflow-hidden rounded-full border border-foreground/10 bg-sand ${className}`}
    >
      <Image src={materials[material].image} alt="" fill sizes="64px" className="object-cover" />
    </span>
  );
}

/** Full-bleed fabric photo for use as a section backdrop. Parent must be `relative`. */
export function MaterialBackdrop({ material }: { material: MaterialId }) {
  return (
    <Image
      src={materials[material].image}
      alt=""
      aria-hidden="true"
      fill
      sizes="100vw"
      className="object-cover"
    />
  );
}
