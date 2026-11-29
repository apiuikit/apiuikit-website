import Link from "next/link";
import { documentToLlmsTxt } from "apiuikit/markdown";
import { highlight } from "@/lib/highlight";
import { petstore } from "@/data/examples";
import PluginShowcase from "@/components/demos/PluginShowcase";
import SharePluginLink from "./SharePluginLink";
import { ArrowIcon, SectionHeading, WindowBar } from "./ui";

// The plugin running in the card below, minus its dialog internals.
const PLUGIN_CODE = `import { definePlugin } from "apiuikit/plugin";

export const clickMe = definePlugin({
  name: "click-me",
  slots: {
    "openapi.document.topbar": ClickMeButton,
  },
});

<OpenAPI openapi={doc} plugins={[clickMe]} />`;

const LLMS_CODE = `import { documentToLlmsTxt } from "apiuikit/markdown";

await writeFile("public/llms.txt", documentToLlmsTxt(petstore, {
  baseUrl: "https://docs.your-company.dev/api",
}));`;

function CardIcon({ children }: { children: React.ReactNode }) {
  return (
    <span
      aria-hidden
      className="flex h-9 w-9 items-center justify-center rounded border border-chrome-border bg-chrome-elevated text-brand-600 dark:text-brand-500"
    >
      <svg
        viewBox="0 0 16 16"
        className="h-4 w-4"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {children}
      </svg>
    </span>
  );
}

export default async function Extensibility() {
  const [pluginHtml, llmsHtml] = await Promise.all([
    highlight(PLUGIN_CODE, "tsx"),
    highlight(LLMS_CODE, "ts"),
  ]);
  // Real output, generated from the bundled spec at build time.
  const llmsTxt = documentToLlmsTxt(petstore, {
    baseUrl: "https://docs.your-company.dev/api",
  }).trim();

  return (
    // id: the shareable #plugins anchor. scroll-mt clears the sticky header.
    <section id="plugins" className="scroll-mt-16 border-t border-chrome-border">
      <div className="mx-auto max-w-6xl px-6 py-20 sm:py-24">
        <SectionHeading
          eyebrow="Extensibility"
          title="Extend with plugins. Ready for agents."
          lede="Add your own React UI to operations and the top bar, and publish your reference as Markdown that LLMs can read."
        />

        <div className="mt-12 grid gap-6 lg:grid-cols-2">
          {/* Plugins */}
          <div className="flex min-w-0 flex-col rounded-lg border border-chrome-border bg-chrome-surface p-6">
            <div className="flex items-start justify-between gap-4">
              <CardIcon>
                <path d="M6 2.5h4v2a1.5 1.5 0 0 0 3 0v-.5h.5v4h-2a1.5 1.5 0 0 0 0 3h2v3.5h-11v-3.5h2a1.5 1.5 0 0 0 0-3h-2v-4H6z" />
              </CardIcon>
              <SharePluginLink />
            </div>
            <h3 className="mt-4 font-display text-xl font-semibold tracking-tight text-ink-strong">
              Plugin support
            </h3>
            <p className="mt-2 text-sm text-pretty text-ink-faint">
              Plugin system allows you to add your own components to the document. Enabling Infinite Customization.
            </p>
            <p className="mt-2 text-sm text-pretty text-ink-faint">Go on, press it.</p>

            <div className="mt-5 overflow-hidden rounded border border-chrome-border">
              <div
                className="dx-block overflow-x-auto font-mono text-[12px] [&_.shiki]:!p-4"
                dangerouslySetInnerHTML={{ __html: pluginHtml }}
              />
            </div>
            <div className="mt-4 flex-1 overflow-hidden rounded border border-chrome-border">
              <WindowBar>
                <span className="font-mono text-[11px] text-ink-faint">Rendered with the plugin</span>
              </WindowBar>
              <PluginShowcase />
            </div>

            {/* Inline colour: apiuikit's unlayered `a { color: inherit }`. */}
            <Link
              href="/docs/plugins"
              className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium hover:underline"
              style={{ color: "var(--color-brand-600)" }}
            >
              Write a plugin
              <ArrowIcon className="h-3.5 w-3.5" />
            </Link>
          </div>

          {/* AI export */}
          <div className="flex min-w-0 flex-col rounded-lg border border-chrome-border bg-chrome-surface p-6">
            <CardIcon>
              <rect x="3" y="4.5" width="10" height="8" rx="1.5" />
              <path d="M8 2v2.5M6 8.5h.01M10 8.5h.01M1.5 8v2M14.5 8v2" />
            </CardIcon>
            <h3 className="mt-4 font-display text-xl font-semibold tracking-tight text-ink-strong">
              AI &amp; LLM ready
            </h3>
            <p className="mt-2 text-sm text-pretty text-ink-faint">
              Every rendered document has a Copy for LLM button. At build time,
              turn the same spec into per-endpoint Markdown and an
              <code className="mx-1 rounded border border-chrome-border bg-chrome-bg px-1 font-mono text-[12px]">
                llms.txt
              </code>
              index that agents can crawl.
            </p>

            <div className="mt-5 overflow-hidden rounded border border-chrome-border">
              <div
                className="dx-block overflow-x-auto font-mono text-[12px] [&_.shiki]:!p-4"
                dangerouslySetInnerHTML={{ __html: llmsHtml }}
              />
            </div>
            <div className="mt-4 flex-1 overflow-hidden rounded border border-chrome-border">
              <WindowBar>
                <span className="font-mono text-[11px] text-ink-faint">public/llms.txt</span>
              </WindowBar>
              <pre className="overflow-x-auto bg-chrome-bg p-4 font-mono text-[11px] leading-relaxed whitespace-pre text-ink-muted">
                {llmsTxt}
              </pre>
            </div>

            <Link
              href="/docs/ai-export"
              className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium hover:underline"
              style={{ color: "var(--color-brand-600)" }}
            >
              AI export guide
              <ArrowIcon className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
