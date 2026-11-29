import type { ReactNode } from "react";

/**
 * Frames a live, interactive apiuikit render inside a docs page, so it reads
 * as an example rather than as part of the page itself. not-prose keeps the
 * typography plugin's element styles off apiuikit's markup.
 */
export default function LivePreview({
  title = "Live preview",
  children,
}: {
  title?: string;
  children: ReactNode;
}) {
  return (
    <figure className="not-prose my-6 overflow-hidden rounded-xl border border-chrome-border">
      <figcaption className="border-b border-chrome-border bg-chrome-elevated px-4 py-2 text-xs font-medium tracking-wide text-ink-faint uppercase">
        {title}
      </figcaption>
      <div className="flex flex-col gap-4 bg-chrome-bg p-4">{children}</div>
    </figure>
  );
}
