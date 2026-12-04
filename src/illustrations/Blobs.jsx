// Decorative, reusable animated gradient blobs used as soft background
// illustrations throughout the page. Pure CSS/SVG — no external image assets.

export function GradientBlob({ className = "", from = "#2fb35c", to = "#d4f564", size = 420, delay = "0s" }) {
  return (
    <div
      className={`pointer-events-none absolute blob float-slow opacity-50 blur-3xl ${className}`}
      style={{
        width: size,
        height: size,
        background: `radial-gradient(circle at 30% 30%, ${from}, ${to} 70%, transparent 100%)`,
        animationDelay: delay,
      }}
    />
  );
}

export function GrainOverlay() {
  return <div className="grain absolute inset-0 z-[1]" aria-hidden="true" />;
}

// A loose dotted "travel path" connecting steps / cards — used in How it Works.
export function DashedPath({ className = "" }) {
  return (
    <svg
      viewBox="0 0 600 60"
      className={`pointer-events-none hidden md:block ${className}`}
      fill="none"
    >
      <path
        d="M0 30 Q150 -10 300 30 T600 30"
        stroke="currentColor"
        strokeWidth="2"
        className="dash-line text-leaf/50"
      />
    </svg>
  );
}

export default GradientBlob;
