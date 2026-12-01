import { THEME_PRESETS } from "@/lib/themePresets";
import ThemeEnginePicker from "./ThemeEnginePicker";
import { SectionHeading } from "./ui";

export default function ThemeEngine() {
  return (
    <section id="theming" className="scroll-mt-16 border-t border-chrome-border">
      <div className="mx-auto max-w-6xl px-6 py-20 sm:py-24">
        <SectionHeading
          eyebrow="Theme engine"
          title="Matches your design system, no CSS fighting."
          lede={`The same component, re-themed live. Pick one of ${THEME_PRESETS.length} presets or pass your own colours, for light and dark.`}
        />
        <ThemeEnginePicker />
      </div>
    </section>
  );
}
