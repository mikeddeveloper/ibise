import { useMemo } from "react";
import { FiBriefcase, FiMapPin } from "react-icons/fi";

const sectors = [
  "Tech & Product", "Banking & Fintech", "Marketing", "Logistics", "Healthcare",
  "Media & Creative", "Agritech", "Customer Support", "Sales", "Education", "Engineering",
];

const cities = [
  "Lagos", "Ibadan", "Abuja", "Port Harcourt", "Kano", "Enugu", "Benin City",
  "Ilorin", "Abeokuta", "Kaduna", "Jos", "Remote",
];

// Faint constellation backdrop — nodes on a network, not a literal map,
// echoing the "signal" language from the Problem/Features sections: this
// strip is the network those signals actually travel across.
function NetworkMesh() {
  const nodes = useMemo(
    () =>
      Array.from({ length: 14 }).map((_, i) => ({
        x: ((i * 173) % 100),
        y: 20 + ((i * 59) % 60),
      })),
    []
  );
  return (
    <svg
      className="pointer-events-none absolute inset-0 h-full w-full opacity-35"
      preserveAspectRatio="none"
      viewBox="0 0 100 100"
      aria-hidden="true"
    >
      {nodes.map((n, i) =>
        i === 0 ? null : (
          <line
            key={`l-${i}`}
            x1={nodes[i - 1].x}
            y1={nodes[i - 1].y}
            x2={n.x}
            y2={n.y}
            stroke="rgba(246,241,228,0.18)"
            strokeWidth="0.15"
          />
        )
      )}
      {nodes.map((n, i) => (
        <circle key={`n-${i}`} cx={n.x} cy={n.y} r="0.5" fill="rgba(212,245,100,0.4)" />
      ))}
    </svg>
  );
}

function Row({ items, reverse, variant }) {
  const doubled = [...items, ...items];
  return (
    <div className="no-scrollbar flex overflow-hidden">
      <div
        className="marquee-track flex shrink-0 gap-3 pr-3"
        style={{ animationDirection: reverse ? "reverse" : "normal" }}
      >
        {doubled.map((item, i) => (
          <span
            key={item + i}
            className="group/pill relative flex shrink-0 items-center gap-2 rounded-full border border-cream/10 bg-white/3 px-5 py-2 text-sm font-medium text-cream/60 transition-colors hover:border-lime/30 hover:bg-white/6 hover:text-cream"
          >
            {variant === "city" ? (
              <>
                <FiMapPin className="h-3.5 w-3.5 text-leaf-light" />
                <span className="relative flex h-1.5 w-1.5">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-leaf-light opacity-60" />
                  <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-leaf-light" />
                </span>
              </>
            ) : (
              <FiBriefcase className="h-3.5 w-3.5 text-gold" />
            )}
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}

export default function TrustStrip() {
  return (
    <section className="relative overflow-hidden border-y border-white/5 bg-ink py-14">
      <NetworkMesh />

      <div className="relative mb-8 flex flex-col items-center gap-3" data-aos="fade-up">
        <span className="inline-flex items-center gap-2 rounded-full border border-leaf/25 bg-leaf/10 px-3.5 py-1 text-[10px] font-bold uppercase tracking-[0.2em] text-leaf-light">
          <span className="relative flex h-1.5 w-1.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-leaf-light opacity-70" />
            <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-leaf-light" />
          </span>
          Live network
        </span>
        <p className="font-display text-base font-bold text-cream sm:text-lg">
          Opportunities across every sector &amp; every state
        </p>
      </div>

      <div
        className="relative space-y-3 mask-[linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]"
        data-aos="fade-up"
        data-aos-delay="100"
      >
        <Row items={sectors} variant="sector" />
        <Row items={cities} reverse variant="city" />
      </div>
    </section>
  );
}
