import { useLayoutEffect, useRef } from "react";
import { gsap } from "../lib/smoothScroll";
import { PEOPLE } from "../lib/people";
import SectionHeading from "./SectionHeading";
import WovenTexture from "./WovenTexture";

const CITIES = [
  { name: "Lagos", x: 22, y: 74 },
  { name: "Ibadan", x: 34, y: 64 },
  { name: "Abuja", x: 52, y: 40 },
  { name: "Enugu", x: 66, y: 56 },
  { name: "Kano", x: 50, y: 14 },
  { name: "Port Harcourt", x: 46, y: 86 },
];

const PERSONAS = [
  { photo: PEOPLE.halima.photo, label: "Final-year student" },
  { photo: PEOPLE.segun.photo, label: "NYSC corps member" },
  { photo: PEOPLE.bola.photo, label: "Internship seeker" },
];

export default function Mission() {
  const mapRef = useRef(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".mission-pin",
        { scale: 0 },
        {
          scale: 1,
          duration: 0.55,
          ease: "back.out(2.6)",
          stagger: 0.1,
          svgOrigin: (_, target) => `${target.dataset.x} ${target.dataset.y}`,
          scrollTrigger: {
            trigger: mapRef.current,
            start: "top 75%",
          },
        }
      );
    }, mapRef);
    return () => ctx.revert();
  }, []);

  return (
    <section className="section section--dark mission" id="mission">
      <WovenTexture className="adire-bg--mission" id="weave-mission" />
      <div className="container mission__grid">
        <div>
          <SectionHeading title="Built for the gap after graduation." tone="cream" lead="" />
          <p className="section-lead section-lead--cream">
            Every year, Nigeria sends another cohort of graduates, NYSC corps
            members and interns out to look for the work that makes their degree
            worth something. Ibisee is built for exactly that stretch — the
            months between &ldquo;I just finished school&rdquo; and &ldquo;I just
            got hired&rdquo;.
          </p>
          <p className="section-lead section-lead--cream">
            Our mission is simple: shorten that stretch, for as many young people
            as we can reach.
          </p>

          <div className="persona-row">
            {PERSONAS.map((p) => (
              <div className="persona" key={p.label}>
                <img src={p.photo} alt="" />
                <span>{p.label}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="mission__map" ref={mapRef}>
          <svg viewBox="0 0 100 100" className="mission__map-svg" aria-hidden="true">
            <path
              d="M18 20 L58 10 L82 26 L88 48 L74 62 L70 86 L48 92 L28 80 L14 60 L10 36 Z"
              fill="var(--surface)"
              stroke="var(--surface-line)"
              strokeWidth="0.6"
            />
            {CITIES.map((c) => (
              <g key={c.name} className="mission-pin" data-x={c.x} data-y={c.y}>
                <g transform={`translate(${c.x} ${c.y}) scale(0.22) translate(-14 -24)`}>
                  <path
                    d="M14 4c-4.4 0-8 3.5-8 7.9C6 17.8 14 24 14 24s8-6.2 8-12.1C22 7.5 18.4 4 14 4Z"
                    fill="var(--gold)"
                    stroke="var(--bg)"
                    strokeWidth="1.2"
                  />
                  <circle cx="14" cy="11.6" r="3.1" fill="var(--bg)" />
                </g>
                <text
                  x={c.x}
                  y={c.y + 6.5}
                  className="mission-pin__label"
                  textAnchor="middle"
                >
                  {c.name}
                </text>
              </g>
            ))}
          </svg>
          <p className="mission__map-caption">
            Wherever you are between Lagos and Kano, there&rsquo;s a reason to
            open the app.
          </p>
        </div>
      </div>
    </section>
  );
}
