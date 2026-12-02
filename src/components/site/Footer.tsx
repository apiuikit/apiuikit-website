import Link from "next/link";
import Wordmark from "./Wordmark";
import GitHubIcon from "./GitHubIcon";
import XIcon from "./XIcon";
import LinkedInIcon from "./LinkedInIcon";

const GITHUB_URL = "https://github.com/AceTheCreator/apiuikit";
const X_URL = "https://x.com/apiuikit";
const LINKEDIN_URL = "https://www.linkedin.com/company/apiuikit";
const NPM_URL = "https://www.npmjs.com/package/apiuikit";
const LICENSE_URL =
  "https://github.com/AceTheCreator/apiuikit/blob/master/LICENSE";

const columns = [
  {
    heading: "Docs",
    links: [
      { label: "Getting started", href: "/docs/getting-started" },
      { label: "Composables", href: "/docs/sections" },
      { label: "MDX & Docusaurus", href: "/docs/mdx" },
      { label: "Web Components", href: "/docs/with-webcomponents" },
      { label: "CLI", href: "/docs/cli" },
      { label: "AI export", href: "/docs/ai-export" },
    ],
  },
  {
    heading: "Community",
    links: [
      { label: "GitHub", href: GITHUB_URL },
      { label: "Contributors", href: `${GITHUB_URL}/graphs/contributors` },
      { label: "X (Twitter)", href: X_URL },
      { label: "LinkedIn", href: LINKEDIN_URL },
      { label: "npm", href: NPM_URL },
      { label: "Blog", href: "/blog" },
      { label: "Talk to the maintainers", href: "/#maintainers" },
    ],
  },
];

export default function Footer() {
  // Server component, so this is baked at build time rather than drifting
  // between server and client renders.
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-chrome-border bg-chrome-surface">
      <div className="mx-auto max-w-site px-6 lg:px-8">
        <div className="grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr]">
          <div>
            <Wordmark />
            <p className="mt-3 max-w-xs text-sm text-ink-faint">
              Composable React components for rendering OpenAPI and AsyncAPI
              documents inside the docs you already have.
            </p>
            <div className="mt-5 flex gap-2">
              <Link
                href={GITHUB_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="apiuikit on GitHub"
                className="inline-flex h-9 w-9 items-center justify-center rounded border border-chrome-border text-ink-muted transition-colors hover:bg-chrome-elevated hover:text-ink-strong"
              >
                <GitHubIcon />
              </Link>
              <Link
                href={X_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="apiuikit on X"
                className="inline-flex h-9 w-9 items-center justify-center rounded border border-chrome-border text-ink-muted transition-colors hover:bg-chrome-elevated hover:text-ink-strong"
              >
                <XIcon />
              </Link>
              <Link
                href={LINKEDIN_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="apiuikit on LinkedIn"
                className="inline-flex h-9 w-9 items-center justify-center rounded border border-chrome-border text-ink-muted transition-colors hover:bg-chrome-elevated hover:text-ink-strong"
              >
                <LinkedInIcon />
              </Link>
            </div>
          </div>

          {columns.map(({ heading, links }) => (
            <div key={heading}>
              <p className="font-mono text-[11px] font-bold tracking-[0.08em] text-ink-strong uppercase">
                {heading}
              </p>
              <ul className="mt-4 flex flex-col gap-2.5 text-sm">
                {links.map(({ label, href }) => {
                  // In-page anchors stay in this tab; anything off-site opens
                  // in a new one.
                  const isExternal = href.startsWith("http");
                  return (
                    <li key={href}>
                      <Link
                        href={href}
                        className="text-ink-muted transition-colors hover:text-ink-strong"
                        {...(isExternal && {
                          target: "_blank",
                          rel: "noopener noreferrer",
                        })}
                      >
                        {label}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>

        <div className="flex flex-col gap-2 border-t border-chrome-border py-6 font-mono text-[11px] text-ink-faint sm:flex-row sm:items-center sm:justify-between">
          <p>
            Released under the{" "}
            <Link href={LICENSE_URL} target="_blank" rel="noopener noreferrer" className="underline-offset-2 hover:underline">
              Apache-2.0 license
            </Link>
            .
          </p>
          <p>© {year} apiuikit contributors</p>
        </div>
      </div>
    </footer>
  );
}
