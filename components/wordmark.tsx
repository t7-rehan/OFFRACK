import Image from "next/image";
import Link from "next/link";

type WordmarkProps = {
  className?: string;
  /** Height utility for the logo image. Width follows the native aspect ratio. */
  sizeClassName?: string;
  /** Use "light" on dark backgrounds. */
  tone?: "dark" | "light";
  priority?: boolean;
  onNavigate?: () => void;
};

export function Wordmark({
  className = "",
  sizeClassName = "h-[18px] sm:h-5 md:h-7",
  tone = "dark",
  priority = false,
  onNavigate,
}: WordmarkProps) {
  return (
    <Link
      href="/"
      aria-label="OFFRACK home"
      onClick={onNavigate}
      className={`inline-flex h-11 items-center ${className}`}
    >
      <Image
        src="/brand/offrack-wordmark.svg"
        alt=""
        width={460}
        height={64}
        priority={priority}
        unoptimized
        className={`w-auto ${sizeClassName} ${tone === "light" ? "brightness-0 invert" : ""}`}
      />
    </Link>
  );
}
