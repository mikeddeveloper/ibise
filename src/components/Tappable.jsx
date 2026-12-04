import { useCallback, useRef, useState } from "react";
import { motion } from "framer-motion";

let rippleId = 0;

/**
 * Wraps any element with a real touchscreen feel: a press-scale plus a
 * Material-style ink ripple from the exact point you press.
 */
export default function Tappable({ as = "div", className = "", children, onClick, ...rest }) {
  const [ripples, setRipples] = useState([]);
  const nodeRef = useRef(null);

  const addRipple = useCallback((e) => {
    // If this press already landed on a more specific nested Tappable,
    // let that one handle its own ripple instead of also firing here.
    const closestTappable = e.target.closest(".tappable");
    if (closestTappable && closestTappable !== nodeRef.current) return;

    const rect = nodeRef.current.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height) * 1.6;
    const clientX = e.clientX ?? rect.left + rect.width / 2;
    const clientY = e.clientY ?? rect.top + rect.height / 2;
    const id = ++rippleId;
    setRipples((r) => [
      ...r,
      { id, x: clientX - rect.left - size / 2, y: clientY - rect.top - size / 2, size },
    ]);
    setTimeout(() => {
      setRipples((r) => r.filter((rp) => rp.id !== id));
    }, 550);
  }, []);

  const Tag = motion[as] || motion.div;

  return (
    <Tag
      ref={nodeRef}
      className={`tappable ${className}`}
      onPointerDown={addRipple}
      onClick={onClick}
      whileTap={{ scale: 0.96, transition: { duration: 0.12 } }}
      {...rest}
    >
      {children}
      {ripples.map((r) => (
        <span
          key={r.id}
          className="tappable__ripple"
          style={{ left: r.x, top: r.y, width: r.size, height: r.size }}
          aria-hidden="true"
        />
      ))}
    </Tag>
  );
}
