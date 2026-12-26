import Link from "next/link";

const cx = (...c: Array<string | false | undefined>) => c.filter(Boolean).join(" ");

type Props = {
  /** Text-size token class, e.g. "text-logo". */
  size?: string;
  /** "light" = ink text + iris period; "dark" = white text on dark surfaces. */
  tone?: "light" | "dark" | "hero";
  href?: string;
  className?: string;
};

/** "Covet." — Sora 800 with a colored period (design system §1). */
export function Wordmark({ size = "text-logo", tone = "light", href, className }: Props) {
  const text = tone === "light" ? "text-ink hover:text-ink" : "text-white hover:text-white";
  const dot = tone === "light" ? "text-iris-500" : tone === "hero" ? "text-iris-300" : "text-iris-400";
  const body = (
    <>
      Covet<span className={dot}>.</span>
    </>
  );
  const cls = cx("flex-none font-display font-extrabold leading-none tracking-display", size, text, className);
  return href ? (
    <Link href={href} className={cls} aria-label="Covet home">
      {body}
    </Link>
  ) : (
    <div className={cls}>{body}</div>
  );
}
