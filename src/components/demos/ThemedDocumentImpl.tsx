"use client";

import { OpenAPI } from "apiuikit";
import type { ConfigInterface } from "apiuikit";
import { petstore } from "@/data/examples";

export default function ThemedDocumentImpl({
  theme,
}: {
  theme: ConfigInterface["theme"];
}) {
  return (
    <OpenAPI
      openapi={petstore}
      config={{
        theme,
        // Side panels stay clipped to the frame instead of covering the page.
        sidePanel: { containment: "component" },
        // The sidebar's scroll-spy spine, the search toggle, and the
        // Copy-as-Markdown menu are fixed to the viewport, so inside a
        // scrolling frame they'd drift over the rest of the page.
        // tryIt is opt-in; on here so the preset also themes the Try it panel.
        // codeSamples off: there's no option to drop only the Agent Prompt
        // entry, and its long Markdown block crowds out the themed UI this
        // demo is about.
        show: {
          sidebar: false,
          search: false,
          copyMarkdown: false,
          tryIt: true,
          codeSamples: false,
        },
      }}
    />
  );
}
