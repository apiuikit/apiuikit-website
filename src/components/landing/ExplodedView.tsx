"use client";

import { useEffect, useRef, type CSSProperties, type ReactNode } from "react";
import Link from "next/link";
import ExplodedPart from "@/components/demos/ExplodedPart";
import type { ExplodedPartKind } from "@/components/demos/ExplodedPartImpl";
import { ArrowIcon, ComponentTag } from "./ui";

/*
 * "Exploded view": a docs page drawn like an engineering blueprint. On scroll
 * the page tilts into an isometric view and its apiuikit components lift off
 * the host page as separate layers, each labelled with its JSX tag.
 *
 * Everything moves through three CSS variables set on the section from one
 * rAF-throttled scroll handler, so scrolling never re-renders React:
 *   --p  raw scroll progress through the section, 0..1
 *   --t  eased tilt, 0 (flat page) .. 1 (isometric)
 *   --e  eased explode, 0 (assembled) .. 1 (layers apart)
 */

// The stage is laid out at a fixed virtual size and scaled to fit (--s).
const STAGE_W = 1120;
const STAGE_H = 720;
// Inner render scale for the live components, so a 228px slot still lays
// them out at a believable docs width (~326px) instead of squashing them.
const PART_SCALE = 0.7;
// Isometric angles. The labels apply the inverse so they face the reader.
const TILT_X = 55;
const TILT_Z = -35;

type Part = {
  kind: ExplodedPartKind;
  tag: string;
  note: string;
  n: number;
  x: number;
  y: number;
  w: number;
  h: number;
  lift: number;
  /** Where along the top edge the callout's leader line lands. */
  anchor: number;
};

const PARTS: Part[] = [
  { kind: "info", tag: "OpenAPIInfo", note: "Title, version, contact", n: 2, x: 232, y: 72, w: 600, h: 180, lift: 90, anchor: 0 },
  { kind: "servers", tag: "OpenAPIServers", note: "Base URLs", n: 3, x: 864, y: 72, w: 228, h: 150, lift: 240, anchor: 0 },
  { kind: "endpoint", tag: "OpenAPIEndpoint", note: "One operation", n: 4, x: 232, y: 300, w: 600, h: 390, lift: 190, anchor: 330 },
  { kind: "schema", tag: "Schema", note: "One model", n: 5, x: 864, y: 262, w: 228, h: 428, lift: 140, anchor: 228 },
];

const NAV = ["Getting started", "Authentication", "Pets", "Store", "Users"];

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
const ease = (v: number) => v * v * (3 - 2 * v); // smoothstep

/** CSS for "fade in as --p passes `from`", over ~8% of the scroll. */
const fadeAt = (from: number): CSSProperties => ({
  opacity: `clamp(0, calc((var(--p) - ${from}) * 12), 1)`,
});
/** CSS for "visible until --p reaches `to`". */
const fadeUntil = (to: number): CSSProperties => ({
  opacity: `clamp(0, calc((${to} - var(--p)) * 12), 1)`,
});

