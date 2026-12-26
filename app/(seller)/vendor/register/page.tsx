import type { Metadata } from "next";
import Link from "next/link";
import { FileText, Headset, Megaphone, Rocket, Search, ShoppingCart, Upload, type LucideIcon } from "lucide-react";
import { VendorFaq } from "@/components/auth/vendor-faq";
import { VendorRegisterForm } from "@/components/auth/vendor-register-form";
import { AppleIcon, PlayStoreIcon } from "@/components/brand-icons";
import { HelpCards } from "@/components/help-cards";
import { ImagePlaceholder } from "@/components/image-placeholder";
import { Wordmark } from "@/components/wordmark";

export const metadata: Metadata = { title: "Vendor registration" };

const wrap = "mx-auto max-w-310 px-8";

const PERKS: Array<{ title: string; desc: string; icon: LucideIcon }> = [
  { title: "Easy Onboarding", desc: "Start selling quickly with our user-friendly onboarding process designed to get you up and running fast.", icon: Rocket },
  { title: "24/7 Support", desc: "Get round-the-clock support from our dedicated team to resolve any issues and assist you anytime.", icon: Headset },
  { title: "SEO Friendly", desc: "Enjoy enhanced search visibility with our SEO-friendly platform, driving more traffic to your listings.", icon: Search },
  { title: "Free Marketing", desc: "Benefit from our extensive, no-cost marketing efforts to boost your visibility and sales.", icon: Megaphone },
];

const STEPS: Array<{ title: string; desc: string; icon: LucideIcon }> = [
  { title: "Get Registered", desc: "Sign up easily and create your seller account in just a few minutes. It’s fast and simple to get started.", icon: FileText },
  { title: "Upload Products", desc: "List your products with detailed descriptions and high-quality images to attract more buyers effortlessly.", icon: Upload },
  { title: "Start Selling", desc: "Go live and start reaching millions of potential buyers immediately. Watch your sales grow.", icon: ShoppingCart },
];

const navLink =
  "flex h-9.5 items-center rounded-sm px-3.5 font-sans text-ui-lg font-medium leading-none text-ink-soft hover:text-iris-500";

