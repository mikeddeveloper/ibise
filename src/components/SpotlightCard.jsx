import { forwardRef, useRef } from "react";

// Wraps any card and paints a soft radial "spotlight" at the cursor position
// on hover — a subtle premium touch used across Features / Employers / FAQ.
// Falls back to a static look on touch devices (no mousemove events fire).
// Accepts an optional forwarded ref so it can be combined with other DOM
// effects (e.g. the 3D tilt hook) on the same element.
const SpotlightCard = forwardRef(function SpotlightCard(
  { as: Comp = "div", className = "", glow = "255,255,255", children, onMouseMove, ...props },
  forwardedRef
) {
  const innerRef = useRef(null);

  function setRefs(node) {
    innerRef.current = node;
    if (typeof forwardedRef === "function") forwardedRef(node);
    else if (forwardedRef) forwardedRef.current = node;
  }

  function handleMove(e) {
    const el = innerRef.current;
    if (el) {
      const rect = el.getBoundingClientRect();
      el.style.setProperty("--mx", `${e.clientX - rect.left}px`);
      el.style.setProperty("--my", `${e.clientY - rect.top}px`);
    }
    onMouseMove?.(e);
  }

  return (
    <Comp ref={setRefs} onMouseMove={handleMove} className={`group/spot relative isolate ${className}`} {...props}>
      <div
        className="pointer-events-none absolute inset-0 -z-10 rounded-[inherit] opacity-0 transition-opacity duration-300 group-hover/spot:opacity-100"
        style={{
          background: `radial-gradient(260px circle at var(--mx, 50%) var(--my, 50%), rgba(${glow}, 0.14), transparent 70%)`,
        }}
      />
      {children}
    </Comp>
  );
});

export default SpotlightCard;
