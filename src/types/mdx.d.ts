// Docs pages (src/content/docs/**/*.mdx), compiled by @next/mdx.
declare module "*.mdx" {
  import type { MDXProps } from "mdx/types";
  import type { Toc } from "@stefanprobst/rehype-extract-toc";

  export default function MDXContent(props: MDXProps): JSX.Element;
  /** From @stefanprobst/rehype-extract-toc/mdx (next.config.ts). */
  export const tableOfContents: Toc;
}
