import type { ComponentType } from "react";
import type { Toc } from "@stefanprobst/rehype-extract-toc";
import { DOCS_NAV, type NavItem, type NavSection } from "@/content/docs/nav";

export type { NavItem, NavSection };

export interface DocHeading {
  id: string;
  text: string;
  depth: 2 | 3;
}

export interface DocMeta {
  slug: string;
  title: string;
  summary: string;
}

interface DocModule {
  default: ComponentType;
  /** Added by @stefanprobst/rehype-extract-toc/mdx (next.config.ts). */
  tableOfContents?: Toc;
}

/**
 * One explicit import per page rather than a template-literal import: the
 * bundler sees every file up front, nested folders included, and a typo is a
 * build error instead of a runtime 404.
 *
 * A slug with children loads its folder's index.mdx.
 */
const LOADERS: Record<string, () => Promise<DocModule>> = {
  "getting-started": () => import("@/content/docs/getting-started.mdx"),
  cli: () => import("@/content/docs/cli.mdx"),
  configuration: () => import("@/content/docs/configuration.mdx"),
  "no-parser": () => import("@/content/docs/no-parser.mdx"),
  "with-parser": () => import("@/content/docs/with-parser.mdx"),
  sections: () => import("@/content/docs/sections.mdx"),
  "deep-linking": () => import("@/content/docs/deep-linking.mdx"),
  mdx: () => import("@/content/docs/mdx/index.mdx"),
  "mdx/docusaurus": () => import("@/content/docs/mdx/docusaurus.mdx"),
  "mdx/nextjs": () => import("@/content/docs/mdx/nextjs.mdx"),
  "with-webcomponents": () => import("@/content/docs/with-webcomponents.mdx"),
  avro: () => import("@/content/docs/avro.mdx"),
  protobuf: () => import("@/content/docs/protobuf.mdx"),
  plugins: () => import("@/content/docs/plugins.mdx"),
  extensions: () => import("@/content/docs/extensions.mdx"),
  "ai-export": () => import("@/content/docs/ai-export.mdx"),
};

interface FlatDoc extends DocMeta {
  /** Ancestors, outermost first. Empty for top-level pages. */
  parents: DocMeta[];
}

function flatten(items: NavItem[], parents: DocMeta[] = []): FlatDoc[] {
  return items.flatMap(({ slug, title, summary, children }) => {
    const meta = { slug, title, summary };
    return [
      { ...meta, parents },
      ...(children ? flatten(children, [...parents, meta]) : []),
    ];
  });
}

/** Every page in reading order: depth-first through the sections. */
const FLAT: FlatDoc[] = DOCS_NAV.flatMap((section) => flatten(section.items));

// Fail the build, not a visitor, when nav.ts and LOADERS drift apart.
{
  const navSlugs = new Set(FLAT.map((doc) => doc.slug));
  const missing = [...navSlugs].filter((slug) => !(slug in LOADERS));
  const orphaned = Object.keys(LOADERS).filter((slug) => !navSlugs.has(slug));
  if (missing.length || orphaned.length || navSlugs.size !== FLAT.length) {
    throw new Error(
      `[docs] nav.ts and LOADERS disagree. In nav without a loader: ${missing.join(", ") || "none"}. ` +
        `Loaders not in nav: ${orphaned.join(", ") || "none"}. Duplicate slugs in nav: ${navSlugs.size !== FLAT.length}.`,
    );
  }
}

export function getDocTree(): NavSection[] {
  return DOCS_NAV;
}

export function getFlatDocs(): FlatDoc[] {
  return FLAT;
}

export function findDoc(slug: string): FlatDoc | undefined {
  return FLAT.find((doc) => doc.slug === slug);
}

/** The TOC plugin nests h3s under their h2; the page TOC wants a flat list. */
function flattenToc(toc: Toc = []): DocHeading[] {
  return toc.flatMap((entry) => {
    const own =
      entry.id && (entry.depth === 2 || entry.depth === 3)
        ? [{ id: entry.id, text: entry.value, depth: entry.depth as 2 | 3 }]
        : [];
    return [...own, ...flattenToc(entry.children)];
  });
}

export async function getDoc(slug: string) {
  const doc = findDoc(slug);
  if (!doc) return undefined;
  const mod = await LOADERS[slug]();
  const index = FLAT.indexOf(doc);

  return {
    ...doc,
    Content: mod.default,
    headings: flattenToc(mod.tableOfContents),
    previous: FLAT[index - 1] as DocMeta | undefined,
    next: FLAT[index + 1] as DocMeta | undefined,
  };
}
