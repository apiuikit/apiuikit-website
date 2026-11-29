import Link from "next/link";
import type { ReactNode } from "react";

/**
 * Shared building blocks for the landing sections, following the Stitch
 * "Technical Precision" spec: mono eyebrows, 4px-radius controls, 8px cards,
 * component tags rendered as JSX.
 */

export function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <p className="flex items-center gap-2 font-mono text-[11px] font-bold tracking-[0.08em] text-brand-600 uppercase dark:text-brand-500">
      <span aria-hidden className="h-px w-4 bg-current" />
      {children}
    </p>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  lede,
  center = false,
}: {
  eyebrow: string;
  title: ReactNode;
  lede?: ReactNode;
  center?: boolean;
}) {
  return (
    <div className={center ? "mx-auto max-w-2xl text-center [&>p:first-child]:justify-center" : "max-w-2xl"}>
      <Eyebrow>{eyebrow}</Eyebrow>
      <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-balance text-ink-strong sm:text-4xl">
        {title}
      </h2>
      {lede && <p className="mt-3 text-base text-pretty text-ink-faint">{lede}</p>}
    </div>
  );
}

export function ArrowIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 16 16"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M2.5 8h11M9.5 4l4 4-4 4" />
    </svg>
  );
}

const BUTTON_BASE =
  "inline-flex h-10 items-center justify-center gap-2 rounded px-5 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600";

/**
 * Inline colour on every variant: apiuikit/style.css ships an unlayered
 * `a { color: inherit }` that outranks any Tailwind text-* utility.
 */
export function ButtonLink({
  href,
  children,
  variant = "primary",
  className = "",
}: {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary";
  className?: string;
}) {
  const isExternal = href.startsWith("http") || href.startsWith("mailto:");
  const styles =
    variant === "primary"
      ? "border border-white/10 bg-brand-600 hover:bg-[#388bfd]"
      : "border border-chrome-border bg-chrome-elevated hover:border-ink-faint";
  return (
    <Link
      href={href}
      className={`${BUTTON_BASE} ${styles} ${className}`}
      style={{ color: variant === "primary" ? "#ffffff" : "var(--ink-strong)" }}
      {...(isExternal &&
        !href.startsWith("mailto:") && { target: "_blank", rel: "noopener noreferrer" })}
    >
      {children}
    </Link>
  );
}

/** A component's JSX tag as a solid brand badge, e.g. `<OpenAPIEndpoint />`. */
export function ComponentTag({
  name,
  className = "",
}: {
  name: string;
  className?: string;
}) {
  return (
    <span
      className={`inline-block rounded-sm bg-brand-600 px-1.5 py-0.5 font-mono text-[11px] leading-[14px] font-bold whitespace-nowrap ${className}`}
      style={{ color: "#ffffff" }}
    >
      {`<${name} />`}
    </span>
  );
}

const VERB_COLORS: Record<string, string> = {
  GET: "var(--color-verb-get)",
  POST: "var(--color-verb-post)",
  PUT: "var(--color-verb-put)",
  DELETE: "var(--color-verb-delete)",
  DEL: "var(--color-verb-delete)",
  SEND: "var(--color-verb-async)",
  RECV: "var(--color-verb-async)",
  WSS: "var(--color-verb-async)",
};

/** Static HTTP-verb chip for landing chrome (not apiuikit's own badge). */
export function VerbChip({ verb }: { verb: string }) {
  const color = VERB_COLORS[verb] ?? "var(--ink-faint)";
  return (
    <span
      className="inline-block shrink-0 rounded border px-1.5 py-px font-mono text-[10px] leading-4 font-bold tracking-wide"
      style={{
        color,
        borderColor: `color-mix(in srgb, ${color} 40%, transparent)`,
        backgroundColor: `color-mix(in srgb, ${color} 12%, transparent)`,
      }}
    >
      {verb}
    </span>
  );
}

/** Editor/browser title bar. `children` sits after the traffic lights. */
export function WindowBar({
  children,
  className = "",
}: {
  children?: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`flex items-center gap-3 border-b border-chrome-border bg-chrome-elevated px-3 py-2 ${className}`}
    >
      <span aria-hidden className="flex shrink-0 gap-1.5">
        <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
      </span>
      {children}
    </div>
  );
}

/** Wraps a live component in the inspection outline + floating tag. */
export function Inspect({ tag, children }: { tag: string; children: ReactNode }) {
  return (
    <div className="inspect">
      <ComponentTag name={tag} className="inspect-tag" />
      {children}
    </div>
  );
}
