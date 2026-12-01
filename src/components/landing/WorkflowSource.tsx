"use client";

import { useState } from "react";

export type WorkflowSourceItem = {
  id: string;
  file: string;
  /** Pre-highlighted HTML, generated on the server. */
  html: string;
};

export default function WorkflowSource({ sources }: { sources: WorkflowSourceItem[] }) {
  const [activeId, setActiveId] = useState(sources[0].id);
  const active = sources.find((source) => source.id === activeId) ?? sources[0];

  return (
    <div className="flex min-w-0 flex-col">
      {/* Tab header per the design spec: 2px brand underline on the active tab. */}
      <div
        role="group"
        aria-label="Source file"
        className="flex border-b border-chrome-border bg-chrome-elevated px-2"
      >
        {sources.map(({ id, file }) => (
          <button
            key={id}
            type="button"
            onClick={() => setActiveId(id)}
            aria-pressed={id === activeId}
            className={`-mb-px cursor-pointer border-b-2 px-3 py-2 font-mono text-[11px] transition-colors focus-visible:outline-2 focus-visible:outline-brand-600 ${
              id === activeId
                ? "border-brand-600 text-ink-strong"
                : "border-transparent text-ink-faint hover:text-ink"
            }`}
          >
            {file}
          </button>
        ))}
      </div>
      {/* `dx-block` strips shiki's prose chrome; see globals.css. */}
      <div
        className="dx-block dx-fill h-[30rem] overflow-y-auto font-mono text-[13px]"
        dangerouslySetInnerHTML={{ __html: active.html }}
      />
    </div>
  );
}
