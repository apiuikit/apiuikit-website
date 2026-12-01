import Link from "next/link";
import type { ComponentPropsWithoutRef } from "react";
import type { MDXComponents } from "mdx/types";
import Callout from "@/components/docs/mdx/Callout";
import { Card, CardGrid } from "@/components/docs/mdx/Card";
import LivePreview from "@/components/docs/mdx/LivePreview";
import { Tab, Tabs } from "@/components/docs/mdx/Tabs";
import PetstoreIsland from "@/components/demos/PetstoreIsland";

/** Internal links go through next/link for client-side navigation; hash
 *  links (the heading anchors) and external links stay plain anchors. */
function Anchor({ href = "", ...props }: ComponentPropsWithoutRef<"a">) {
  if (href.startsWith("/")) return <Link href={href} {...props} />;
  return <a href={href} {...props} />;
}

/**
 * Required by @next/mdx in the App Router. Everything registered here is in
 * scope in every docs page without an import.
 */
const components: MDXComponents = {
  a: Anchor,
  Callout,
  Card,
  CardGrid,
  LivePreview,
  PetstoreIsland,
  Tab,
  Tabs,
};

export function useMDXComponents(): MDXComponents {
  return components;
}
