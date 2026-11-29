"use client";

import Link from "next/link";
import { useState, type ComponentType, type ReactNode } from "react";
import OperationsPreview from "@/components/demos/OperationsPreview";
import OpenAPIEndpointsPreview from "@/components/demos/OpenAPIEndpointsPreview";
import ServersAuthPreview from "@/components/demos/ServersAuthPreview";
import MessagesPreview from "@/components/demos/MessagesPreview";
import SchemaTreePreview from "@/components/demos/SchemaTreePreview";
import InfoPreview from "@/components/demos/InfoPreview";
import { ArrowIcon, ComponentTag, VerbChip, WindowBar } from "./ui";

export type GalleryItem = {
  id: string;
  tag: string;
  title: string;
  body: string;
  /** Pre-highlighted HTML, generated on the server. */
  html: string;
};

// Kept on this side of the boundary: component references can't be passed as
// props from the server component that owns the copy.
const PREVIEWS: Record<string, ComponentType> = {
  operations: OperationsPreview,
  endpoints: OpenAPIEndpointsPreview,
  servers: ServersAuthPreview,
  messages: MessagesPreview,
  schemas: SchemaTreePreview,
  info: InfoPreview,
};

function MiniRow({ children }: { children: ReactNode }) {
  return (
    <div className="flex items-center gap-2 truncate rounded border border-chrome-border bg-chrome-bg px-2 py-1 font-mono text-[11px] text-ink">
      {children}
    </div>
  );
}

// A glimpse of what each component renders, using strings from the same
// bundled specs the live preview uses.
const MINIS: Record<string, ReactNode> = {
  endpoints: (
    <>
      <MiniRow>
        <VerbChip verb="POST" /> /pet
      </MiniRow>
      <MiniRow>
        <VerbChip verb="GET" /> /pet/{"{petId}"}
      </MiniRow>
    </>
  ),
  operations: (
    <MiniRow>
      <VerbChip verb="WSS" /> marketData · subscribe
    </MiniRow>
  ),
  servers: (
    <MiniRow>
      <span className="text-ink-faint">mqtt</span> test.mosquitto.org
    </MiniRow>
  ),
  messages: (
    <MiniRow>
      <span className="text-ink-faint">payload</span> lightMeasured
    </MiniRow>
  ),
  schemas: (
    <MiniRow>
      <span className="text-ink-faint">▾</span> CardPayment
      <span className="ml-auto text-ink-faint">object</span>
    </MiniRow>
  ),
  info: (
    <MiniRow>
      Petstore API
      <span className="ml-auto rounded-sm bg-brand-600/15 px-1 text-brand-600 dark:text-brand-500">
        1.0.0
      </span>
    </MiniRow>
  ),
};

export default function ComponentGalleryTabs({ items }: { items: GalleryItem[] }) {
  const [activeId, setActiveId] = useState(items[0].id);
  const active = items.find((item) => item.id === activeId) ?? items[0];
  const Preview = PREVIEWS[active.id];

  return (
    <>
      <div
        role="group"
        aria-label="Components"
        className="mt-10 grid grid-cols-1 gap-x-4 gap-y-6 sm:grid-cols-2 lg:grid-cols-3"
      >
        {items.map(({ id, tag, title, body }) => {
          const isActive = id === activeId;
          return (
            // button, not an anchor: apiuikit ships an unlayered
            // `a { color: inherit }` rule that would beat the text colours.
            <button
              key={id}
              type="button"
              onClick={() => setActiveId(id)}
              aria-pressed={isActive}
              aria-controls="component-gallery-preview"
              className={`relative flex cursor-pointer flex-col rounded-lg border p-5 pt-6 text-left transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600 ${
                isActive
                  ? "border-brand-600 bg-brand-600/[0.06] [outline:1.5px_dashed_var(--color-brand-600)] outline-offset-[-1.5px]"
                  : "border-chrome-border bg-chrome-surface hover:border-ink-faint"
              }`}
            >
              <ComponentTag
                name={tag}
                className={`absolute -top-2.5 left-4 ${isActive ? "" : "opacity-80"}`}
              />
              <span className="text-sm font-semibold text-ink-strong">{title}</span>
              <span className="mt-1 text-[13px] leading-snug text-ink-faint">{body}</span>
              <span aria-hidden className="mt-4 flex flex-col gap-1.5">
                {MINIS[id]}
              </span>
            </button>
          );
        })}
      </div>

      <div
        id="component-gallery-preview"
        aria-live="polite"
        className="mt-8 grid overflow-hidden rounded-lg border border-chrome-border bg-chrome-surface lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]"
      >
        <div className="min-w-0">
          <WindowBar>
            <span className="font-mono text-[11px] text-ink-faint">Rendered output</span>
            <span className="ml-auto inline-flex items-center gap-1.5 font-mono text-[11px] text-verb-get">
              <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-current" />
              live
            </span>
          </WindowBar>
          {/* Fixed height so the panel doesn't jump as cards switch between
              short and tall widgets. Keyed so each preview mounts fresh. */}
          <div key={active.id} className="h-[32rem] overflow-auto p-4">
            <Preview />
          </div>
        </div>
        <div className="flex min-w-0 flex-col border-t border-chrome-border lg:border-t-0 lg:border-l">
          <WindowBar>
            <span className="font-mono text-[11px] text-ink-faint">{active.id}.tsx</span>
          </WindowBar>
          {/* `dx-block` strips shiki's prose chrome; see globals.css. */}
          <div
            className="dx-block dx-fill flex-1 font-mono text-[13px]"
            dangerouslySetInnerHTML={{ __html: active.html }}
          />
          <div className="border-t border-chrome-border px-5 py-3">
            {/* Inline colour: apiuikit's unlayered `a { color: inherit }`. */}
            <Link
              href="/docs/sections"
              className="inline-flex items-center gap-1.5 text-sm font-medium hover:underline"
              style={{ color: "var(--color-brand-600)" }}
            >
              All 14 composable components
              <ArrowIcon className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
