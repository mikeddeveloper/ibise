import { FiMapPin } from "react-icons/fi";
import { FaXTwitter, FaInstagram, FaLinkedinIn, FaTiktok } from "react-icons/fa6";

const columns = [
  {
    title: "Product",
    links: [
      { label: "For job seekers", href: "#features" },
      { label: "For employers", href: "#employers" },
      { label: "How it works", href: "#how-it-works" },
      { label: "FAQ", href: "#faq" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "Our mission", href: "#top" },
      { label: "Join the waitlist", href: "#waitlist" },
      { label: "Contact us", href: "mailto:hello@ibise.com.ng" },
    ],
  },
];

const socials = [
  { icon: FaXTwitter, href: "#", label: "X / Twitter" },
  { icon: FaInstagram, href: "#", label: "Instagram" },
  { icon: FaLinkedinIn, href: "#", label: "LinkedIn" },
  { icon: FaTiktok, href: "#", label: "TikTok" },
];

// Slow-rotating circular "seal" stamp — a small creative flourish tucked
// beside the wordmark, text set on a circular path around the edge.
function Seal() {
  const id = "footer-seal-path";
  return (
    <svg
      viewBox="0 0 100 100"
      className="spin-slow pointer-events-none h-16 w-16 shrink-0 text-cream/30"
      aria-hidden="true"
    >
      <defs>
        <path id={id} d="M 50,50 m -38,0 a 38,38 0 1,1 76,0 a 38,38 0 1,1 -76,0" />
      </defs>
      <circle cx="50" cy="50" r="38" fill="none" stroke="currentColor" strokeWidth="0.5" />
      <text fill="currentColor" fontSize="7.2" letterSpacing="2">
        <textPath href={`#${id}`}>MADE IN NIGERIA &#8226; EST. 2026 &#8226; IBI IṢẸ́ &#8226; </textPath>
      </text>
      <circle cx="50" cy="12" r="2.4" fill="var(--color-lime)" />
    </svg>
  );
}

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-ink pt-20">
      {/* Oversized watermark, echoing the giant quote mark in the Mission section */}
      <p
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-10 left-1/2 w-full -translate-x-1/2 select-none text-center font-display text-[22vw] font-bold leading-none text-cream/3 sm:text-[16vw]"
      >
        ibise
      </p>

      <div className="relative mx-auto max-w-7xl px-5 pb-10 md:px-8">
        <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <div className="flex items-center justify-between gap-4">
              <a href="#top" className="flex items-center gap-2">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-leaf to-lime">
                  <FiMapPin className="h-4 w-4 text-ink" />
                </span>
                <span className="font-display text-xl font-bold text-cream">ibise</span>
              </a>
              <Seal />
            </div>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-cream/50">
              Your place of work. Real jobs from verified employers near you, and a reply on every
              application.
            </p>
            <div className="mt-6 flex gap-3">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  aria-label={s.label}
                  data-cursor="hover"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-cream/15 text-cream/60 transition hover:border-lime/50 hover:text-lime"
                >
                  <s.icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          {columns.map((col) => (
            <div key={col.title}>
              <p className="font-display text-sm font-bold text-cream">{col.title}</p>
              <ul className="mt-4 space-y-3">
                {col.links.map((l) => (
                  <li key={l.label}>
                    <a href={l.href} className="text-sm text-cream/50 transition hover:text-cream">
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-white/5 pt-6 sm:flex-row">
          <p className="text-xs text-cream/30">
            © {new Date().getFullYear()} Ibise, founded by Adegboyega Ayomide Michael. Made for
            young Nigerians, with 🇳🇬 pride.
          </p>
          <p className="text-xs text-cream/30">Place of work · ibi iṣẹ́</p>
        </div>
      </div>
    </footer>
  );
}
