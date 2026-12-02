import Link from "next/link";
import Wordmark from "./Wordmark";
import ThemeToggle from "./ThemeToggle";
import GitHubIcon from "./GitHubIcon";
import MobileMenu from "./MobileMenu";

const GITHUB_URL = "https://github.com/AceTheCreator/apiuikit";
const NPM_URL = "https://www.npmjs.com/package/apiuikit";
const PLAYGROUND_URL = "https://playground.apiuikit.com";

const sectionLinks = [
  { label: "Docs", href: "/docs" },
  { label: "Components", href: "/#components" },
  { label: "Plugins", href: "/plugins" },
  { label: "Blog", href: "/blog" },
];

// Everything the bar drops at narrow widths, gathered into the mobile menu.
const mobileLinks = [
  ...sectionLinks,
  { label: "Playground", href: PLAYGROUND_URL },
  { label: "npm", href: NPM_URL },
];

export default function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-chrome-border bg-chrome-bg/85 backdrop-blur">
      <div className="mx-auto flex h-14 max-w-site items-center justify-between gap-4 px-6 lg:px-8">
        <div className="flex items-center gap-6">
          <Wordmark />
          <nav className="flex items-center gap-0.5 text-[13px] max-md:hidden">
            {sectionLinks.map(({ label, href }) => (
              <Link
                key={href}
                href={href}
                className="rounded px-3 py-1.5 text-ink-muted transition-colors hover:bg-chrome-surface hover:text-ink-strong"
              >
                {label}
              </Link>
            ))}
          </nav>
        </div>

        <nav className="flex items-center gap-1">
          <Link
            href={GITHUB_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="apiuikit on GitHub"
            className="flex h-9 w-9 items-center justify-center rounded text-ink-muted transition-colors hover:bg-chrome-surface hover:text-ink-strong max-sm:hidden"
          >
            <GitHubIcon />
          </Link>
          <ThemeToggle />
          <MobileMenu links={mobileLinks} githubUrl={GITHUB_URL} />

          <span aria-hidden className="mx-2 h-5 w-px bg-chrome-border max-md:hidden" />

          {/* Inline colours: apiuikit/style.css sets a plain, unlayered
              `a { color: inherit }` rule, which beats any Tailwind utility
              (utilities live in @layer, and unlayered CSS always wins). */}
          <Link
            href={PLAYGROUND_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-8 items-center rounded border border-chrome-border bg-chrome-elevated px-3 text-[13px] font-medium transition-colors hover:border-ink-faint max-md:hidden"
            style={{ color: "var(--ink-strong)" }}
          >
            Open playground
          </Link>
          <Link
            href="/docs/getting-started"
            className="ml-2 inline-flex h-8 items-center rounded border border-white/10 bg-brand-600 px-3 text-[13px] font-medium transition-colors hover:bg-[#388bfd] max-md:hidden"
            style={{ color: "#ffffff" }}
          >
            Get started
          </Link>
        </nav>
      </div>
    </header>
  );
}
