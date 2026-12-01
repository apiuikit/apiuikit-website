"use client";

import { useState } from "react";
import PetstoreIsland from "@/components/demos/PetstoreIsland";
import { Inspect, WindowBar } from "./ui";

// Set dressing for the mock docs site around the real components. The guide
// is about the bundled Petstore spec so the prose matches what renders.
const NAV = [
  {
    heading: "Guides",
    items: ["Getting started", "Adding a pet", "Finding pets by status", "Authentication"],
    active: "Adding a pet",
  },
  {
    heading: "Reference",
    items: ["Pets API", "Store API", "Users API"],
  },
];

export default function HeroDocsWindow() {
  const [inspect, setInspect] = useState(true);
  // The switch wiggles until it has been tried once; see .inspect-nudge.
  const [tried, setTried] = useState(false);

  return (
    <div className="overflow-hidden rounded-lg border border-chrome-border bg-chrome-surface text-left shadow-[0_8px_24px_rgba(1,4,9,0.18)] dark:shadow-[0_8px_24px_rgba(1,4,9,0.6)]">
      <WindowBar>
        <span
          aria-hidden
          className="min-w-0 flex-1 truncate rounded border border-chrome-border bg-chrome-bg px-3 py-1 font-mono text-[11px] text-ink-faint"
        >
          https://docs.your-company.dev/guides/adding-a-pet
        </span>
        <button
          type="button"
          onClick={() => {
            setInspect((on) => !on);
            setTried(true);
          }}
          aria-pressed={inspect}
          className={`${tried ? "border-chrome-border" : "inspect-nudge border-brand-600"} flex shrink-0 cursor-pointer items-center gap-2 rounded border bg-chrome-surface px-2 py-1 font-mono text-[11px] text-ink-muted transition-colors hover:border-brand-600 focus-visible:outline-2 focus-visible:outline-brand-600`}
        >
          <span className="max-sm:hidden">Component inspection</span>
          <span className="sm:hidden">Inspect</span>
          <span
            className={`rounded-sm px-1 font-bold ${inspect ? "bg-brand-600" : "bg-chrome-elevated text-ink-faint"}`}
            style={inspect ? { color: "#ffffff" } : undefined}
          >
            {inspect ? "ON" : "OFF"}
          </span>
        </button>
      </WindowBar>

      <div className="grid h-[600px] grid-cols-1 md:grid-cols-[200px_minmax(0,1fr)]">
        <nav
          aria-hidden
          className="border-r border-chrome-border bg-chrome-bg px-4 py-5 max-md:hidden"
        >
          {NAV.map(({ heading, items, active }) => (
            <div key={heading} className="mb-6">
              <p className="font-mono text-[10px] font-bold tracking-[0.08em] text-ink-faint uppercase">
                {heading}
              </p>
              <ul className="mt-2 space-y-0.5 text-[13px]">
                {items.map((item) => (
                  <li
                    key={item}
                    className={`rounded px-2 py-1 ${
                      item === active
                        ? "bg-brand-600/10 font-medium text-ink-strong"
                        : "text-ink-muted"
                    }`}
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>

        {/* data-inspect drives the outlines in globals.css (.inspect). */}
        <article
          data-inspect={inspect ? "on" : "off"}
          className="min-w-0 overflow-y-auto px-5 pt-5 pb-10 sm:px-8"
        >
          <p className="font-mono text-[11px] text-ink-faint">
            Guides <span aria-hidden>/</span> Adding a pet
          </p>
          <h3 className="mt-2 font-display text-2xl font-bold tracking-tight text-ink-strong">
            Adding a pet to the store
          </h3>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-ink-muted">
            New pets enter the catalogue through a single request. Send the
            pet&apos;s name and photo URLs; everything else is optional and can be
            filled in later. The request, responses and code samples, straight
            from the spec:
          </p>

          <div className="mt-8">
            <Inspect tag="OpenAPIEndpoint">
              <PetstoreIsland kind="addPet" />
            </Inspect>
          </div>

          <p className="mt-8 max-w-2xl text-sm leading-relaxed text-ink-muted">
            A successful call echoes back the stored pet, with the
            <code className="mx-1 rounded border border-chrome-border bg-chrome-bg px-1 font-mono text-[12px]">
              id
            </code>
            the store assigned. Its full shape:
          </p>

          <div className="mt-8">
            <Inspect tag="Schema">
              <PetstoreIsland kind="petSchema" />
            </Inspect>
          </div>
        </article>
      </div>
    </div>
  );
}
