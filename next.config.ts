import path from "path";
import createMDX from "@next/mdx";
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Local `file:../apiuikit/packages/lib` — transpile the linked package.
  transpilePackages: ["apiuikit"],
  // Sibling package lives outside this app; enlarge tracing/Turbopack root
  // so resolution can follow into `../apiuikit` (required for file:/npm link).
  outputFileTracingRoot: path.join(__dirname, ".."),
  turbopack: {
    root: path.join(__dirname, ".."),
  },
};

/**
 * Docs pages are MDX under src/content/docs, loaded by src/lib/docs.ts.
 * Turbopack can't take plugin functions across to Rust, so every plugin is
 * named by string with JSON-serialisable options.
 */
const withMDX = createMDX({
  options: {
    remarkPlugins: ["remark-gfm"],
    rehypePlugins: [
      "rehype-slug",
      // Exports `tableOfContents` from every MDX module for the page TOC.
      // After rehype-slug (needs the ids), before autolink (or every entry
      // would end in the anchor's "#").
      "@stefanprobst/rehype-extract-toc",
      "@stefanprobst/rehype-extract-toc/mdx",
      // Same markup the old marked pipeline emitted (withHeadingIds), so the
      // .heading-anchor styles in globals.css carry over untouched.
      [
        "rehype-autolink-headings",
        {
          behavior: "append",
          test: ["h2", "h3"],
          properties: { className: ["heading-anchor"], ariaLabel: "Link to this section" },
          content: { type: "text", value: "#" },
        },
      ],
      // Same themes as src/lib/highlight.ts: light inline, dark as CSS vars
      // that globals.css switches on under [data-theme="dark"].
      [
        "@shikijs/rehype",
        {
          themes: { light: "github-light", dark: "github-dark" },
          fallbackLanguage: "text",
          defaultLanguage: "text",
        },
      ],
    ],
  },
});

export default withMDX(nextConfig);
