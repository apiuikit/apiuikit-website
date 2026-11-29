"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import type { NavItem, NavSection } from "@/lib/docs";

/** Same rail treatment as the landing page's component gallery: a hairline the
 *  list hangs off, with a brand accent marking the current page. Sections are
 *  plain labels; pages with children nest under their parent. */
export default function DocsNav({ tree }: { tree: NavSection[] }) {
  const pathname = usePathname();
  const current =
    tree.flatMap((s) => flat(s.items)).find((i) => `/docs/${i.slug}` === pathname)
      ?.title ?? "Browse docs";

  const sections = (
    <div className="flex flex-col gap-6">
      {tree.map((section) => (
        <div key={section.title}>
          <p className="text-xs font-medium tracking-wide text-ink-faint uppercase lg:pl-4">
            {section.title}
          </p>
          <ul className="mt-2 flex flex-col border-l border-chrome-border">
            {section.items.map((item) => (
              <NavEntry key={item.slug} item={item} pathname={pathname} />
            ))}
          </ul>
        </div>
      ))}
    </div>
  );

  return (
    <nav aria-label="Documentation">
      {/* Below lg the rail would push the page body off the first screen, so
          it folds into a disclosure, the same pattern as the mobile TOC. */}
      <details className="rounded-lg border border-chrome-border p-4 lg:hidden">
        <summary className="cursor-pointer text-sm font-medium text-ink">
          {current}
        </summary>
        <div className="mt-4">{sections}</div>
      </details>
      <div className="max-lg:hidden">{sections}</div>
    </nav>
  );
}

function flat(items: NavItem[]): NavItem[] {
  return items.flatMap((i) => [i, ...flat(i.children ?? [])]);
}

function NavEntry({
  item,
  pathname,
  depth = 0,
}: {
  item: NavItem;
  pathname: string;
  depth?: number;
}) {
  const href = `/docs/${item.slug}`;
  const isActive = pathname === href;
  const inside = pathname.startsWith(`${href}/`);
  const hasChildren = Boolean(item.children?.length);
  // Open whenever the reader is on this page or one of its children; the
  // chevron lets them peek at the children from anywhere else.
  const [toggled, setToggled] = useState<boolean | null>(null);
  const open = toggled ?? (isActive || inside);

  return (
    <li>
      <div className="flex items-center">
        <Link
          href={href}
          aria-current={isActive ? "page" : undefined}
          // The colour classes live on the inner span: apiuikit's unlayered
          // `a { color: inherit }` would beat Tailwind utilities on the <a>.
          className={`-ml-px block min-w-0 flex-1 rounded-r-md border-l-2 py-2 pr-2 text-sm transition-colors ${
            depth > 0 ? "pl-8" : "pl-4"
          } ${
            isActive
              ? "border-brand-600 bg-chrome-surface"
              : "border-transparent hover:border-chrome-border hover:bg-chrome-surface"
          }`}
        >
          <span
            className={
              isActive || inside ? "font-medium text-ink" : "text-ink-faint"
            }
          >
            {item.title}
          </span>
        </Link>
        {hasChildren && (
          <button
            type="button"
            onClick={() => setToggled(!open)}
            aria-expanded={open}
            aria-label={`${open ? "Collapse" : "Expand"} ${item.title}`}
            className="cursor-pointer rounded-md p-2 text-ink-faint transition-colors hover:bg-chrome-surface hover:text-ink"
          >
            <svg
              viewBox="0 0 16 16"
              aria-hidden
              className={`size-3.5 transition-transform ${open ? "rotate-90" : ""}`}
            >
              <path
                d="M6 3.5 10.5 8 6 12.5"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
        )}
      </div>
      {hasChildren && open && (
        <ul className="flex flex-col">
          {item.children!.map((child) => (
            <NavEntry
              key={child.slug}
              item={child}
              pathname={pathname}
              depth={depth + 1}
            />
          ))}
        </ul>
      )}
    </li>
  );
}
