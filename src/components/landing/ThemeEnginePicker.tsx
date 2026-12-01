"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { useTheme } from "@/components/site/ThemeProvider";
import ThemedDocument from "@/components/demos/ThemedDocument";
import { THEME_PRESETS, colorScale } from "@/lib/themePresets";
import { ArrowIcon, WindowBar } from "./ui";

type Mode = "light" | "dark";

const SHUFFLE_MS = 2000;

export default function ThemeEnginePicker() {
  const { theme: siteMode } = useTheme();
  const [presetId, setPresetId] = useState("mars");
  // null follows the site toggle; picking a mode here pins it for this demo.
  const [modeOverride, setModeOverride] = useState<Mode | null>(null);
  // The server always renders light, so the first client render has to as
  // well or hydration mismatches; see ThemeToggle.tsx.
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  const mode = modeOverride ?? (mounted ? siteMode : "light");

  // Shuffle: a random preset in a random mode every SHUFFLE_MS, so the section
  // shows off the range without anyone clicking. It stops for good once the
  // reader picks something themselves, pauses while the pointer is over the
  // preview (reading it, or using Try it), and only runs while on screen.
  const [shuffling, setShuffling] = useState(true);
  const [hovering, setHovering] = useState(false);
  const [inView, setInView] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const node = rootRef.current;
    if (!node) return;
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting));
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!shuffling || hovering || !inView) return;
    const timer = setInterval(() => {
      if (document.hidden) return;
      setPresetId((current) => {
        const others = THEME_PRESETS.filter(({ id }) => id !== current);
        return others[Math.floor(Math.random() * others.length)].id;
      });
      setModeOverride(Math.random() < 0.5 ? "light" : "dark");
    }, SHUFFLE_MS);
    return () => clearInterval(timer);
  }, [shuffling, hovering, inView]);

  const pickPreset = (id: string) => {
    setShuffling(false);
    setPresetId(id);
  };
  const pickMode = (option: Mode) => {
    setShuffling(false);
    setModeOverride(option);
  };

  const preset =
    THEME_PRESETS.find(({ id }) => id === presetId) ?? THEME_PRESETS[0];

  // Only one of light/dark is ever passed: apiuikit lets light win when both
  // are set (see DemoThemeSync.tsx). Memoised so the widget only re-themes
  // when the preset or mode actually changes.
  const theme = useMemo(
    () => ({
      colors: { primary: colorScale(preset.accent) },
      [mode]: preset[mode],
    }),
    [preset, mode],
  );

  return (
    <div
      ref={rootRef}
      className="mt-12 grid grid-cols-1 overflow-hidden rounded-lg border border-chrome-border bg-chrome-surface lg:grid-cols-[minmax(0,7fr)_minmax(0,4fr)]"
    >
      <div
        id="theme-engine-preview"
        className="min-w-0"
        onPointerEnter={() => setHovering(true)}
        onPointerLeave={() => setHovering(false)}
      >
        <WindowBar>
          <span className="font-mono text-[11px] text-ink-faint">
            petstore.json · {preset.name} · {mode}
          </span>
        </WindowBar>
        {/* Painted with the preset's own page colour, so the area around the
            widget changes with it rather than staying the site's. Fixed
            height, scrolling inside, so the page doesn't jump between
            presets.

            The scroll lives on the widget's own root, not on this frame.
            Component-contained side panels clip to that root's rect, so if
            the root were taller than the frame and scrolled inside it, an
            open panel would start above the frame. */}
        <div
          className="h-[32rem] overflow-hidden transition-colors duration-200 [&>.apiuikit-root]:h-full [&>.apiuikit-root]:overflow-auto"
          style={{ backgroundColor: preset[mode].background }}
        >
          <ThemedDocument theme={theme} />
        </div>
      </div>

      {/* "Design System Props" panel from the Stitch design. */}
      <div className="min-w-0 border-t border-chrome-border bg-chrome-bg p-5 lg:border-t-0 lg:border-l">
        <div className="flex items-center gap-2">
          <svg
            aria-hidden
            viewBox="0 0 16 16"
            className="h-4 w-4 text-brand-600 dark:text-brand-500"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
          >
            <path d="M2 4h7M12 4h2M2 12h2M7 12h7M10.5 2.5v3M5.5 10.5v3" />
          </svg>
          <p className="text-sm font-semibold text-ink-strong">Theme config</p>
          <button
            type="button"
            onClick={() => setShuffling((on) => !on)}
            aria-pressed={shuffling}
            className={`ml-auto flex cursor-pointer items-center gap-1.5 rounded border px-2 py-1 font-mono text-[10px] font-bold tracking-[0.08em] uppercase transition-colors focus-visible:outline-2 focus-visible:outline-brand-600 ${
              shuffling
                ? "border-brand-600 bg-brand-600/10 text-brand-600 dark:text-brand-500"
                : "border-chrome-border text-ink-faint hover:text-ink"
            }`}
          >
            <span
              aria-hidden
              className={`h-1.5 w-1.5 rounded-full bg-current ${shuffling && !hovering ? "animate-pulse" : ""}`}
            />
            {shuffling ? (hovering ? "Paused" : "Shuffling") : "Shuffle"}
          </button>
        </div>

        <p className="mt-5 font-mono text-[10px] font-bold tracking-[0.08em] text-ink-faint uppercase">
          Mode
        </p>
        <div
          role="group"
          aria-label="Preview mode"
          className="mt-2 grid grid-cols-2 rounded border border-chrome-border bg-chrome-surface p-0.5"
        >
          {(["light", "dark"] as const).map((option) => (
            <button
              key={option}
              type="button"
              onClick={() => pickMode(option)}
              aria-pressed={mode === option}
              className={`cursor-pointer rounded-sm px-3 py-1 text-xs font-medium capitalize transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600 ${
                mode === option
                  ? "bg-brand-600 text-white"
                  : "text-ink-faint hover:text-ink"
              }`}
            >
              {option}
            </button>
          ))}
        </div>

        <p className="mt-5 font-mono text-[10px] font-bold tracking-[0.08em] text-ink-faint uppercase">
          Presets
        </p>
        <div
          role="group"
          aria-label="Theme presets"
          className="mt-2 grid grid-cols-2 gap-1.5"
        >
          {THEME_PRESETS.map((option) => {
            const isActive = option.id === presetId;
            const colors = option[mode];
            return (
              <button
                key={option.id}
                type="button"
                onClick={() => pickPreset(option.id)}
                aria-pressed={isActive}
                aria-controls="theme-engine-preview"
                className={`flex cursor-pointer items-center gap-2 rounded border px-2 py-1.5 text-left text-xs font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600 ${
                  isActive
                    ? "border-brand-600 bg-brand-600/10 text-ink-strong"
                    : "border-chrome-border bg-chrome-surface text-ink-muted hover:border-ink-faint hover:text-ink"
                }`}
              >
                {/* The four colours the preset sets, in the current mode:
                    page, surface, border, accent. */}
                <span
                  aria-hidden
                  className="flex shrink-0 overflow-hidden rounded-sm border border-chrome-border"
                >
                  {[
                    colors.background,
                    colors.surface,
                    colors.border,
                    option.accent,
                  ].map((color, i) => (
                    <span
                      key={i}
                      className="h-4 w-2.5"
                      style={{ backgroundColor: color }}
                    />
                  ))}
                </span>
                <span className="truncate">{option.name}</span>
              </button>
            );
          })}
        </div>

        {/* Inline colour: apiuikit's unlayered `a { color: inherit }` would
            otherwise beat a text-* utility here. */}
        <Link
          href="/docs/configuration#theme"
          className="mt-4 inline-flex items-center gap-1 text-sm font-medium underline-offset-2 hover:underline"
          style={{ color: "var(--color-brand-600)" }}
        >
          Theme reference
          <ArrowIcon className="h-3.5 w-3.5" />
        </Link>
      </div>
    </div>
  );
}
