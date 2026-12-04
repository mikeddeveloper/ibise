import { useCountUp } from "../hooks/useCountUp";

const stats = [
  { target: 100, suffix: "%", label: "Employers verified before they can post" },
  { target: 3, suffix: "", label: "Simple steps from profile to applying" },
  { target: 1, suffix: "", label: "Reply guaranteed on every application" },
];

function Stat({ target, suffix, label }) {
  const [ref, value] = useCountUp(target, { duration: 1400 });
  return (
    <div ref={ref} className="text-center">
      <p className="font-display text-4xl font-bold text-cream sm:text-5xl">
        {value}
        <span className="text-gradient">{suffix}</span>
      </p>
      <p className="mx-auto mt-2 max-w-[14rem] text-xs text-cream/50 sm:text-sm">{label}</p>
    </div>
  );
}

export default function PromiseStats() {
  return (
    <section className="relative bg-ink pb-20">
      <div className="mx-auto max-w-4xl px-5 md:px-8">
        <div
          className="grid grid-cols-1 gap-10 rounded-3xl border border-white/8 bg-white/[0.02] px-8 py-10 sm:grid-cols-3"
          data-aos="fade-up"
        >
          {stats.map((s, i) => (
            <div key={s.label} data-aos="zoom-in" data-aos-delay={i * 120}>
              <Stat {...s} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
