import Link from "next/link";
import { ChevronRight } from "lucide-react";
import type { ReactNode } from "react";

type Props = {
  title: ReactNode;
  subtitle?: string;
  href?: string;
  linkLabel?: string;
  /** "rail" = smaller heading with a bottom rule (category rails). */
  variant?: "section" | "rail";
  id?: string;
};

export function SectionHeader({ title, subtitle, href, linkLabel = "View all", variant = "section", id }: Props) {
  const rail = variant === "rail";
  return (
    <div
      className={
        rail
          ? "mb-5.5 flex items-center justify-between border-b border-line pb-4"
          : "mb-6 flex items-end justify-between gap-4"
      }
    >
      <div>
        <h2
          id={id}
          className={`m-0 font-display font-bold leading-[1.1] tracking-heading text-ink ${rail ? "text-h2-sm" : "text-h2"}`}
        >
          {title}
        </h2>
        {subtitle && <p className="mt-2.25 font-sans text-body leading-none text-muted">{subtitle}</p>}
      </div>
      {href && <ViewAll href={href} label={linkLabel} small={rail} />}
    </div>
  );
}

export function ViewAll({ href, label = "View all", small }: { href: string; label?: string; small?: boolean }) {
  return (
    <Link
      href={href}
      className={`flex flex-none items-center gap-1.5 whitespace-nowrap font-sans font-semibold leading-none ${small ? "text-ui" : "text-ui-lg"}`}
    >
      {label}
      <ChevronRight size={small ? 15 : 16} aria-hidden />
    </Link>
  );
}
