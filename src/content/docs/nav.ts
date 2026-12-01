/**
 * The docs tree: sidebar order, grouping, titles and index-card copy, all in
 * one place. Pure data, so the client sidebar can take it as a prop.
 *
 * - Sections are sidebar labels only. They are not URL segments, so moving a
 *   page between sections never changes its URL.
 * - `slug` is the full path under /docs and mirrors the file layout:
 *   "mdx" is mdx/index.mdx and "mdx/docusaurus" is mdx/docusaurus.mdx.
 * - Every slug here needs a loader in src/lib/docs.ts. The build fails if the
 *   two lists disagree.
 * - `summary` is written for the index cards and the meta description, not
 *   lifted from the page's opening paragraph.
 */

export interface NavItem {
  slug: string;
  title: string;
  summary: string;
  children?: NavItem[];
}

export interface NavSection {
  title: string;
  items: NavItem[];
}

export const DOCS_NAV: NavSection[] = [
  {
    title: "Get started",
    items: [
      {
        slug: "getting-started",
        title: "Getting Started",
        summary:
          "Install it, render your first document, and drop a single section or item into a page you already have.",
      },
      {
        slug: "cli",
        title: "CLI",
        summary:
          "Generate a static documentation site from a spec file in one command, with no frontend toolchain: every command, flag, and CI recipe.",
      },
      {
        slug: "configuration",
        title: "Configuration",
        summary:
          "Every option on the config object: which sections to show, what starts expanded, theming, side-panel containment, host-page offsets, and Markdown output.",
      },
    ],
  },
  {
    title: "Rendering",
    items: [
      {
        slug: "no-parser",
        title: "Without Parser",
        summary:
          "For documents you already hold as an object. AsyncAPI and OpenAPI components, their props, and what each one renders.",
      },
      {
        slug: "with-parser",
        title: "With Parser",
        summary:
          "For raw YAML or JSON strings. The renderer components and imperative helpers, with parse diagnostics separate from render errors.",
      },
      {
        slug: "sections",
        title: "Composables",
        summary:
          "Render one item or one section on its own, or arrange several under a shared provider, for both AsyncAPI and OpenAPI.",
      },
      {
        slug: "deep-linking",
        title: "Deep linking",
        summary:
          "Open the docs on a specific endpoint, schema, or message, and keep the address bar in sync as people click around.",
      },
    ],
  },
  {
    title: "Integrations",
    items: [
      {
        slug: "mdx",
        title: "Using in MDX",
        summary:
          "Put endpoints, schemas, and messages inside MDX pages in Docusaurus, Next.js, or any MDX site, server-rendered and following the site's dark mode.",
        children: [
          {
            slug: "mdx/docusaurus",
            title: "Docusaurus",
            summary:
              "Register apiuikit in Docusaurus's MDX scope, follow the navbar's dark-mode toggle, and render a full reference on a docs page.",
          },
          {
            slug: "mdx/nextjs",
            title: "Next.js",
            summary:
              "Use apiuikit from MDX in the Next.js App Router and other React Server Components setups.",
          },
        ],
      },
      {
        slug: "with-webcomponents",
        title: "Web Components",
        summary:
          "Use apiuikit from Vue, Angular, Svelte, or plain HTML through full-document and section custom elements.",
      },
    ],
  },
  {
    title: "Payload formats",
    items: [
      {
        slug: "avro",
        title: "Avro Schemas",
        summary:
          "Rendering Avro payloads: the schemaFormat values recognised, and what a document needs to carry.",
      },
      {
        slug: "protobuf",
        title: "Protobuf Schemas",
        summary:
          "Rendering Protobuf payloads: the schemaFormat values recognised, and what a document needs to carry.",
      },
    ],
  },
  {
    title: "Extending",
    items: [
      {
        slug: "plugins",
        title: "Plugins",
        summary:
          'Add your own UI to a rendered document from a separately-installed package — a "Try it" tab, an inline action, a top-bar control, and how to write and publish one.',
      },
      {
        slug: "extensions",
        title: "Extensions",
        summary:
          "The x-* fields apiuikit recognises, where each one appears, and how to switch them all off.",
      },
      {
        slug: "ai-export",
        title: "AI Export",
        summary:
          "Make your docs readable by agents and crawlers: the copy button, hosted Markdown URLs, and build-time file generation.",
      },
    ],
  },
];
