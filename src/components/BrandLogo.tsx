import Image from "next/image";
import Link from "next/link";

type BrandLogoProps = {
  variant?: "header" | "footer";
  className?: string;
};

/** Header: horizontal lockup `SoftioGenix-Header-Logo.jpg`. Footer: vertical `softigenix-logo-dark.jpg`. */
const HEADER_W = 923;
const HEADER_H = 314;
const FOOTER_W = 427;
const FOOTER_H = 399;

const styles = {
  header: {
    img: "h-10 w-auto max-w-[min(100%,16rem)] object-contain object-left sm:h-11 md:h-12 lg:h-[3.35rem] xl:h-14 2xl:h-[3.75rem]",
  },
  footer: {
    img: "h-[5.5rem] w-auto object-contain sm:h-28 md:h-32",
  },
} as const;

export function BrandLogo({ variant = "header", className = "" }: BrandLogoProps) {
  const s = styles[variant];
  const isHeader = variant === "header";

  return (
    <Link
      href="/"
      className={`inline-flex items-center focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 focus-visible:ring-offset-2 focus-visible:ring-offset-[#f4f4f2] ${className}`}
      aria-label="Softigenix Technologies — Home"
    >
      <Image
        src={isHeader ? "/softigenix-header-logo.jpg" : "/softigenix-logo-dark.jpg"}
        alt="Softigenix — AI and enterprise technology"
        width={isHeader ? HEADER_W : FOOTER_W}
        height={isHeader ? HEADER_H : FOOTER_H}
        className={s.img}
        priority={isHeader}
        sizes={
          isHeader
            ? "(max-width: 640px) 180px, (max-width: 1024px) 220px, 280px"
            : "(max-width: 640px) 200px, 240px"
        }
      />
    </Link>
  );
}
