import Link from "next/link";
import type { ReactNode } from "react";

/** A grid of link cards: `<CardGrid><Card href title>blurb</Card></CardGrid>`. */
export function CardGrid({ children }: { children: ReactNode }) {
  return <div className="not-prose my-6 grid gap-4 sm:grid-cols-2">{children}</div>;
}

export function Card({
  href,
  title,
  children,
}: {
  href: string;
  title: string;
  children?: ReactNode;
}) {
  return (
    // docs-card opts out of the brand link colour .docs-prose gives every <a>
    // (globals.css), so the card reads as a surface rather than a link.
    <Link
      href={href}
      className="docs-card block rounded-lg border border-chrome-border px-4 py-3 transition-colors hover:bg-chrome-surface"
    >
      <span className="block font-medium text-ink">{title}</span>
      {children && <span className="mt-1 block text-sm text-ink-faint">{children}</span>}
    </Link>
  );
}
