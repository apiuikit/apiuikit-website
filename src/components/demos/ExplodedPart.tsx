"use client";

import dynamic from "next/dynamic";
import type { ExplodedPartKind } from "./ExplodedPartImpl";

// Client-only for the same reason as every other demo here: apiuikit's
// bundled dompurify touches `self` at import time, which throws during SSR.
const ExplodedPartImpl = dynamic(() => import("./ExplodedPartImpl"), {
  ssr: false,
});

export default function ExplodedPart({ kind }: { kind: ExplodedPartKind }) {
  return <ExplodedPartImpl kind={kind} />;
}
