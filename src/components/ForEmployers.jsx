import { FiMapPin, FiSliders, FiArrowRight, FiBriefcase, FiCheck } from "react-icons/fi";
import Button from "./Button";
import SpotlightCard from "./SpotlightCard";
import { useTilt } from "../hooks/useTilt";
import { useCountUp } from "../hooks/useCountUp";
import avatarGrad from "../assets/avatars/avatar-grad.jpg";
import avatarStudent from "../assets/avatars/avatar-student.jpg";
import avatarIntern from "../assets/avatars/avatar-intern.jpg";
import avatarProfessional from "../assets/avatars/avatar-professional.jpg";

// One full sweep of the radar beam, in seconds — candidate "detect" pulses
// are timed off this so each one flashes right as the beam passes over it.
const SWEEP_DURATION = 6;

const candidates = [
  { avatar: avatarStudent, name: "Amara", match: 96, angle: 25, dist: 58 },
  { avatar: avatarGrad, name: "Tobi", match: 91, angle: 105, dist: 92 },
  { avatar: avatarIntern, name: "Chidi", match: 88, angle: 200, dist: 68 },
  { avatar: avatarProfessional, name: "Debo", match: 99, angle: 305, dist: 88, hired: true },
];

export default function ForEmployers() {
  const tiltRef = useTilt({ max: 5, scale: 1.01 });
  const [countRef, matchCount] = useCountUp(candidates.length * 3 + 2, { duration: 1400 });

  return (
    <section id="employers" className="relative overflow-hidden bg-forest py-24 md:py-32">
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-14 px-5 md:px-8 lg:grid-cols-2">
        <div data-aos="fade-up">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">For employers</p>
          <h2 className="mt-4 font-display text-3xl font-bold leading-tight text-cream sm:text-4xl md:text-5xl">
            Post jobs. Meet verified talent. Hire faster.
          </h2>
          <p className="mt-5 max-w-md text-base leading-relaxed text-cream/70">
            Reach motivated students, corps members and fresh graduates near your business —
            and manage every applicant in one simple dashboard.
          </p>

          <ul className="mt-8 space-y-4">
            <li className="flex items-start gap-3">
              <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-cream/10">
                <FiMapPin className="h-4 w-4 text-gold" />
              </span>
              <div>
                <p className="font-semibold text-cream">Post jobs, find talent nearby</p>
                <p className="text-sm text-cream/60">Reach candidates in your own city, not the whole country.</p>
              </div>
            </li>
            <li className="flex items-start gap-3">
              <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-cream/10">
                <FiSliders className="h-4 w-4 text-gold" />
              </span>
              <div>
                <p className="font-semibold text-cream">Simple HR tools</p>
                <p className="text-sm text-cream/60">Manage applicants and hiring without the spreadsheet chaos.</p>
              </div>
            </li>
          </ul>

          <Button as="a" href="#waitlist" variant="light" className="mt-9">
            Register your business <FiArrowRight className="h-4 w-4" />
          </Button>
        </div>

        {/* Talent radar — verified candidates surfacing around the open role,
            picked up and highlighted as the sweep passes, one already hired. */}
        <div data-aos="fade-up" data-aos-delay="150">
          <SpotlightCard
            as="div"
            ref={tiltRef}
            glow="212,245,100"
            data-cursor="hover"
            className="glass mx-auto max-w-md rounded-3xl p-6 transition-transform duration-300 ease-out will-change-transform"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="font-display text-sm font-bold text-cream">Frontend Intern</p>
                <p className="text-[11px] text-cream/45">Live applicant radar</p>
              </div>
              <div ref={countRef} className="flex items-center gap-1.5 rounded-full bg-lime/15 px-3 py-1.5">
                <span className="relative flex h-1.5 w-1.5">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-lime opacity-75" />
                  <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-lime" />
                </span>
                <span className="text-xs font-bold text-lime">{matchCount} matched</span>
              </div>
            </div>

            <div className="relative mx-auto mt-7 h-60 w-60 sm:h-72 sm:w-72">
              {/* Radar screen backdrop + concentric range rings */}
              <div className="dot-grid absolute inset-0 rounded-full opacity-40 mask-[radial-gradient(circle,black,transparent_75%)]" />
              <div className="absolute inset-0 rounded-full border border-cream/10" />
              <div className="absolute inset-[15%] rounded-full border border-cream/8" />
              <div className="absolute inset-[34%] rounded-full border border-cream/8" />

              {/* Rotating sweep beam, clipped to the circle */}
              <div className="radar-sweep-beam absolute inset-0 overflow-hidden rounded-full" />

              {/* Center beacon: the role broadcasting its opening */}
              <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
                <span className="radar-ring" />
                <span className="radar-ring" style={{ animationDelay: "-2s" }} />
                <span className="shadow-glow relative z-10 flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-leaf to-lime">
                  <FiBriefcase className="h-5 w-5 text-ink" />
                </span>
              </div>

              {/* Candidates found by the sweep */}
              {candidates.map((c) => {
                const rad = ((c.angle - 90) * Math.PI) / 180;
                const x = Math.cos(rad) * c.dist;
                const y = Math.sin(rad) * c.dist;
                const delay = (c.angle / 360) * SWEEP_DURATION;
                return (
                  <div
                    key={c.name}
                    className="absolute left-1/2 top-1/2 flex flex-col items-center gap-1"
                    style={{ transform: `translate(calc(-50% + ${x}px), calc(-50% + ${y}px))` }}
                  >
                    <div className="relative">
                      {c.hired ? (
                        <span className="absolute inset-0 -m-1 rounded-full bg-lime/30 blur-[3px]" />
                      ) : (
                        <span
                          className="detect-ring absolute inset-0 rounded-full border border-lime/70"
                          style={{ animationDelay: `${delay}s` }}
                        />
                      )}
                      <img
                        src={c.avatar}
                        alt={c.name}
                        className={`relative h-9 w-9 rounded-full border-2 object-cover ${
                          c.hired ? "border-lime" : "border-cream/40"
                        }`}
                        loading="lazy"
                      />
                      {c.hired && (
                        <span className="absolute -right-1 -top-1 z-10 flex h-4 w-4 items-center justify-center rounded-full bg-lime">
                          <FiCheck className="h-2.5 w-2.5 text-ink" />
                        </span>
                      )}
                    </div>
                    <span className="whitespace-nowrap rounded-full bg-ink/85 px-2 py-0.5 text-[9px] font-bold text-cream shadow-sm">
                      {c.name} · {c.match}%
                    </span>
                  </div>
                );
              })}
            </div>

            <p className="mt-5 text-center text-[11px] text-cream/40">
              {candidates[candidates.length - 1].name} was hired in 4 days — verified talent, found near you.
            </p>
          </SpotlightCard>
        </div>
      </div>
    </section>
  );
}
