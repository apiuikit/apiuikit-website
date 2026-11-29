"use client";

import dynamic from "next/dynamic";
import type { PetstoreIslandKind } from "./PetstoreIslandImpl";

// ssr:false for the same reason as OperationsPreview.tsx: apiuikit bundles
// dompurify, which touches `self` at module scope and throws during SSR.
const PetstoreIslandImpl = dynamic(() => import("./PetstoreIslandImpl"), {
  ssr: false,
  loading: () => (
    <div className="h-40 animate-pulse rounded-lg border border-chrome-border bg-chrome-bg" />
  ),
});

export default function PetstoreIsland({ kind }: { kind: PetstoreIslandKind }) {
  return <PetstoreIslandImpl kind={kind} />;
}
