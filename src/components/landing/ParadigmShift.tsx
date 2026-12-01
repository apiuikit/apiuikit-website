import { SectionHeading } from "./ui";

// Every claim on the right maps to something shipped: composable sections
// (docs/sections), the theme config (docs/configuration#theme), server
// rendering in MDX/SSG (docs/mdx), and the spec living in your own repo.
const PORTAL = [
  {
    title: "Two sites, one product",
    body: "Guides live at docs.you.com while the API reference sits on a separate portal.",
  },
  {
    title: "Search that stops at the border",
    body: "Site search indexes your guides or your reference, never both together.",
  },
  {
    title: "Someone else's layout",
    body: "You inherit the portal's navigation, CSS and two-pane assumptions.",
  },
  {
    title: "A second pipeline",
    body: "The reference ships on its own build, out of step with the guides around it.",
  },
];

const COMPONENTS = [
  {
    title: "Reference beside the prose",
    body: "Drop an endpoint or schema right where the guide explains it.",
  },
  {
    title: "Your design, not ours",
    body: "Theme colours for light and dark so every component matches your site.",
  },
  {
    title: "Indexed with the rest of your docs",
    body: "Static site generators render endpoints and schemas into the HTML at build time.",
  },
  {
    title: "One repo, one review",
    body: "The spec and the guides that use it change in the same pull request.",
  },
];

function Row({
  title,
  body,
  good,
}: {
  title: string;
  body: string;
  good: boolean;
}) {
  return (
    <li className="flex gap-3">
      <span
        aria-hidden
        className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded font-mono text-xs font-bold"
        style={{
          color: good ? "var(--color-verb-get)" : "var(--color-verb-delete)",
          backgroundColor: `color-mix(in srgb, ${
            good ? "var(--color-verb-get)" : "var(--color-verb-delete)"
          } 14%, transparent)`,
        }}
      >
        {good ? "✓" : "✕"}
      </span>
      <div>
        <p className="text-sm font-semibold text-ink-strong">{title}</p>
        <p className="mt-0.5 text-sm text-ink-faint">{body}</p>
      </div>
    </li>
  );
}

function Panel({
  label,
  title,
  items,
  good,
  result,
}: {
  label: string;
  title: string;
  items: { title: string; body: string }[];
  good: boolean;
  result: string;
}) {
  return (
    <div
      className={`relative flex flex-col rounded-lg border bg-chrome-surface p-6 sm:p-8 ${
        good ? "border-brand-600" : "border-chrome-border"
      }`}
    >
      <span
        className={`absolute -top-2.5 left-6 rounded-sm px-1.5 py-0.5 font-mono text-[11px] font-bold ${
          good ? "bg-brand-600" : "border border-chrome-border bg-chrome-elevated text-ink-faint"
        }`}
        style={good ? { color: "#ffffff" } : undefined}
      >
        {label}
      </span>
      <h3 className="font-display text-xl font-semibold tracking-tight text-ink-strong">
        {title}
      </h3>
      <ul className="mt-6 flex-1 space-y-4">
        {items.map((item) => (
          <Row key={item.title} {...item} good={good} />
        ))}
      </ul>
      <p className="mt-6 border-t border-chrome-border pt-4 font-mono text-xs text-ink-faint">
        <span className={good ? "text-verb-get" : "text-verb-delete"}>
          result:
        </span>{" "}
        {result}
      </p>
    </div>
  );
}

export default function ParadigmShift() {
  return (
    <section className="border-t border-chrome-border">
      <div className="mx-auto max-w-6xl px-6 py-20 sm:py-24">
        <SectionHeading
          eyebrow="The paradigm shift"
          title="Don't move your docs into a generator."
          lede="Most API doc tools want your guides inside their portal. apiuikit turns your spec into components that live inside the docs site you already run."
        />

        <div className="mt-12 grid gap-6 lg:grid-cols-2">
          <Panel
            label="Generated docs portal"
            title="A separate reference island"
            items={PORTAL}
            good={false}
            result="readers copy between tabs, and the brand splits in two."
          />
          <Panel
            label="apiuikit components"
            title="Reference inside your docs"
            items={COMPONENTS}
            good
            result="one site, one search, one pipeline."
          />
        </div>
      </div>
    </section>
  );
}