/** VendorRegister.dc.html */
export default function VendorRegisterPage() {
  return (
    <div className="bg-bg">
      {/* HEADER */}
      <header className="sticky top-0 z-40 border-b border-line-soft bg-surface">
        <div className={`${wrap} flex h-18 items-center gap-7`}>
          <Wordmark href="/" size="text-h3" />
          <nav aria-label="Primary" className="ml-2 hidden items-center gap-1.5 md:flex">
            <Link href="/" className={navLink}>Home</Link>
            <Link href="#" className={navLink}>Brands</Link>
            <Link href="#" className={navLink}>Offers</Link>
            <Link href="#" className={navLink}>All Sellers</Link>
            <Link href="#" className={navLink}>Gift Cards</Link>
          </nav>
          <Link
            href="/vendor/login"
            className="ml-auto flex h-11 items-center gap-2 rounded-md bg-iris-500 px-5.5 font-display text-ui font-bold leading-none text-white hover:bg-iris-600 hover:text-white"
          >
            Vendor Login
          </Link>
        </div>
      </header>

      <main>
        {/* REGISTRATION HERO */}
        <section className="border-b border-line-soft bg-linear-120 from-iris-50 to-iris-25">
          <div className={`${wrap} grid grid-cols-1 items-center gap-10 py-12 lg:grid-cols-[340px_1fr]`}>
            <div>
              <h1 className="m-0 font-display text-h1-lg font-extrabold leading-[1.1] tracking-heading text-ink">Vendor Registration</h1>
              <p className="mt-3.5 mb-5 font-sans text-body leading-normal text-muted">
                Create your own store. Already have a store?{" "}
                <Link href="/vendor/login" className="font-semibold">
                  Login
                </Link>
              </p>
              <ImagePlaceholder className="hidden aspect-4/3 w-full rounded-xl lg:block" />
            </div>
            <VendorRegisterForm />
          </div>
        </section>

        {/* WHY SELL */}
        <section className={`${wrap} pt-16 text-center`}>
          <h2 className="m-0 font-display text-h1-lg font-extrabold leading-[1.1] tracking-heading text-ink">Why Sell With Us</h2>
          <p className="mt-3.5 mb-10 font-sans text-body-lg leading-normal text-muted">
            Boost your sales! Join us for a seamless, profitable selling experience.
          </p>
          <div className="grid grid-cols-1 gap-6 text-left sm:grid-cols-2 lg:grid-cols-4">
            {PERKS.map(({ title, desc, icon: Icon }) => (
              <div
                key={title}
                className="rounded-xl border border-line-soft bg-surface px-6 py-6.5 shadow-xs transition-[box-shadow,transform] duration-250 hover:-translate-y-0.75 hover:shadow-md"
              >
                <span className="mb-4.5 flex size-13 items-center justify-center rounded-lg bg-iris-50 text-iris-500">
                  <Icon size={24} strokeWidth={1.8} aria-hidden />
                </span>
                <div className="font-display text-lead font-bold leading-tight text-ink">{title}</div>
                <div className="mt-2.5 font-sans text-ui leading-normal text-muted">{desc}</div>
              </div>
            ))}
          </div>
        </section>

        {/* 3 STEPS */}
        <section className="mt-16 bg-linear-120 from-iris-900 to-iris-700">
          <div className={`${wrap} py-14 text-center`}>
            <h2 className="m-0 font-display text-h1-lg font-extrabold leading-[1.1] tracking-heading text-white">3 Easy Steps To Start Selling</h2>
            <p className="mx-auto mt-3.5 mb-11 max-w-130 font-sans text-body-lg leading-normal text-white/75">
              Register, upload your products with detailed info and images, and reach millions of buyers instantly.
            </p>
            <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
              {STEPS.map(({ title, desc, icon: Icon }) => (
                <div key={title} className="text-center">
                  <span className="mx-auto mb-4.5 flex size-16 items-center justify-center rounded-xl bg-white/12 text-white">
                    <Icon size={24} strokeWidth={1.8} aria-hidden />
                  </span>
                  <div className="font-display text-subtitle font-bold leading-tight text-white">{title}</div>
                  <div className="mx-auto mt-2.5 max-w-70 font-sans text-ui leading-relaxed text-white/72">{desc}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* APP DOWNLOAD */}
        <section className={`${wrap} pt-14`}>
          <div className="grid grid-cols-1 items-center gap-10 rounded-2xl border border-iris-100 bg-iris-50 px-11 py-10 md:grid-cols-[280px_1fr]">
            <div aria-hidden className="mx-auto h-65 w-45 overflow-hidden rounded-2xl border-6 border-ink bg-ink">
              <div className="size-full rounded-xl bg-linear-160 from-iris-500 to-iris-900" />
            </div>
            <div>
              <h2 className="m-0 font-display text-h3 font-extrabold leading-[1.15] tracking-heading text-ink">Download Free Vendor App</h2>
              <p className="mt-3.5 mb-6 max-w-115 font-sans text-body leading-relaxed text-muted">
                Download our free seller app and start reaching millions of buyers on the go. Easy setup, manage listings, and
                boost sales anywhere.
              </p>
              <div className="flex gap-3">
                <div className="flex h-12 items-center gap-2.25 rounded-md bg-ink px-4.5 text-white">
                  <PlayStoreIcon />
                  <div>
                    <div className="font-sans text-badge leading-none text-white/70">GET IT ON</div>
                    <div className="mt-0.5 font-sans text-ui font-semibold leading-tight text-white">Google Play</div>
                  </div>
                </div>
                <div className="flex h-12 items-center gap-2.25 rounded-md bg-ink px-4.5 text-white">
                  <AppleIcon />
                  <div>
                    <div className="font-sans text-badge leading-none text-white/70">Download on the</div>
                    <div className="mt-0.5 font-sans text-ui font-semibold leading-tight text-white">App Store</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="mx-auto max-w-225 px-8 pt-16 text-center">
          <h2 className="m-0 font-display text-h1-lg font-extrabold leading-[1.1] tracking-heading text-ink">Frequently Asked Questions</h2>
          <p className="mt-3.5 mb-9 font-sans text-body-lg leading-normal text-muted">
            Got questions about becoming a vendor? Explore our FAQ for answers to common queries about joining our platform.
          </p>
          <VendorFaq />
        </section>

        {/* HELP CARDS */}
        <section className={`${wrap} pt-14`}>
          <HelpCards compact />
        </section>
      </main>

      {/* FOOTER */}
      <footer className="mt-16 bg-ink text-on-dark">
        <div className={`${wrap} grid grid-cols-1 gap-10 py-14 sm:grid-cols-2 lg:grid-cols-[1.6fr_1fr_1fr_1.4fr]`}>
          <div>
            <Wordmark size="text-h3" tone="dark" className="mb-4" />
            <p className="m-0 max-w-65 font-sans text-ui leading-relaxed text-on-dark-muted">
              A curated multi-vendor marketplace bringing independent sellers and beloved brands under one trusted checkout.
            </p>
          </div>
          <FooterCol title="Quick Links" links={["Profile Info", "Featured Products", "Best Selling", "Track Order"]} />
          <FooterCol title="Other" links={["About Us", "Terms & Conditions", "Privacy Policy", "Return Policy"]} />
          <div>
            <div className="mb-4 font-display text-body font-semibold leading-none text-white">Newsletter</div>
            <p className="mb-3.5 font-sans text-ui leading-normal text-on-dark-muted">Subscribe to our channel to get latest updates.</p>
            <div className="flex h-11.5 overflow-hidden rounded-md border border-white/12 bg-white/6">
              <input
                type="email"
                aria-label="Your email address"
                placeholder="Your Email Address"
                className="min-w-0 flex-1 border-none bg-transparent px-3.5 font-sans text-ui leading-none text-white outline-none"
              />
              <button type="button" className="cursor-pointer bg-iris-500 px-4.5 font-sans text-ui font-semibold leading-none text-white hover:bg-iris-600">
                Subscribe
              </button>
            </div>
          </div>
        </div>
        <div className="border-t border-white/8 px-8 py-5.5 text-center font-sans text-small leading-none text-on-dark-faint">
          © 2026 Covet Marketplace. All rights reserved.
        </div>
      </footer>
    </div>
  );
}

function FooterCol({ title, links }: { title: string; links: string[] }) {
  return (
    <div>
      <div className="mb-4 font-display text-body font-semibold leading-none text-white">{title}</div>
      <div className="flex flex-col gap-2.75 font-sans text-ui leading-none">
        {links.map((l) => (
          <Link key={l} href="#" className="text-on-dark-muted hover:text-white">
            {l}
          </Link>
        ))}
      </div>
    </div>
  );
}
