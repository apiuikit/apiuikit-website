import Link from "next/link";
import { BrandIcon, type BrandIconId } from "./BrandIcons";
import SpecSupport from "./SpecSupport";
import { SectionHeading } from "./ui";

// Only targets the docs actually cover: React entries, MDX (with Next.js,
// Docusaurus and Astro named in docs/mdx), and the custom-element package.
const TARGETS: { name: string; detail: string; href: string; icon: BrandIconId }[] = [
  { name: "React", detail: "Plain components", href: "/docs/getting-started", icon: "react" },
  { name: "Next.js", detail: "App Router & MDX", href: "/docs/mdx", icon: "nextdotjs" },
  { name: "Docusaurus", detail: "MDX pages", href: "/docs/mdx", icon: "docusaurus" },
  { name: "Astro", detail: "MDX at build time", href: "/docs/mdx", icon: "astro" },
  { name: "MDX", detail: "Any MDX pipeline", href: "/docs/mdx", icon: "mdx" },
  { name: "Web Components", detail: "Vue, Angular, Svelte, HTML", href: "/docs/with-webcomponents", icon: "webcomponentsdotorg" },
];


export default function Compatibility() {
  return (
    <section className="border-t border-chrome-border">
      <div className="mx-auto max-w-6xl px-6 py-20 sm:py-24">
        <SectionHeading
          eyebrow="Universal compatibility"
          title="Works where your docs live."
          lede="From React apps and MDX sites to Vue, Angular, Svelte and plain HTML."
        />

        <ul className="mt-12 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {TARGETS.map(({ name, detail, href, icon }) => (
            <li key={name}>
              {/* Inline colour: apiuikit's unlayered `a { color: inherit }`. */}
              <Link
                href={href}
                className="flex h-full flex-col items-center rounded-lg border border-chrome-border bg-chrome-surface px-3 py-5 text-center transition-colors hover:border-brand-600"
                style={{ color: "var(--ink-strong)" }}
              >
                {/* text-ink-strong: the colour Next.js and MDX marks inherit. */}
                <span className="flex h-10 w-10 items-center justify-center rounded border border-chrome-border bg-chrome-elevated text-ink-strong">
                  <BrandIcon id={icon} className="h-5 w-5" />
                </span>
                <span className="mt-3 text-sm font-semibold">{name}</span>
                <span className="mt-0.5 text-xs text-ink-faint">{detail}</span>
              </Link>
            </li>
          ))}
        </ul>

      </div>

      <SpecSupport />
    </section>
  );
}
