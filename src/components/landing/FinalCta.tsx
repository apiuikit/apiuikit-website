import GitHubIcon from "@/components/site/GitHubIcon";
import Maintainers from "./Maintainers";
import { ArrowIcon, ButtonLink } from "./ui";

const GITHUB_URL = "https://github.com/AceTheCreator/apiuikit";

export default function FinalCta() {
  return (
    <section className="relative isolate overflow-hidden border-t border-chrome-border">
      <div
        aria-hidden
        className="grid-backdrop pointer-events-none absolute inset-0 -z-10"
      />
      <div className="mx-auto max-w-3xl px-6 py-24 text-center sm:py-28">
        <h2 className="font-display text-4xl font-bold tracking-tight text-balance text-ink-strong sm:text-5xl">
          Your docs. Your layout. Live API reference.
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-base text-pretty text-ink-muted">
          Stop maintaining a second documentation site. Start embedding
          reference components in the docs you already have.
        </p>
        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <ButtonLink href="/docs/getting-started" className="max-sm:w-full">
            Get started
            <ArrowIcon />
          </ButtonLink>
          <ButtonLink href={GITHUB_URL} variant="secondary" className="max-sm:w-full">
            <GitHubIcon className="h-4 w-4" />
            Star on GitHub
          </ButtonLink>
        </div>

        <Maintainers />
      </div>
    </section>
  );
}
