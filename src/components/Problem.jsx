import { useMemo } from "react";
import { FiRadio } from "react-icons/fi";
import { useCountUp } from "../hooks/useCountUp";

const PARTICLE_COUNT = 20;

function useVoidPings(count) {
  return useMemo(
    () =>
      Array.from({ length: count }).map((_, i) => {
        const angle = (i / count) * Math.PI * 2 + (i % 2 === 0 ? 0.12 : -0.12);
        const distance = 150 + ((i * 37) % 90); // deterministic pseudo-randomness
        return {
          tx: `${Math.cos(angle) * distance}px`,
          ty: `${Math.sin(angle) * distance}px`,
          delay: `${-(i * (4.2 / count)).toFixed(2)}s`,
        };
      }),
    [count]
  );
}

export default function Problem() {
  const [countRef, sentValue] = useCountUp(20, { duration: 1500 });
  const pings = useVoidPings(PARTICLE_COUNT);

  return (
    <section id="problem" className="relative overflow-hidden bg-ink py-28 md:py-36">
      {/* Starfield / void backdrop */}
      <div className="starfield starfield-twinkle absolute inset-0 opacity-80" aria-hidden="true" />
      <div
        className="absolute inset-0"
        style={{ background: "radial-gradient(ellipse 70% 55% at 50% 45%, transparent 0%, #0a1d14 80%)" }}
        aria-hidden="true"
      />

      {/* Radar / signal visualization, centered behind the copy */}
      <div
        className="pointer-events-none absolute left-1/2 top-1/2 h-[460px] w-[460px] -translate-x-1/2 -translate-y-1/2 opacity-70 sm:h-[560px] sm:w-[560px]"
        aria-hidden="true"
      >
        <div className="radar-ring" />
        <div className="radar-ring" style={{ animationDelay: "-1.3s" }} />
        <div className="radar-ring" style={{ animationDelay: "-2.6s" }} />
        {pings.map((p, i) => (
          <span
            key={i}
            className="void-ping h-1.5 w-1.5 rounded-full bg-cream/80 shadow-[0_0_6px_2px_rgba(246,241,228,0.5)]"
            style={{ "--tx": p.tx, "--ty": p.ty, animationDelay: p.delay }}
          />
        ))}
      </div>

      <div className="relative z-10 mx-auto max-w-3xl px-5 text-center md:px-8">
        <p
          className="inline-flex items-center gap-2 rounded-full border border-coral/30 bg-coral/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-coral"
          data-aos="fade-up"
        >
          <FiRadio className="h-3.5 w-3.5 animate-pulse" />
          Signal: lost
        </p>

        {/* Kinetic stat row */}
        <div
          className="mx-auto mt-10 flex max-w-xl items-center justify-center gap-6 sm:gap-10"
          data-aos="zoom-in"
          data-aos-delay="100"
        >
          <div ref={countRef} className="text-center">
            <p className="font-display text-6xl font-bold text-cream sm:text-7xl md:text-8xl">
              {sentValue}
            </p>
            <p className="mt-1 text-[11px] font-semibold uppercase tracking-widest text-cream/40 sm:text-xs">
              Applications sent
            </p>
          </div>

          <div className="h-16 w-px shrink-0 bg-gradient-to-b from-transparent via-cream/15 to-transparent sm:h-20" />

          <div className="text-center">
            <p
              className="glitch-text font-display text-6xl font-bold text-cream/90 sm:text-7xl md:text-8xl"
              data-text="0"
            >
              0
            </p>
            <p className="mt-1 text-[11px] font-semibold uppercase tracking-widest text-coral/70 sm:text-xs">
              Replies received
            </p>
          </div>
        </div>

        <h2
          className="mt-10 font-display text-2xl font-bold leading-snug text-cream sm:text-3xl md:text-4xl"
          data-aos="fade-up"
          data-aos-delay="200"
        >
          No rejection. No confirmation.{" "}
          <span className="text-gradient">Just silence.</span>
        </h2>

        <p
          className="mx-auto mt-5 max-w-xl text-base text-cream/60 md:text-lg"
          data-aos="fade-up"
          data-aos-delay="300"
        >
          Thousands of young Nigerians — graduates, corps members, interns — send application
          after application into the same void, every single day.
        </p>

        <div className="mt-16 flex flex-col items-center gap-3" data-aos="zoom-in" data-aos-delay="400">
          <span className="relative flex h-3 w-3">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-leaf-light opacity-75" />
            <span className="relative inline-flex h-3 w-3 rounded-full bg-leaf-light" />
          </span>
          <p className="font-display text-lg font-bold text-cream md:text-xl">
            That's exactly why we built <span className="text-gradient">ibise.</span>
          </p>
          <p className="text-xs text-cream/40">Every signal gets a response. No more void.</p>
        </div>
      </div>
    </section>
  );
}
