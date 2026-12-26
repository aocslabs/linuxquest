// Subtle page backdrop: a faint grid on cream. Replaces the old Memphis shapes,
// which bled onto every page (login included) and clashed with the adventure theme.
// One CSS gradient, no SVG, no JS.
export function MemphisBg() {
  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-0 -z-10"
      style={{
        backgroundColor: "oklch(0.98 0.015 95)",
        backgroundImage:
          "linear-gradient(rgba(79,70,229,0.06) 1px, transparent 1px)," +
          "linear-gradient(90deg, rgba(79,70,229,0.06) 1px, transparent 1px)",
        backgroundSize: "24px 24px",
      }}
    />
  );
}
