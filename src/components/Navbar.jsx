import { useEffect, useState } from "react";
import { FiMenu, FiX, FiMapPin } from "react-icons/fi";
import Button from "./Button";

const links = [
  { href: "#features", label: "For job seekers" },
  { href: "#employers", label: "For employers" },
  { href: "#how-it-works", label: "How it works" },
  { href: "#faq", label: "FAQ" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-ink/90 py-3 shadow-lg shadow-black/30 backdrop-blur-xl border-b border-white/5"
          : "bg-transparent py-5"
      }`}
    >
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="flex items-center justify-between">
          <a href="#top" data-cursor="hover" className="flex items-center gap-2">
            <span className="relative flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-leaf to-lime">
              <FiMapPin className="h-4 w-4 text-ink" />
              <span className="absolute -right-1 -top-1 flex h-2.5 w-2.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-gold opacity-75" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full border border-ink bg-gold" />
              </span>
            </span>
            <span className="font-display text-xl font-bold tracking-tight text-cream">
              ibise
            </span>
          </a>

          <nav className="hidden items-center gap-8 md:flex">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                data-cursor="hover"
                className="text-sm font-medium text-cream/70 transition-colors hover:text-cream"
              >
                {l.label}
              </a>
            ))}
          </nav>

          <div className="hidden md:block">
            <Button as="a" href="#waitlist" size="sm">
              Join the waitlist
            </Button>
          </div>

          <button
            className="flex h-9 w-9 items-center justify-center rounded-lg text-cream md:hidden"
            onClick={() => setOpen((v) => !v)}
            aria-label="Toggle menu"
          >
            {open ? <FiX className="h-5 w-5" /> : <FiMenu className="h-5 w-5" />}
          </button>
        </div>

        {open && (
          <div className="glass mt-3 flex flex-col gap-1 rounded-2xl p-4 md:hidden">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="rounded-lg px-3 py-2.5 text-sm font-medium text-cream/80 hover:bg-white/5"
              >
                {l.label}
              </a>
            ))}
            <Button as="a" href="#waitlist" size="sm" className="mt-2 justify-center" onClick={() => setOpen(false)}>
              Join the waitlist
            </Button>
          </div>
        )}
      </div>
    </header>
  );
}
