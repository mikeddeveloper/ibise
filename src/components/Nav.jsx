import { useEffect, useState } from "react";
import { LogoMark, IconMenu, IconClose } from "../icons";

const LINKS = [
  { href: "#product", label: "How it works" },
  { href: "#employers", label: "For employers" },
  { href: "#resume", label: "Resume help" },
  { href: "#feed", label: "Feed" },
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
  }, [open]);

  return (
    <header className={`nav ${scrolled ? "nav--scrolled" : ""}`}>
      <div className="container nav__inner">
        <a href="#top" className="nav__logo" onClick={() => setOpen(false)}>
          <LogoMark />
          <span>Ibisee</span>
        </a>

        <nav className="nav__links" aria-label="Primary">
          {LINKS.map((l) => (
            <a key={l.href} href={l.href}>
              {l.label}
            </a>
          ))}
        </nav>

        <div className="nav__actions">
          <a href="#waitlist" className="nav__login">
            Log in
          </a>
          <a href="#waitlist" className="btn btn--gold btn--small">
            Join Ibisee
          </a>
        </div>

        <button
          className="nav__toggle"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <IconClose /> : <IconMenu />}
        </button>
      </div>

      <div className={`nav__mobile ${open ? "nav__mobile--open" : ""}`}>
        {LINKS.map((l) => (
          <a key={l.href} href={l.href} onClick={() => setOpen(false)}>
            {l.label}
          </a>
        ))}
        <a href="#waitlist" className="nav__login" onClick={() => setOpen(false)}>
          Log in
        </a>
        <a href="#waitlist" className="btn btn--gold" onClick={() => setOpen(false)}>
          Join Ibisee
        </a>
      </div>
    </header>
  );
}
