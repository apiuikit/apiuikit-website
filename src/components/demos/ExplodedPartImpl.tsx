"use client";

import { OpenAPIEndpoint, OpenAPIInfo, OpenAPIServers, Schema } from "apiuikit";
import { petstore } from "@/data/examples";
import { useDemoTheme } from "./DemoThemeSync";

export type ExplodedPartKind = "info" | "servers" | "endpoint" | "schema";

/**
 * The live pieces of the landing page's exploded docs page. All four read the
 * bundled Petstore spec, so together they make one coherent reference page.
 * They sit inside an inert, scaled 3D stage, so anything interactive (Try it,
 * code samples) is left off.
 */
export default function ExplodedPartImpl({ kind }: { kind: ExplodedPartKind }) {
  const theme = useDemoTheme();
  switch (kind) {
    case "info":
      return <OpenAPIInfo document={petstore} config={{ theme }} layout="stacked" />;
    case "servers":
      return <OpenAPIServers document={petstore} config={{ theme }} />;
    case "schema":
      return <Schema document={petstore} name="Pet" config={{ theme }} />;
    case "endpoint":
      return (
        <OpenAPIEndpoint
          document={petstore}
          operationId="getPetById"
          config={{
            theme,
            show: { tryIt: false, codeSamples: false },
            sidePanel: { containment: "component" },
          }}
        />
      );
  }
}
