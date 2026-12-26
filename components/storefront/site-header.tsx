import Link from "next/link";
import { ChevronDown, PackageOpen, Search, Truck, User } from "lucide-react";
import { Suspense } from "react";
import { auth } from "@/auth";
import { Wordmark } from "@/components/wordmark";
import { getDepartments } from "@/lib/catalog/queries";
import { homeFor } from "@/lib/auth/routes";
import { FREE_DELIVERY_THRESHOLD } from "@/lib/store/shop";
import { CartPopover, HeaderWishlist, NavLinks } from "./header-actions";
import { NavCategoryMenu } from "./mega-menu";

const wrap = "mx-auto max-w-page px-cpad";

/** Storefront chrome: utility bar → sticky header → category mega-nav (Home.dc.html). */
export async function SiteHeader() {
  const departments = await getDepartments();
  return (
    <>
      <UtilityBar />
      <header className="sticky top-0 z-40 border-b border-line-soft bg-surface">
        <div className={`${wrap} flex h-20 items-center gap-7`}>
          <Wordmark href="/" size="text-logo" />

          <form
            action="/search"
            role="search"
            className="hidden h-12 flex-1 items-center overflow-hidden rounded-md border border-line bg-field transition-[border-color,box-shadow] duration-200 focus-within:border-iris-500 focus-within:ring-3 focus-within:ring-iris-100 md:flex"
          >
            <label className="relative flex h-full items-center border-r border-line">
              <span className="sr-only">Category</span>
              <select
                name="category"
                defaultValue=""
                className="h-full cursor-pointer appearance-none bg-transparent pr-9 pl-4 font-sans text-ui font-medium leading-none text-ink-soft outline-none"
              >
                <option value="">All Categories</option>
                {departments.map((d) => (
                  <option key={d.id} value={d.slug}>
                    {d.name}
                  </option>
                ))}
              </select>
              <ChevronDown size={15} className="pointer-events-none absolute right-3.5 text-muted" aria-hidden />
            </label>
            <input
              type="search"
              name="q"
              aria-label="Search products, brands and sellers"
              placeholder="Search products, brands and sellers…"
              className="h-full min-w-0 flex-1 border-none bg-transparent px-4 font-sans text-body leading-none text-ink outline-none"
            />
            <button
              type="submit"
              aria-label="Search"
              className="flex h-full cursor-pointer items-center justify-center bg-iris-500 px-5 text-white transition-colors duration-200 hover:bg-iris-600"
            >
              <Search size={19} aria-hidden />
            </button>
          </form>

          <div className="ml-auto flex flex-none items-center gap-2 md:ml-0">
            <HeaderWishlist />
            <Suspense fallback={<AccountLink href="/login" label="Account" />}>
              <AccountButton />
            </Suspense>
            <CartPopover />
          </div>
        </div>
      </header>

      <nav aria-label="Primary" className="hidden border-b border-line-soft bg-surface lg:block">
        <div className={`${wrap} flex h-13.5 items-center gap-2`}>
          <NavCategoryMenu departments={departments} />
          <NavLinks />
          <Link
            href="/vendor/register"
            className="ml-auto flex items-center gap-2 font-sans text-ui font-medium leading-none text-success-solid hover:text-success"
          >
            <PackageOpen size={16} aria-hidden />
            Sell on Covet — open a store free
          </Link>
        </div>
      </nav>
    </>
  );
}

function UtilityBar() {
  const link = "text-on-dark hover:text-white";
  return (
    <div className="bg-ink text-on-dark">
      <div className={`${wrap} flex h-10 items-center justify-between font-sans text-small leading-none`}>
        <div className="flex items-center gap-2">
          <Truck size={14} className="text-iris-400" aria-hidden />
          <span>
            Free delivery on orders over <span className="font-semibold text-white">${FREE_DELIVERY_THRESHOLD}</span>
          </span>
        </div>
        <nav aria-label="Utility" className="hidden items-center gap-6.5 md:flex">
          <Link href="/vendor/register" className={link}>Sell on Covet</Link>
          <Link href="/dashboard/track-order" className={link}>Track order</Link>
          <Link href="/help" className={link}>Help Center</Link>
        </nav>
      </div>
    </div>
  );
}

/** Reads the session, so it streams inside Suspense (the rest of the header is static). */
async function AccountButton() {
  const session = await auth();
  const user = session?.user;
  if (!user) return <AccountLink href="/login" label="Account" />;
  const first = user.name?.split(" ")[0] ?? "there";
  return (
    <Link
      href={homeFor(user.role, user.vendorStatus)}
      aria-label={`Your dashboard, signed in as ${user.name ?? "you"}`}
      className="flex items-center gap-2.5 rounded-md px-2 py-1.5 transition-colors duration-200 hover:bg-field"
    >
      <span className="flex size-9.5 flex-none items-center justify-center rounded-full bg-linear-135 from-iris-100 to-iris-50 text-iris-500">
        <User size={20} aria-hidden />
      </span>
      <span className="hidden text-left sm:block">
        <span className="mb-0.75 block max-w-28 truncate font-sans text-micro leading-none text-muted">Hello, {first}</span>
        <span className="flex items-center gap-1 font-display text-ui font-semibold leading-none text-ink">
          Dashboard
          <ChevronDown size={14} className="text-muted" aria-hidden />
        </span>
      </span>
    </Link>
  );
}

function AccountLink({ href, label, ariaLabel }: { href: string; label: string; ariaLabel?: string }) {
  return (
    <Link
      href={href}
      aria-label={ariaLabel ?? label}
      className="flex flex-col items-center gap-0.75 rounded-md px-2.5 py-1.5 text-ink-soft transition-colors duration-200 hover:bg-field hover:text-ink-soft"
    >
      <User size={21} aria-hidden />
      <span className="max-w-20 truncate font-sans text-micro font-medium leading-none text-muted">{label}</span>
    </Link>
  );
}
