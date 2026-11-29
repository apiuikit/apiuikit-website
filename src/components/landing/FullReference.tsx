import Link from "next/link";
import KrakenSpotlight from "@/components/demos/KrakenSpotlight";
import { ArrowIcon, ComponentTag, Eyebrow } from "./ui";

/**
 * The rows the CLI prints inside its summary box after a successful generate.
 * Drawn with a real border rather than the CLI's box-drawing glyphs: the ✔ is
 * wider than one monospace cell in most fonts, so copying the art verbatim
 * leaves the right-hand edge a character out of line.
 */
const summaryRows: [string, string][] = [
  ["Spec type", "OpenAPI"],
  ["Title", "Swagger Petstore - OpenAPI 3.0"],
  ["Output", "apiuikit-docs"],
];

// What <AsyncAPI /> / <OpenAPI /> render on their own (docs: getting-started,
// deep-linking, ai-export, configuration#theme).
const FULL_PAGE_FEATURES = [
  "Sidebar navigation",
  "Built-in search",
  "Deep links to any item",
  "Copy as Markdown",
  "Light & dark themes",
  "Try it panels",
];

function Prompt({ children }: { children: string }) {
  return (
    <div className="whitespace-pre">
      <span className="text-brand-600 dark:text-brand-500">$ </span>
      <span className="text-ink-strong">{children}</span>
    </div>
  );
}

export default function FullReference() {
  return (
    <section className="border-t border-chrome-border">
      <div className="mx-auto max-w-6xl px-6 py-20 sm:py-24">
        <Eyebrow>Not handcrafting guides?</Eyebrow>
        <h2 className="mt-3 max-w-2xl font-display text-3xl font-bold tracking-tight text-balance text-ink-strong sm:text-4xl">
          Need a complete reference page too?
        </h2>

        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          {/* One component */}
          <div className="flex min-w-0 flex-col rounded-lg border border-chrome-border bg-chrome-surface p-6">
            <ComponentTag name="AsyncAPI" className="self-start" />
            <h3 className="mt-4 font-display text-xl font-semibold tracking-tight text-ink-strong">
              One component, a whole docs page
            </h3>
            <p className="mt-2 text-sm text-pretty text-ink-faint">
              Sidebar, search, servers, operations, messages and schemas from a
              single line. Same for OpenAPI with
              <code className="mx-1 rounded border border-chrome-border bg-chrome-bg px-1 font-mono text-[12px]">
                {"<OpenAPI />"}
              </code>
              .
            </p>
            <ul className="mt-5 grid flex-1 grid-cols-2 content-start gap-x-4 gap-y-2 text-[13px] text-ink-muted">
              {FULL_PAGE_FEATURES.map((feature) => (
                <li key={feature} className="flex items-center gap-2">
                  <span aria-hidden className="h-1.5 w-1.5 shrink-0 rounded-full bg-verb-get" />
                  {feature}
                </li>
              ))}
            </ul>
            <code className="mt-5 block overflow-x-auto rounded border border-chrome-border bg-chrome-bg px-3 py-2.5 font-mono text-[12px] whitespace-nowrap text-ink">
              {"<AsyncAPI asyncapi={kraken} />"}
            </code>
            <div className="mt-5">
              <KrakenSpotlight />
            </div>
          </div>

          {/* CLI */}
          <div className="flex min-w-0 flex-col rounded-lg border border-chrome-border bg-chrome-surface p-6">
            <span className="self-start rounded-sm border border-chrome-border bg-chrome-elevated px-1.5 py-0.5 font-mono text-[11px] leading-[14px] font-bold text-ink-strong">
              @apiuikit/cli
            </span>
            <h3 className="mt-4 font-display text-xl font-semibold tracking-tight text-ink-strong">
              One command, a static docs site
            </h3>
            <p className="mt-2 text-sm text-pretty text-ink-faint">
              No React app to wire up. Built for Spring, Go and Python services,
              docs-only repos, and CI pipelines.
            </p>
            <div className="mt-5 flex-1 overflow-x-auto rounded border border-chrome-border bg-chrome-bg px-4 py-3 font-mono text-[12px] leading-relaxed">
              <Prompt>npx @apiuikit/cli generate ./openapi.yaml</Prompt>
              <div className="my-3 inline-block min-w-full rounded border border-chrome-border px-3 py-2.5">
                <div className="flex items-baseline gap-2 whitespace-pre text-verb-get">
                  <span aria-hidden>✔</span>
                  <span>Generated API documentation site</span>
                </div>
                <dl className="mt-2 grid grid-cols-[auto_1fr] gap-x-4 gap-y-0.5 text-ink-faint">
                  {summaryRows.map(([label, value]) => (
                    <div key={label} className="col-span-2 grid grid-cols-subgrid">
                      <dt className="whitespace-pre">{label}</dt>
                      <dd className="whitespace-pre">{value}</dd>
                    </div>
                  ))}
                </dl>
              </div>
              <Prompt>npx @apiuikit/cli serve</Prompt>
              <div className="whitespace-pre text-ink-faint">
                Serving on http://127.0.0.1:4300
              </div>
            </div>
            {/* Inline colour: apiuikit's unlayered `a { color: inherit }`. */}
            <Link
              href="/docs/cli"
              className="mt-5 inline-flex items-center gap-1.5 self-start text-sm font-medium hover:underline"
              style={{ color: "var(--color-brand-600)" }}
            >
              Explore the CLI
              <ArrowIcon className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
