"use client";

import dynamic from "next/dynamic";

// See OperationsPreview.tsx for why this must be ssr:false (apiuikit bundles
// dompurify, which touches `self` at module scope and so throws during SSR).
const KrakenSpotlightImpl = dynamic(
  () => import("./KrakenSpotlightImpl"),
  {
    ssr: false,
    loading: () => <div className="h-10 w-64 animate-pulse rounded bg-chrome-elevated" />,
  },
);

export default function KrakenSpotlight() {
  return <KrakenSpotlightImpl />;
}
