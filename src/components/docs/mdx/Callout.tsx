import type { ReactNode } from "react";

const TONES = {
  note: {
    label: "Note",
    className: "border-brand-600/40 bg-brand-600/5",
    labelClass: "text-brand-600 dark:text-brand-500",
  },
  tip: {
    label: "Tip",
    className: "border-emerald-600/40 bg-emerald-600/5",
    labelClass: "text-emerald-700 dark:text-emerald-400",
  },
  warning: {
    label: "Warning",
    className: "border-amber-500/50 bg-amber-500/5",
    labelClass: "text-amber-700 dark:text-amber-400",
  },
} as const;

/**
 * An aside in a docs page.
 *
 * ```mdx
 * <Callout type="warning" title="Server rendering">
 *   Raw HTML in descriptions renders as text until hydration.
 * </Callout>
 * ```
 */
export default function Callout({
  type = "note",
  title,
  children,
}: {
  type?: keyof typeof TONES;
  title?: string;
  children: ReactNode;
}) {
  const tone = TONES[type];
  return (
    <aside
      className={`my-6 rounded-lg border-l-4 border-y border-r px-4 py-3 [&>*:first-child]:mt-0 [&>*:last-child]:mb-0 ${tone.className}`}
    >
      <p className={`!mt-0 !mb-1 text-xs font-semibold tracking-wide uppercase ${tone.labelClass}`}>
        {title ?? tone.label}
      </p>
      {children}
    </aside>
  );
}
