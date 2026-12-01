"use client";

import { OpenAPIInfo } from "apiuikit";
import { petstore } from "@/data/examples";
import { useDemoTheme } from "./DemoThemeSync";

export default function InfoPreviewImpl() {
  const theme = useDemoTheme();
  return <OpenAPIInfo document={petstore} config={{ theme }} layout="stacked" />;
}
