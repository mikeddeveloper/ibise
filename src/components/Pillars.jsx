import { motion } from "framer-motion";
import { IconPin, IconFeed, IconPipeline, IconResume, IconCheck } from "../icons";
import { PEOPLE } from "../lib/people";
import SectionHeading from "./SectionHeading";
import TiltCard from "./TiltCard";

export default function Pillars() {
  return (
    <section className="section section--paper pillars" id="product">
      <div className="container">
        <SectionHeading
          title="Four things stand between graduation and a first real offer."
          lead="Ibisee is built around all four, in one place — not four separate apps you have to juggle."
        />

        <div className="bento">
          <TiltCard className="bento__cell bento__cell--wide bento__cell--gold" strength={5}>
            <div className="bento__text">
              <IconPin className="bento__icon" />
              <h3>Jobs near me</h3>
              <p>
                See roles you can actually get to. Ibisee ranks openings by distance
                first, so a job offer doesn&rsquo;t mean a relocation you can&rsquo;t
                afford or a three-hour commute each way.
              </p>
            </div>
            <MiniMap />
          </TiltCard>

          <TiltCard className="bento__cell bento__cell--magenta" strength={7}>
            <IconFeed className="bento__icon" />
            <h3>Social feed</h3>
            <p>
              Follow people in your field, post your wins, get seen. Share projects
              and certificates the way you&rsquo;d post anywhere else — except
              everyone watching is hiring.
            </p>
            <FacePile />
          </TiltCard>

          <TiltCard className="bento__cell bento__cell--ink" strength={7}>
            <IconPipeline className="bento__icon" />
            <h3>A hiring tool for HR managers</h3>
            <p>
              Employers post a role once and review every applicant in one pipeline
              — no more sorting through a pile of email attachments.
            </p>
            <MatchPreview />
          </TiltCard>

          <TiltCard className="bento__cell bento__cell--wide bento__cell--emerald" strength={5} id="resume">
            <div className="bento__text">
              <IconResume className="bento__icon" />
              <h3>Free resume help</h3>
              <p>
                Turn a final-year project into a resume a recruiter keeps reading.
                Guided, free resume help built for a first-time job seeker — not
                just another template.
              </p>
            </div>
            <MiniScore />
          </TiltCard>
        </div>
      </div>
    </section>
  );
}

function MiniMap() {
  const pins = [
    { x: 130, y: 70, scale: 1.3, color: "#f0a93c" },
    { x: 54, y: 100, scale: 1, color: "#2e9e6b" },
    { x: 178, y: 50, scale: 1, color: "#d6407a" },
  ];
  return (
    <div className="mini-map" aria-hidden="true">
      <svg width="100%" height="100%" viewBox="0 0 220 150">
        <defs>
          <pattern id="mapgrid" width="22" height="22" patternUnits="userSpaceOnUse">
            <rect width="22" height="22" fill="none" />
            <path d="M22 0H0V22" stroke="#e4ddc8" strokeWidth="1.5" fill="none" />
          </pattern>
        </defs>
        <rect width="220" height="150" rx="16" fill="#f7f2e4" />
        <rect width="220" height="150" rx="16" fill="url(#mapgrid)" />
        <path d="M20 110 Q70 40 130 70 T210 30" stroke="#e2912a" strokeWidth="2.5" fill="none" strokeDasharray="2 6" />
        {pins.map((p) => (
          <g key={p.color} transform={`translate(${p.x - 7 * p.scale} ${p.y - 12 * p.scale}) scale(${p.scale})`}>
            <path
              d="M7 0C2.9 0 0 3 0 6.8 0 11.2 7 16.5 7 16.5s7-5.3 7-9.7C14 3 11.1 0 7 0Z"
              fill={p.color}
              stroke="#15173a"
              strokeWidth="0.8"
            />
            <circle cx="7" cy="6.8" r="2.1" fill="#15173a" />
          </g>
        ))}
      </svg>
      <span className="mini-map__tag">0.8 km · Product Design Intern</span>
    </div>
  );
}

function FacePile() {
  const faces = [PEOPLE.feyisayo, PEOPLE.ayo, PEOPLE.bola];
  return (
    <div className="face-pile">
      <div className="face-pile__stack">
        {faces.map((p) => (
          <img key={p.name} src={p.photo} alt="" />
        ))}
      </div>
      <p>People in your field are posting today</p>
    </div>
  );
}

function MatchPreview() {
  return (
    <div className="match-preview">
      <img src={PEOPLE.chidi.photo} alt="" />
      <div>
        <p className="match-preview__name">Chidi N.</p>
        <p className="match-preview__role">Data Analyst</p>
      </div>
      <span className="match-preview__score">92% match</span>
    </div>
  );
}

function MiniScore() {
  return (
    <div className="mini-score" aria-hidden="true">
      <div className="mini-score__row">
        <span>Resume strength</span>
        <strong>86</strong>
      </div>
      <div className="mini-score__bar">
        <motion.span
          initial={{ width: "0%" }}
          whileInView={{ width: "86%" }}
          viewport={{ once: true, amount: 0.8 }}
          transition={{ duration: 1.1, ease: "easeOut", delay: 0.2 }}
        />
      </div>
      <ul className="mini-score__list">
        <li>
          <IconCheck /> Impact framed with numbers
        </li>
        <li>
          <IconCheck /> Keywords matched to the role
        </li>
      </ul>
    </div>
  );
}
