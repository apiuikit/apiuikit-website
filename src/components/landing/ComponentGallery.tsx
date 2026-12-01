import { highlight } from "@/lib/highlight";
import ComponentGalleryTabs from "./ComponentGalleryTabs";
import { SectionHeading } from "./ui";

// The snippet under each preview is the call that renders it, minus the
// site-only config (theme sync), so what readers copy is what they'd write.
const SECTIONS = [
  {
    id: "endpoints",
    tag: "OpenAPIEndpoint",
    title: "REST endpoint",
    body: "Parameters, request body, responses and cURL, JavaScript and Python samples, with an optional Try it panel.",
    code: `import { OpenAPIEndpoint } from "apiuikit";

<OpenAPIEndpoint
  document={petstore}
  operationId="addPet"
  config={{ show: { tryIt: true } }}
/>`,
  },
  {
    id: "operations",
    tag: "AsyncAPIOperation",
    title: "Event operation",
    body: "Every event integrators send or receive, with its payload, examples and replies. Connect and send frames over WebSocket.",
    code: `import { AsyncAPIOperation } from "apiuikit";

<AsyncAPIOperation
  document={kraken}
  operationId="subscribe"
  config={{ show: { tryIt: true } }}
/>`,
  },
  {
    id: "servers",
    tag: "AsyncAPIServers",
    title: "Servers & auth",
    body: "Environments, protocols and API key, HTTP, OAuth2 and OpenID Connect requirements, before anyone hits a 401.",
    code: `import { AsyncAPIServers } from "apiuikit";

<AsyncAPIServers document={streetlights} />`,
  },
  {
    id: "messages",
    tag: "AsyncAPIMessages",
    title: "Messages & payloads",
    body: "Headers, payloads and examples for every message. Avro and Protobuf work with nothing extra to install.",
    code: `import { AsyncAPIMessages } from "apiuikit";

<AsyncAPIMessages document={streetlights} layout="stacked" />`,
  },
  {
    id: "schemas",
    tag: "SchemaTree",
    title: "Schema explorer",
    body: "Nested objects, allOf / oneOf variants, enums and shared $refs in a collapsible tree.",
    code: `import { AsyncAPIProvider, SchemaTree } from "apiuikit";

<AsyncAPIProvider document={doc}>
  <SchemaTree schema={cardPayment} rootName="CardPayment" />
</AsyncAPIProvider>`,
  },
  {
    id: "info",
    tag: "OpenAPIInfo",
    title: "API overview",
    body: "Title, version, description, tags and external docs: the header your reference page starts with.",
    code: `import { OpenAPIInfo } from "apiuikit";

<OpenAPIInfo document={petstore} layout="stacked" />`,
  },
];

export default async function ComponentGallery() {
  // Highlighted on the server so no highlighter ships to the browser.
  const items = await Promise.all(
    SECTIONS.map(async ({ code, ...section }) => ({
      ...section,
      html: await highlight(code, "tsx"),
    })),
  );

  return (
    // id: the header's "Components" link. scroll-mt clears the sticky header.
    <section id="components" className="scroll-mt-16 border-t border-chrome-border">
      <div className="mx-auto max-w-6xl px-6 py-20 sm:py-24">
        <SectionHeading
          eyebrow="Modular primitives"
          title="Drop in only the pieces you need."
          lede="Every section of a spec is its own component. Use one endpoint in a guide, or arrange several into a reference page of your own."
        />

        <ComponentGalleryTabs items={items} />
      </div>
    </section>
  );
}
