import Link from "next/link";
import type { Metadata } from "next";
import { getDocTree, type NavItem } from "@/lib/docs";

export const metadata: Metadata = {
  title: "Docs | apiuikit",
  description:
    "Usage guides for apiuikit: composable sections, parser and no-parser entry points, OpenAPI, Avro and Protobuf payloads, Deep linking, Markdown export, and web components.",
  alternates: { canonical: "/docs" },
};

export default function DocsIndexPage() {
  const tree = getDocTree();

  return (
    <div>
      <p className="text-xs font-medium tracking-wide text-brand-600 uppercase">
        Documentation
      </p>
      {/* The landing page's type pattern: one size, split by weight and colour. */}
      <div className="mt-4 max-w-3xl font-display text-3xl leading-[1.25] tracking-tight text-pretty sm:text-4xl">
        <h1 className="font-bold text-ink">Usage guides.</h1>
        <p className="text-ink-faint">
          How to render a document, compose sections yourself, and handle the
          payload formats and entry points apiuikit supports.
        </p>
      </div>

      {tree.map((section) => (
        <section key={section.title} className="mt-12">
          <h2 className="text-xs font-medium tracking-wide text-ink-faint uppercase">
            {section.title}
          </h2>
          {/* -ml-12 cancels the content column's own left padding so every
              rule in this list reaches the column's vertical border instead
              of stopping short of it; the padding moves onto each row below,
              which is what lets the dividers span it. */}
          <ul className="mt-3 divide-y divide-chrome-border border-y border-chrome-border lg:-ml-12">
            {section.items.flatMap((item) => [
              <DocRow key={item.slug} item={item} />,
              ...(item.children ?? []).map((child) => (
                <DocRow key={child.slug} item={child} nested />
              )),
            ])}
          </ul>
        </section>
      ))}
    </div>
  );
}

function DocRow({ item, nested = false }: { item: NavItem; nested?: boolean }) {
  return (
    <li>
      <Link
        href={`/docs/${item.slug}`}
        className={`group block py-5 transition-colors hover:bg-chrome-surface ${
          nested ? "pl-6 lg:pl-18" : "lg:pl-12"
        }`}
      >
        <p className="font-medium text-ink">{item.title}</p>
        <p className="mt-1 line-clamp-2 text-sm text-ink-faint">
          {item.summary}
        </p>
      </Link>
    </li>
  );
}
