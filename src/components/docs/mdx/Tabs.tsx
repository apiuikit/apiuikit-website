"use client";

import {
  Children,
  isValidElement,
  useId,
  useState,
  type ReactElement,
  type ReactNode,
} from "react";

interface TabProps {
  label: string;
  children: ReactNode;
}

/** One panel of a `<Tabs>` group. Renders nothing on its own. */
export function Tab({ children }: TabProps) {
  return <>{children}</>;
}

/**
 * Alternatives for the same step, e.g. package managers or frameworks.
 *
 * ```mdx
 * <Tabs>
 *   <Tab label="npm">```bash npm i apiuikit```</Tab>
 *   <Tab label="pnpm">```bash pnpm add apiuikit```</Tab>
 * </Tabs>
 * ```
 *
 * Every panel is server-rendered and the inactive ones are only hidden, so
 * all of the code stays in the HTML for search and for "View source".
 */
export function Tabs({ children }: { children: ReactNode }) {
  const tabs = Children.toArray(children).filter(
    (child): child is ReactElement<TabProps> => isValidElement(child),
  );
  const [active, setActive] = useState(0);
  const id = useId();

  return (
    <div className="my-6">
      <div role="tablist" className="not-prose flex gap-1 border-b border-chrome-border">
        {tabs.map((tab, i) => (
          <button
            key={tab.props.label}
            type="button"
            role="tab"
            id={`${id}-tab-${i}`}
            aria-selected={i === active}
            aria-controls={`${id}-panel-${i}`}
            onClick={() => setActive(i)}
            className={`-mb-px cursor-pointer border-b-2 px-3 py-2 text-sm transition-colors ${
              i === active
                ? "border-brand-600 font-medium text-ink"
                : "border-transparent text-ink-faint hover:text-ink"
            }`}
          >
            {tab.props.label}
          </button>
        ))}
      </div>
      {tabs.map((tab, i) => (
        <div
          key={tab.props.label}
          role="tabpanel"
          id={`${id}-panel-${i}`}
          aria-labelledby={`${id}-tab-${i}`}
          hidden={i !== active}
          className="[&>*:first-child]:mt-3"
        >
          {tab.props.children}
        </div>
      ))}
    </div>
  );
}
