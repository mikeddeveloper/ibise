import { forwardRef, useRef } from "react";

const base =
  "inline-flex items-center justify-center gap-2 font-semibold rounded-full transition-all duration-300 whitespace-nowrap select-none";

const variants = {
  primary:
    "bg-lime text-ink hover:bg-leaf-light hover:shadow-[0_0_40px_-5px_rgba(212,245,100,0.6)] active:scale-[0.97]",
  dark:
    "bg-ink text-cream hover:bg-forest active:scale-[0.97]",
  light:
    "bg-cream text-ink hover:bg-cream/90 active:scale-[0.97]",
  ghost:
    "border border-cream/25 text-cream hover:bg-white/10 active:scale-[0.97]",
  ghostDark:
    "border border-ink/20 text-ink hover:bg-ink/5 active:scale-[0.97]",
};

const sizes = {
  sm: "px-4 py-2 text-sm",
  md: "px-6 py-3.5 text-sm md:text-base",
  lg: "px-8 py-4 text-base md:text-lg",
};

// Magnetic hover: the button nudges toward the cursor within a small radius,
// then springs back. Desktop (fine pointer) only — a no-op on touch.
function useMagnetic(maxPull = 10) {
  const localRef = useRef(null);

  function handleMove(e) {
    const el = localRef.current;
    if (!el || !window.matchMedia("(pointer: fine)").matches) return;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - (rect.left + rect.width / 2);
    const y = e.clientY - (rect.top + rect.height / 2);
    el.style.transform = `translate(${(x / rect.width) * maxPull}px, ${(y / rect.height) * maxPull}px)`;
  }

  function handleLeave() {
    const el = localRef.current;
    if (el) el.style.transform = "translate(0, 0)";
  }

  return { localRef, handleMove, handleLeave };
}

const Button = forwardRef(function Button(
  { as: Comp = "button", variant = "primary", size = "md", shimmer = true, magnetic = true, className = "", children, onMouseMove, onMouseLeave, ...props },
  ref
) {
  const { localRef, handleMove, handleLeave } = useMagnetic();

  return (
    <Comp
      ref={(node) => {
        localRef.current = node;
        if (typeof ref === "function") ref(node);
        else if (ref) ref.current = node;
      }}
      data-cursor="hover"
      onMouseMove={(e) => {
        if (magnetic) handleMove(e);
        onMouseMove?.(e);
      }}
      onMouseLeave={(e) => {
        if (magnetic) handleLeave(e);
        onMouseLeave?.(e);
      }}
      style={{ transition: "transform 0.25s cubic-bezier(0.34, 1.56, 0.64, 1)" }}
      className={`${base} ${variants[variant]} ${sizes[size]} ${shimmer ? "shimmer" : ""} ${className}`}
      {...props}
    >
      {children}
    </Comp>
  );
});

export default Button;
