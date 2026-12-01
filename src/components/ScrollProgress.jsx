import { useEffect, useState } from "react";

// Thin gradient progress bar pinned to the very top of the viewport,
// filling left-to-right as the visitor scrolls through the page.
export default function ScrollProgress() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    function onScroll() {
      const scrollTop = window.scrollY;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? Math.min(scrollTop / max, 1) * 100 : 0);
    }
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <div className="pointer-events-none fixed inset-x-0 top-0 z-60 h-[3px] bg-transparent">
      <div
        className="h-full bg-gradient-to-r from-leaf via-lime to-gold shadow-[0_0_12px_rgba(212,245,100,0.6)]"
        style={{ width: `${progress}%` }}
      />
    </div>
  );
}
