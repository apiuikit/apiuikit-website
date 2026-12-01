import { ButtonLink } from "./ui";

const MAINTAINERS_EMAIL_URL =
  "mailto:contact@apiuikit.com,ea.elegbede@gmail.com,mohdmehdi2003@gmail.com";

// From the repo's GitHub contributors (public profile names). Avatars are
// served by GitHub, so they stay current without anyone editing this file.
const MAINTAINERS = [
  { name: "Azeez Elegbede", login: "AceTheCreator" },
  { name: "Mohammed Mehdi", login: "catosaurusrex2003" },
];

/**
 * Who "talk to the maintainers" actually reaches. Replaces the old plain
 * "Need a hand?" box in the closing section.
 */
export default function Maintainers() {
  return (
    // id: the shareable #maintainers anchor the footer links to. scroll-mt
    // clears the sticky header.
    <div
      id="maintainers"
      className="mx-auto mt-12 max-w-2xl scroll-mt-24 rounded-lg border border-chrome-border bg-chrome-surface p-5 text-left"
    >
      <p className="text-sm text-ink-muted">
        <span className="font-semibold text-ink-strong">Need a hand?</span>{" "}
        The maintainers can help with integration, theming or migration.
      </p>
      <div className="mt-4 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <ul className="flex flex-wrap gap-x-6 gap-y-3">
          {MAINTAINERS.map(({ name, login }) => (
            <li key={login}>
              {/* Inline colour: apiuikit's unlayered `a { color: inherit }`. */}
              <a
                href={`https://github.com/${login}`}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-3"
                style={{ color: "var(--ink-strong)" }}
              >
                {/* eslint-disable-next-line @next/next/no-img-element -- GitHub avatar, already sized by the CDN */}
                <img
                  src={`https://avatars.githubusercontent.com/${login}?s=80`}
                  alt=""
                  width={40}
                  height={40}
                  loading="lazy"
                  className="h-10 w-10 rounded-full border border-chrome-border transition-colors group-hover:border-brand-600"
                />
                <span>
                  <span className="block text-sm font-semibold group-hover:underline">{name}</span>
                  <span className="block font-mono text-[11px] text-ink-faint">
                    @{login}
                  </span>
                </span>
              </a>
            </li>
          ))}
        </ul>
        <ButtonLink href={MAINTAINERS_EMAIL_URL} variant="secondary" className="h-9 shrink-0 px-4">
          Talk to us
        </ButtonLink>
      </div>
    </div>
  );
}
