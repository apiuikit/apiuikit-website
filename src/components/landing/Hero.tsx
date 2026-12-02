import Link from "next/link";
import InstallCommand from "@/components/landing/InstallCommand";
import HeroDocsWindow from "./HeroDocsWindow";
import { ArrowIcon, ButtonLink } from "./ui";

const PLAYGROUND_URL = "https://playground.apiuikit.com";

export default function Hero() {
  return (
    // isolate: the backdrop's -z-10 stays inside this section's stacking
    // context instead of sliding behind the page background.
    <section className="relative isolate overflow-x-clip px-4 pt-16 pb-20 sm:px-6 sm:pt-24 lg:px-8">
      <div
        aria-hidden
        className="hero-glow pointer-events-none absolute inset-0 -z-10"
      />
      <div className="mx-auto max-w-5xl text-center">
        {/* Inline colour: apiuikit's unlayered `a { color: inherit }`. */}
        <Link
          href="/docs/mdx"
          className="inline-flex items-center gap-2 rounded-full border border-chrome-border bg-chrome-surface py-1 pr-3 pl-1 text-xs transition-colors hover:border-brand-600"
          style={{ color: "var(--ink-muted)" }}
        >
          <span
            className="rounded-full bg-brand-600 px-2 py-0.5 font-mono text-[10px] font-bold tracking-wide"
            style={{ color: "#ffffff" }}
          >
            NEW
          </span>
          Embed components in MDX &amp; Docusaurus
          <ArrowIcon className="h-3 w-3" />
        </Link>

        <h1 className="mt-6 font-display text-4xl font-bold tracking-tight text-balance text-ink-strong sm:text-5xl lg:text-6xl">
          {/* Fixed two-line break from md up; narrower screens wrap naturally. */}
          API reference components <br className="max-md:hidden" />
          for the docs you already have.
        </h1>
        <p className="mx-auto mt-5 max-w-xl text-base text-pretty text-ink-muted sm:text-lg">
          Render endpoints, operations, messages and schemas from your OpenAPI
          or AsyncAPI spec, and embed them anywhere in your docs. Composable,
          themeable, framework-agnostic.
        </p>

        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <ButtonLink href="/docs/getting-started" className="max-sm:w-full">
            Get started
            <ArrowIcon />
          </ButtonLink>
          <ButtonLink href={PLAYGROUND_URL} variant="secondary" className="max-sm:w-full">
            Open playground ↗
          </ButtonLink>
        </div>

        <div className="mt-6">
          <InstallCommand />
        </div>
      </div>

      {/* The site width less its side padding, which is on the section here. */}
      <div id="demo" className="mx-auto mt-14 max-w-[86rem] scroll-mt-20">
        <HeroDocsWindow />
      </div>
    </section>
  );
}
