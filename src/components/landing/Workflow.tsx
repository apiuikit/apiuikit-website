import { highlight } from "@/lib/highlight";
import PetstoreIsland from "@/components/demos/PetstoreIsland";
import WorkflowSource from "./WorkflowSource";
import { Inspect, SectionHeading, WindowBar } from "./ui";

const STEPS = [
  {
    title: "Install the package",
    body: "One dependency. Import the stylesheet once.",
    code: "npm i apiuikit",
  },
  {
    title: "Import your spec",
    body: "A JSON file, or YAML through the parser entry.",
    code: 'import spec from "./petstore.json"',
  },
  {
    title: "Embed it in a page",
    body: "Any .mdx or .tsx page, beside your own prose.",
    code: '<OpenAPIEndpoint operationId="getPetById" />',
  },
];

const SOURCES = [
  {
    id: "mdx",
    file: "fetching-a-pet.mdx",
    lang: "mdx",
    code: `import 'apiuikit/style.css';
import { OpenAPIEndpoint } from 'apiuikit';
import petstore from './petstore.json';

## Fetching a single pet

Once a pet is stored, look it up by the id
the store returned:

<OpenAPIEndpoint
  document={petstore}
  operationId="getPetById"
/>

A missing id returns 404, not an empty body.`,
  },
  {
    id: "tsx",
    file: "FetchingAPet.tsx",
    lang: "tsx",
    code: `import "apiuikit/style.css";
import { OpenAPIEndpoint } from "apiuikit";
import petstore from "./petstore.json";

export default function FetchingAPet() {
  return (
    <>
      <h2>Fetching a single pet</h2>
      <p>Once a pet is stored, look it up by the id
         the store returned:</p>
      <OpenAPIEndpoint
        document={petstore}
        operationId="getPetById"
      />
      <p>A missing id returns 404, not an empty body.</p>
    </>
  );
}`,
  },
];

export default async function Workflow() {
  const sources = await Promise.all(
    SOURCES.map(async ({ code, lang, ...rest }) => ({
      ...rest,
      html: await highlight(code, lang),
    })),
  );

  return (
    <section className="border-t border-chrome-border">
      <div className="mx-auto max-w-6xl px-6 py-20 sm:py-24">
        <SectionHeading
          eyebrow="Workflow"
          title="From spec to embedded reference in three steps."
          lede="Works in MDX, React pages and static site generators. No bespoke build tooling, no separate site to deploy."
        />

        <ol className="mt-12 grid gap-4 md:grid-cols-3">
          {STEPS.map(({ title, body, code }, index) => (
            <li
              key={title}
              className="flex min-w-0 flex-col rounded-lg border border-chrome-border bg-chrome-surface p-5"
            >
              <div className="flex items-center gap-3">
                <span
                  className="flex h-6 w-6 items-center justify-center rounded bg-brand-600 font-mono text-xs font-bold"
                  style={{ color: "#ffffff" }}
                >
                  {index + 1}
                </span>
                <h3 className="text-sm font-semibold text-ink-strong">{title}</h3>
              </div>
              <p className="mt-2 flex-1 text-[13px] text-ink-faint">{body}</p>
              <code className="mt-4 block truncate rounded border border-chrome-border bg-chrome-bg px-3 py-2 font-mono text-[12px] text-ink">
                {code}
              </code>
            </li>
          ))}
        </ol>

        <div className="mt-8 grid overflow-hidden rounded-lg border border-chrome-border bg-chrome-surface lg:grid-cols-2">
          <WorkflowSource sources={sources} />

          <div className="flex min-w-0 flex-col border-t border-chrome-border lg:border-t-0 lg:border-l">
            <WindowBar>
              <span className="font-mono text-[11px] text-ink-faint">Rendered page</span>
              <span className="ml-auto inline-flex items-center gap-1.5 font-mono text-[11px] text-verb-get">
                <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-current" />
                live
              </span>
            </WindowBar>
            <div data-inspect="on" className="h-[30rem] overflow-y-auto px-6 py-6">
              <h3 className="font-display text-xl font-bold tracking-tight text-ink-strong">
                Fetching a single pet
              </h3>
              <p className="mt-2 text-sm text-ink-muted">
                Once a pet is stored, look it up by the id the store returned:
              </p>
              <div className="mt-7">
                <Inspect tag="OpenAPIEndpoint">
                  <PetstoreIsland kind="getPetById" />
                </Inspect>
              </div>
              <p className="mt-7 text-sm text-ink-muted">
                A missing id returns 404, not an empty body.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
