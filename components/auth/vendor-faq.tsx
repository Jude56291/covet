"use client";

import { Minus, Plus } from "lucide-react";
import { useId, useState } from "react";

const FAQS = [
  {
    q: "How do I register as a seller?",
    a: "Fill in the Create An Account form above with your email, phone and a password, then add your name and store name. Our team reviews new stores before they go live.",
  },
  {
    q: "How do I upload products?",
    a: "Once your store is approved, use Add New Product in your seller dashboard to add product details, images, pricing and inventory.",
  },
  {
    q: "What are the fees for selling?",
    a: "Covet charges a small per-order commission that varies by category. There are no listing or monthly subscription fees.",
  },
  {
    q: "How do I handle customer inquiries?",
    a: "Customer questions come through the Covet AI support agent, so you can respond quickly from one place.",
  },
  {
    q: "When and how do I get paid?",
    a: "Completed order earnings accumulate in your Vendor Wallet and can be withdrawn to your connected Stripe account on your payout schedule.",
  },
];

export function VendorFaq() {
  const [open, setOpen] = useState<Record<number, boolean>>({});
  const base = useId();
  return (
    <div className="flex flex-col gap-3 text-left">
      {FAQS.map((f, i) => {
        const isOpen = Boolean(open[i]);
        const panelId = `${base}-${i}`;
        return (
          <div key={f.q} className="overflow-hidden rounded-lg border border-line-soft bg-surface">
            <button
              type="button"
              aria-expanded={isOpen}
              aria-controls={panelId}
              onClick={() => setOpen((s) => ({ ...s, [i]: !s[i] }))}
              className="flex w-full cursor-pointer items-center justify-between gap-4 px-5.5 py-4.5 text-left"
            >
              <span className="font-sans text-body-lg font-semibold leading-snug text-ink">{f.q}</span>
              <span
                className={`flex size-7.5 flex-none items-center justify-center rounded-sm transition-colors ${
                  isOpen ? "bg-iris-500 text-white" : "bg-field text-muted"
                }`}
              >
                {isOpen ? <Minus size={18} strokeWidth={2.4} aria-hidden /> : <Plus size={18} strokeWidth={2.4} aria-hidden />}
              </span>
            </button>
            {isOpen && (
              <div id={panelId} className="px-5.5 pb-5 font-sans text-ui-lg leading-relaxed text-muted">
                {f.a}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
