"use client";

import Link from "next/link";
import { ChevronDown, ChevronRight, LayoutGrid } from "lucide-react";
import { useState } from "react";
import type { Department } from "@/lib/catalog/types";

/** Group columns (title + leaf links) for one department. Shared by the nav menu and the hero rail. */
export function DepartmentGroups({ department, size = "md" }: { department: Department; size?: "md" | "lg" }) {
  const lg = size === "lg";
  return (
    <div className={`flex flex-wrap items-start ${lg ? "gap-x-11.5 gap-y-6.5" : "gap-x-10 gap-y-6"}`}>
      {department.groups.map((g) => (
        <div key={g.id} className={lg ? "min-w-39.5" : "min-w-32.5"}>
          <h4 className={`m-0 font-display font-bold leading-none text-ink ${lg ? "mb-4 text-body-lg" : "mb-3.5 text-body"}`}>
            <Link href={`/category/${g.slug}`} className="text-ink hover:text-iris-500">
              {g.name}
            </Link>
          </h4>
          <ul className={`flex flex-col ${lg ? "gap-3" : "gap-2.75"}`}>
            {g.items.map((it) => (
              <li key={it.id}>
                <Link
                  href={`/category/${it.slug}`}
                  className={`font-sans leading-none text-muted hover:text-iris-500 ${lg ? "text-ui-lg" : "text-ui"}`}
                >
                  {it.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}

/** Department list row (left column of mega-menus). */
export function DepartmentRow({ department, active, onActivate }: { department: Department; active: boolean; onActivate: () => void }) {
  return (
    <Link
      href={`/category/${department.slug}`}
      onMouseEnter={onActivate}
      onFocus={onActivate}
      className={`flex items-center justify-between gap-2.5 rounded-md px-3.5 py-2.75 font-sans text-ui-lg leading-none transition-colors duration-150 ${
        active ? "bg-iris-50 font-semibold text-iris-500" : "font-medium text-ink-soft hover:text-ink-soft"
      }`}
    >
      <span>{department.name}</span>
      <ChevronRight size={15} className={active ? "text-iris-500" : "text-line-strong"} aria-hidden />
    </Link>
  );
}

/** "All Categories" button in the mega-nav with a hover panel (padding bridge, no margin gap). */
export function NavCategoryMenu({ departments }: { departments: Department[] }) {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const current = departments[active];

  return (
    <div
      className="relative mr-3.5"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
      onKeyDown={(e) => e.key === "Escape" && setOpen(false)}
      onBlur={(e) => !e.currentTarget.contains(e.relatedTarget as Node) && setOpen(false)}
    >
      <button
        type="button"
        aria-expanded={open}
        aria-haspopup="true"
        onClick={() => setOpen((o) => !o)}
        className="flex h-9.5 cursor-pointer items-center gap-2.5 rounded-md bg-ink px-4.5 font-sans text-ui-lg font-semibold leading-none text-white"
      >
        <LayoutGrid size={17} aria-hidden />
        All Categories
        <ChevronDown size={15} aria-hidden />
      </button>

      {/* padding-top is the bridge between button and panel */}
      <div
        className={`absolute top-full left-0 z-60 pt-2.5 transition-[opacity,transform] duration-150 ${
          open ? "visible translate-y-0 opacity-100" : "pointer-events-none invisible -translate-y-2 opacity-0"
        }`}
      >
        <div className="grid w-165 grid-cols-[236px_1fr] overflow-hidden rounded-xl border border-line-soft bg-surface shadow-lg">
          <div className="max-h-105 overflow-y-auto border-r border-line-soft bg-iris-25 p-3">
            {departments.map((d, i) => (
              <DepartmentRow key={d.id} department={d} active={i === active} onActivate={() => setActive(i)} />
            ))}
          </div>
          <div className="max-h-105 overflow-y-auto px-7 py-6.5">{current && <DepartmentGroups department={current} />}</div>
        </div>
      </div>
    </div>
  );
}
