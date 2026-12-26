import Link from "next/link";
import type { LucideIcon } from "lucide-react";

type Props = {
  icon: LucideIcon;
  title: string;
  message: string;
  action?: { label: string; href: string };
};

/** Empty state (design system §10): icon + message + primary action. */
export function EmptyState({ icon: Icon, title, message, action }: Props) {
  return (
    <div className="flex flex-col items-center justify-center gap-4 px-cpad py-20 text-center">
      <span className="flex size-15 items-center justify-center rounded-lg bg-iris-50 text-iris-400">
        <Icon size={28} strokeWidth={1.7} aria-hidden />
      </span>
      <div>
        <div className="font-display text-lead font-bold leading-tight text-ink">{title}</div>
        <p className="mx-auto mt-2 max-w-110 font-sans text-body leading-normal text-muted">{message}</p>
      </div>
      {action && (
        <Link
          href={action.href}
          className="flex h-11 items-center rounded-md bg-iris-500 px-6 font-display text-ui font-bold leading-none text-white transition-colors hover:bg-iris-600 hover:text-white"
        >
          {action.label}
        </Link>
      )}
    </div>
  );
}
