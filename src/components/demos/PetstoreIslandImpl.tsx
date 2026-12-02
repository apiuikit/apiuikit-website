"use client";

import { OpenAPIEndpoint, Schema } from "apiuikit";
import { petstore } from "@/data/examples";
import { useDemoTheme } from "./DemoThemeSync";

export type PetstoreIslandKind = "addPet" | "getPetById" | "petSchema";

/**
 * Single Petstore components embedded in the landing page's mock guides (the
 * hero and the MDX workflow). Each is standalone, with its own `document`, so
 * the prose around them stays server rendered.
 */
export default function PetstoreIslandImpl({ kind }: { kind: PetstoreIslandKind }) {
  const theme = useDemoTheme();
  if (kind === "petSchema") {
    return <Schema document={petstore} name="Pet" config={{ theme }} />;
  }
  return (
    <OpenAPIEndpoint
      document={petstore}
      operationId={kind}
      config={{
        theme,
        // The hero (addPet) leaves out the code sample so the request and
        // responses show without scrolling past it.
        show: { tryIt: true, codeSamples: kind !== "addPet" },
        // Side panels stay inside the mock window rather than covering the page.
        sidePanel: { containment: "component" },
      }}
    />
  );
}
