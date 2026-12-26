import { RotateCcw, Shield, Truck, type LucideIcon } from "lucide-react";
import { Wordmark } from "@/components/wordmark";

type Perk = { icon: LucideIcon; text: string };

const SHOPPER_PERKS: Perk[] = [
  { icon: Truck, text: "Free delivery on orders over $50" },
  { icon: Shield, text: "Secure Stripe checkout & buyer protection" },
  { icon: RotateCcw, text: "7-day hassle-free returns" },
];

type Props = {
  tagline?: string;
  perks?: Perk[];
  className?: string;
};

/** Iris gradient brand panel used beside the customer & admin auth cards. */
export function AuthBrandPanel({
  tagline = "One storefront, one checkout, thousands of independent sellers and brands.",
  perks = SHOPPER_PERKS,
  className = "",
}: Props) {
  return (
    <div
      className={`relative flex min-h-130 flex-col justify-between overflow-hidden rounded-2xl bg-linear-140 from-iris-900 via-iris-700 via-55% to-iris-500 px-12 py-13 ${className}`}
    >
      <div aria-hidden className="absolute -top-17.5 -right-10 size-70 rounded-full bg-white/7" />
      <div aria-hidden className="absolute -bottom-22.5 -left-7.5 size-55 rounded-full bg-white/5" />

      <div className="relative">
        <Wordmark size="text-h1" tone="hero" />
        <p className="mt-4.5 max-w-80 font-sans text-body leading-normal text-white/75">{tagline}</p>
      </div>

      <ul className="relative flex flex-col gap-4">
        {perks.map(({ icon: Icon, text }) => (
          <li key={text} className="flex items-center gap-3 text-white">
            <span className="flex size-9.5 flex-none items-center justify-center rounded-md bg-white/14">
              <Icon size={19} strokeWidth={2} aria-hidden />
            </span>
            <span className="font-sans text-ui-lg font-medium leading-snug">{text}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export type { Perk };
