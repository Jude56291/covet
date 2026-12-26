import Link from "next/link";
import { Building2, CircleHelp, MessageCircle, Newspaper, type LucideIcon } from "lucide-react";

const CARDS: Array<{ title: string; sub: string; icon: LucideIcon }> = [
  { title: "About us", sub: "Know more about our company", icon: Building2 },
  { title: "Contact Us", sub: "We are here to help", icon: MessageCircle },
  { title: "FAQ", sub: "Get all your answers", icon: CircleHelp },
  { title: "Blog", sub: "Check our latest posts", icon: Newspaper },
];

/** The four help cards shown above the footer on storefront & seller pages. */
export function HelpCards({ compact = false }: { compact?: boolean }) {
  return (
    <div className={compact ? "grid grid-cols-2 gap-5 lg:grid-cols-4" : "grid grid-cols-[repeat(auto-fit,minmax(240px,1fr))] gap-5"}>
      {CARDS.map(({ title, sub, icon: Icon }) => (
        <Link
          key={title}
          href="#"
          className={`flex flex-col items-center gap-3.5 rounded-xl border border-line-soft bg-surface text-center shadow-xs transition-[box-shadow,transform] duration-250 hover:-translate-y-0.75 hover:shadow-md ${compact ? "px-5.5 py-7.5" : "px-6 py-8"}`}
        >
          <span
            className={`flex items-center justify-center rounded-lg bg-iris-50 text-iris-500 ${compact ? "size-13" : "size-14"}`}
          >
            <Icon size={22} strokeWidth={1.9} aria-hidden />
          </span>
          <div>
            <div className={`font-display font-bold leading-[1.1] text-ink ${compact ? "text-body-lg" : "text-lead"}`}>{title}</div>
            <div className={`mt-1.75 font-sans leading-snug text-muted ${compact ? "text-small" : "text-ui"}`}>{sub}</div>
          </div>
        </Link>
      ))}
    </div>
  );
}