export default function ExplodedView() {
  const sectionRef = useRef<HTMLElement>(null);
  const fitRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const fit = fitRef.current;
    if (!section || !fit) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;

    const update = () => {
      frame = 0;
      let p: number;
      if (reduce.matches) {
        // No scroll choreography: show the finished exploded drawing.
        p = 1;
      } else {
        const rect = section.getBoundingClientRect();
        const travel = rect.height - window.innerHeight;
        p = travel > 0 ? clamp01(-rect.top / travel) : 1;
      }
      section.style.setProperty("--p", p.toFixed(4));
      section.style.setProperty("--t", ease(clamp01((p - 0.06) / 0.32)).toFixed(4));
      section.style.setProperty("--e", ease(clamp01((p - 0.3) / 0.4)).toFixed(4));
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    // Fit the virtual stage into whatever room the sticky frame leaves.
    const resize = new ResizeObserver(([entry]) => {
      const { width, height } = entry.contentRect;
      // Headroom for the lifted layers and their labels above the page.
      const s = Math.min(1, width / (STAGE_W + 80), height / (STAGE_H + 220));
      section.style.setProperty("--s", s.toFixed(4));
      // Labels counter-scale so tags stay legible on small screens.
      section.style.setProperty("--inv", Math.min(2.4, 1 / s).toFixed(4));
    });
    resize.observe(fit);

    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    reduce.addEventListener("change", schedule);
    return () => {
      cancelAnimationFrame(frame);
      resize.disconnect();
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      reduce.removeEventListener("change", schedule);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="exploded"
      aria-labelledby="exploded-title"
      className="exploded blueprint relative h-[320vh] motion-reduce:h-auto"
      style={{ "--p": 0, "--t": 0, "--e": 0, "--s": 0.5, "--inv": 1 } as CSSProperties}
    >
      {/*
        One grid, two arrangements. Phones: heading, drawing, parts list in a
        column. lg: heading and parts list down the left like a drawing's
        title block, the drawing filling the right.
      */}
      <div className="sticky top-0 mx-auto grid h-[100svh] max-w-site grid-rows-[auto_minmax(0,1fr)_auto] overflow-hidden px-6 pt-20 pb-6 motion-reduce:static sm:pt-24 lg:grid-cols-[minmax(0,26rem)_minmax(0,1fr)] lg:grid-rows-[auto_minmax(0,1fr)] lg:gap-x-10 lg:px-8 lg:pb-10">
        {/* Heading: three captions cross-fade as the drawing comes apart. */}
        <div className="lg:col-start-1 lg:row-start-1">
          <p className="flex items-center gap-2 font-mono text-[11px] font-bold tracking-[0.08em] text-[var(--bp-accent)] uppercase">
            <span aria-hidden className="h-px w-4 bg-current" />
            Exploded view · fig. 1
          </p>
          <h2 id="exploded-title" className="sr-only">
            One docs page, taken apart: your page plus four apiuikit components.
          </h2>
          <div aria-hidden className="mt-3 grid font-display text-3xl font-bold tracking-tight text-balance text-[var(--bp-ink-strong)] sm:text-4xl lg:text-5xl">
            <span className="[grid-area:1/1]" style={fadeUntil(0.2)}>
              This is one docs page.
            </span>
            <span className="[grid-area:1/1]" style={{ opacity: `clamp(0, min(calc((var(--p) - 0.18) * 12), calc((0.56 - var(--p)) * 12)), 1)` }}>
              Take it apart.
            </span>
            <span className="[grid-area:1/1]" style={fadeAt(0.54)}>
              Your page, plus four components.
            </span>
          </div>
          <p className="mt-3 max-w-xl text-sm text-pretty text-[var(--bp-ink)] sm:text-base">
            The nav and prose are yours. Every other block is a live apiuikit
            component rendered from the Petstore spec. Ship them together, or
            just the one your guide needs.
          </p>
        </div>

        {/* The drawing. Decorative: the parts list carries the content. */}
        <div
          ref={fitRef}
          aria-hidden
          inert
          className="relative min-h-0 lg:col-start-2 lg:row-span-2 lg:row-start-1"
        >
          {/* Zero-size anchor at the cell's centre: the scale and the perspective
              both pivot on it, so the drawing stays centred at any size. */}
          <div className="exploded-perspective absolute top-1/2 left-1/2 h-0 w-0">
            <div
              className="exploded-stage"
              style={{ width: STAGE_W, height: STAGE_H, marginLeft: -STAGE_W / 2, marginTop: -STAGE_H / 2 }}
            >
              <HostPage />
              {PARTS.map((part) => (
                <Layer key={part.kind} part={part} />
              ))}
            </div>
          </div>
        </div>

        <div className="lg:col-start-1 lg:row-start-2 lg:self-end">
          <PartsList />
        </div>
      </div>
    </section>
  );
}

/** Layer ①: the docs site the components are dropped into. */
function HostPage() {
  return (
    <div className="exploded-layer absolute inset-0" style={{ "--lift": "0px" } as CSSProperties}>
      <div className="absolute inset-0 overflow-hidden rounded-lg border border-chrome-border bg-chrome-surface shadow-[0_30px_60px_rgb(0_0_0/0.35)]">
        <div className="flex h-11 items-center gap-3 border-b border-chrome-border bg-chrome-elevated px-4">
          <span className="font-display text-sm font-bold text-ink-strong">your-company</span>
          <span className="font-mono text-[11px] text-ink-faint">/ docs</span>
          <span className="ml-auto h-6 w-48 rounded border border-chrome-border bg-chrome-bg" />
        </div>
        <div className="absolute top-11 bottom-0 left-0 w-[200px] border-r border-chrome-border bg-chrome-bg px-4 py-5">
          <p className="font-mono text-[10px] font-bold tracking-[0.08em] text-ink-faint uppercase">Reference</p>
          <ul className="mt-2 space-y-0.5 text-[13px]">
            {NAV.map((item) => (
              <li
                key={item}
                className={`rounded px-2 py-1 ${item === "Pets" ? "bg-brand-600/10 font-medium text-ink-strong" : "text-ink-muted"}`}
              >
                {item}
              </li>
            ))}
          </ul>
        </div>
        <p className="absolute top-[262px] left-[232px] w-[600px] text-[13px] leading-relaxed text-ink-muted">
          Look a pet up by the id the store gave it. The request and its responses, straight from the spec:
        </p>
      </div>

      {/* Sockets: where each component plugs in, revealed as they lift off. */}
      {PARTS.map((p) => (
        <div
          key={p.kind}
          className="absolute rounded-md border-[1.5px] border-dashed border-brand-600 bg-brand-600/5"
          style={{ left: p.x, top: p.y, width: p.w, height: p.h, opacity: "var(--e)" }}
        >
          <span className="absolute right-2 bottom-1.5 font-mono text-[10px] font-bold text-brand-600">
            slot {p.n}
          </span>
        </div>
      ))}

      <Callout n={1} x={24} y={STAGE_H - 40} at={0.5}>
        <span className="rounded-sm bg-[var(--bp-paper)] px-1.5 py-0.5 font-mono text-[11px] font-bold text-[var(--bp-bg)]">
          your docs page
        </span>
      </Callout>
    </div>
  );
}

/** One live component, lifted off the page by --e. */
function Layer({ part }: { part: Part }) {
  const { kind, tag, n, x, y, w, h, lift, anchor } = part;
  return (
    <div
      className="exploded-layer absolute"
      style={{ left: x, top: y, width: w, height: h, "--lift": `${lift}px` } as CSSProperties}
    >
      <div className="exploded-sheet absolute inset-0 overflow-hidden rounded-md border border-chrome-border bg-chrome-surface">
        <div style={{ width: w / PART_SCALE, transform: `scale(${PART_SCALE})`, transformOrigin: "0 0" }}>
          <ExplodedPart kind={kind} />
        </div>
      </div>
      <Callout n={n} x={anchor} y={0} at={0.5 + n * 0.04}>
        <ComponentTag name={tag} />
      </Callout>
    </div>
  );
}

/**
 * A label with a leader line, anchored at (x, y) on its layer. It undoes the
 * stage's rotation so it faces the reader whatever the tilt.
 */
function Callout({
  n,
  x,
  y,
  at,
  children,
}: {
  n: number;
  x: number;
  y: number;
  at: number;
  children: ReactNode;
}) {
  return (
    <div className="exploded-callout absolute" style={{ left: x, top: y, ...fadeAt(at) }}>
      <div className="flex items-center gap-1.5 whitespace-nowrap">
        <span className="grid h-5 w-5 place-items-center rounded-full border border-[var(--bp-paper)] bg-[var(--bp-bg)] font-mono text-[10px] font-bold text-[var(--bp-paper)]">
          {n}
        </span>
        {children}
      </div>
      <span className="ml-2.5 block h-12 w-px bg-[var(--bp-paper)] opacity-70" />
      <span className="-mt-0.5 ml-[7px] block h-1.5 w-1.5 rounded-full bg-[var(--bp-paper)]" />
    </div>
  );
}

/** Drawing title block + bill of materials. The section's real content. */
function PartsList() {
  const rows = [
    { n: 1, name: "Your docs page", note: "MDX, Docusaurus, HTML", tag: null, at: 0.5 },
    ...PARTS.map((p) => ({ n: p.n, name: p.tag, note: p.note, tag: p.tag, at: 0.5 + p.n * 0.04 })),
  ];
  return (
    <div>
      <div className="w-full max-w-sm border border-[var(--bp-line-strong)] bg-[var(--bp-bg)]/90 font-mono text-[11px] text-[var(--bp-ink)] backdrop-blur-sm">
        <div className="grid grid-cols-[1fr_auto] border-b border-[var(--bp-line-strong)]">
          <span className="px-3 py-1.5 font-bold tracking-[0.08em] text-[var(--bp-ink-strong)] uppercase">
            Parts list
          </span>
          <span className="border-l border-[var(--bp-line-strong)] px-3 py-1.5">DWG AUK-001</span>
        </div>
        <ol>
          {rows.map((r) => (
            <li
              key={r.n}
              className="exploded-bom-row grid grid-cols-[2rem_1fr] border-b border-[var(--bp-line)] last:border-b-0"
              style={{ "--on": `clamp(0, calc((var(--p) - ${r.at}) * 12), 1)` } as CSSProperties}
            >
              <span className="border-r border-[var(--bp-line)] py-1.5 text-center">{r.n}</span>
              <span className="flex items-baseline justify-between gap-3 px-3 py-1.5">
                <span className="font-bold text-[var(--bp-ink-strong)]">{r.tag ? `<${r.name} />` : r.name}</span>
                <span className="truncate text-[var(--bp-ink)] max-sm:hidden">{r.note}</span>
              </span>
            </li>
          ))}
        </ol>
        <Link
          href="#components"
          className="flex items-center justify-between border-t border-[var(--bp-line-strong)] px-3 py-2 font-bold transition-colors hover:bg-white/5"
          style={{ color: "var(--bp-accent)" }}
        >
          Browse every component
          <ArrowIcon className="h-3.5 w-3.5" />
        </Link>
      </div>
    </div>
  );
}
