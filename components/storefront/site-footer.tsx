import Link from "next/link";
import { Wordmark } from "@/components/wordmark";
import { AppleIcon, FacebookIcon, InstagramIcon, PlayStoreIcon, XIcon, YouTubeIcon } from "@/components/brand-icons";

const wrap = "mx-auto max-w-page px-cpad";

const QUICK_LINKS = [
  { href: "/search", label: "All products" },
  { href: "/offers", label: "Featured deals" },
  { href: "/sellers", label: "Top sellers" },
  { href: "/search?sort=newest", label: "New arrivals" },
  { href: "/brands", label: "Brands" },
];

const CARE_LINKS = [
  { href: "/help", label: "Help center" },
  { href: "/dashboard/track-order", label: "Track your order" },
  { href: "/help/returns", label: "Returns & refunds" },
  { href: "/help/shipping", label: "Shipping policy" },
  { href: "/help/privacy", label: "Privacy & terms" },
];

const SOCIAL = [
  { label: "Facebook", Icon: FacebookIcon },
  { label: "Instagram", Icon: InstagramIcon },
  { label: "X", Icon: XIcon },
  { label: "YouTube", Icon: YouTubeIcon },
];

/** Storefront footer (Home.dc.html). */
export function SiteFooter() {
  const heading = "mb-4.5 font-display text-body font-semibold leading-none text-white";
  const col = "flex flex-col gap-3 font-sans text-ui-lg leading-none";
  const a = "text-on-dark-muted hover:text-white";
  return (
    <footer className="bg-ink text-on-dark">
      <div className={`${wrap} grid grid-cols-1 gap-10 pt-15 sm:grid-cols-2 lg:grid-cols-[1.6fr_1fr_1fr_1.4fr]`}>
        <div>
          <Wordmark size="text-h3" tone="dark" className="mb-4" />
          <p className="mb-5 max-w-70 font-sans text-ui-lg leading-relaxed text-on-dark-muted">
            A curated multi-vendor marketplace bringing independent sellers and beloved brands under one trusted checkout.
          </p>
          <div className="flex gap-2.5">
            {SOCIAL.map(({ label, Icon }) => (
              <a
                key={label}
                href="#"
                aria-label={label}
                className="flex size-9.5 items-center justify-center rounded-md bg-white/6 text-on-dark transition-colors hover:bg-iris-500 hover:text-white"
              >
                <Icon />
              </a>
            ))}
          </div>
        </div>

        <nav aria-label="Quick links">
          <div className={heading}>Quick Links</div>
          <div className={col}>
            {QUICK_LINKS.map((l) => (
              <Link key={l.label} href={l.href} className={a}>{l.label}</Link>
            ))}
          </div>
        </nav>

        <nav aria-label="Customer care">
          <div className={heading}>Customer Care</div>
          <div className={col}>
            {CARE_LINKS.map((l) => (
              <Link key={l.label} href={l.href} className={a}>{l.label}</Link>
            ))}
          </div>
        </nav>

        <div>
          <div className={heading}>Stay in the loop</div>
          <p className="mb-3.5 font-sans text-ui leading-normal text-on-dark-muted">New drops and members-only deals, weekly.</p>
          <div className="mb-5 flex h-11.5 overflow-hidden rounded-md border border-white/12 bg-white/6">
            <input
              type="email"
              aria-label="Your email address"
              placeholder="Your email address"
              className="min-w-0 flex-1 border-none bg-transparent px-3.5 font-sans text-ui-lg leading-none text-white outline-none"
            />
            <button
              type="button"
              className="cursor-pointer border-none bg-iris-500 px-4.5 font-sans text-ui font-semibold leading-none text-white transition-colors hover:bg-iris-600"
            >
              Subscribe
            </button>
          </div>
          <div className="mb-2.5 font-sans text-micro font-medium uppercase leading-none tracking-caps text-on-dark-faint">Get the app</div>
          <div className="flex gap-2.5">
            <AppBadge icon={<AppleIcon size={18} />} small="Download on the" big="App Store" />
            <AppBadge icon={<PlayStoreIcon size={18} />} small="Get it on" big="Google Play" />
          </div>
        </div>
      </div>

      <div className={`${wrap} mt-11 flex flex-wrap items-center justify-between gap-4 border-t border-white/8 pt-7 pb-8.5`}>
        <div className="font-sans text-small leading-none text-on-dark-faint">© 2026 Covet Marketplace. All rights reserved.</div>
        <div className="flex gap-2" aria-label="Accepted payments">
          {["VISA", "MC", "AMEX", "PAYPAL"].map((p) => (
            <span
              key={p}
              className="flex h-7 w-11 items-center justify-center rounded-xs bg-white/8 font-sans text-badge font-bold leading-none text-on-dark"
            >
              {p}
            </span>
          ))}
        </div>
      </div>
    </footer>
  );
}

function AppBadge({ icon, small, big }: { icon: React.ReactNode; small: string; big: string }) {
  return (
    <div className="flex h-11 items-center gap-2.25 rounded-md border border-white/14 px-3.75 text-white">
      {icon}
      <div>
        <div className="font-sans text-badge leading-none text-on-dark-muted">{small}</div>
        <div className="mt-0.5 font-sans text-meta font-semibold leading-tight text-white">{big}</div>
      </div>
    </div>
  );
}
