import { useState } from "react";
import {
  DndContext,
  DragOverlay,
  PointerSensor,
  useDraggable,
  useDroppable,
  useSensor,
  useSensors,
} from "@dnd-kit/core";
import { CSS } from "@dnd-kit/utilities";
import { motion } from "framer-motion";
import { PEOPLE } from "../lib/people";
import SectionHeading from "./SectionHeading";

const STAGES = [
  { id: "new", name: "New", tone: "gold" },
  { id: "screening", name: "Screening", tone: "emerald" },
  { id: "interview", name: "Interview", tone: "magenta" },
  { id: "offer", name: "Offer", tone: "ink" },
];

const TONE_COLOR = {
  gold: "var(--gold)",
  emerald: "var(--emerald)",
  magenta: "var(--magenta)",
  ink: "var(--ink)",
};

const INITIAL_CANDIDATES = [
  { id: "kf", photo: PEOPLE.kemi.photo, name: PEOPLE.kemi.name, role: "Backend NYSC", score: 88, stage: "new" },
  { id: "to", photo: PEOPLE.tunde.photo, name: PEOPLE.tunde.name, role: "Product Intern", score: 74, stage: "new" },
  { id: "ba", photo: PEOPLE.bola.photo, name: PEOPLE.bola.name, role: "Growth Intern", score: 91, stage: "screening" },
  { id: "cn", photo: PEOPLE.chidi.photo, name: PEOPLE.chidi.name, role: "Data Analyst", score: 92, stage: "interview" },
];

export default function Employer() {
  const [candidates, setCandidates] = useState(INITIAL_CANDIDATES);
  const [activeId, setActiveId] = useState(null);

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 6 } })
  );

  const activeCandidate = candidates.find((c) => c.id === activeId);

  function handleDragEnd(event) {
    const { active, over } = event;
    setActiveId(null);
    if (!over) return;
    setCandidates((prev) =>
      prev.map((c) => (c.id === active.id ? { ...c, stage: over.id } : c))
    );
  }

  return (
    <section className="section section--paper employer" id="employers">
      <div className="container employer__grid">
        <div>
          <SectionHeading
            title="Hiring shouldn’t feel like guesswork."
            lead="Post a role, set what matters — location, skills, availability — and watch candidates sort themselves into a pipeline you can actually see. Message anyone directly, no agency and no spreadsheet in between."
          />
          <ul className="showcase__list showcase__list--ink">
            <li>One posting reaches seekers already sorted by distance to you.</li>
            <li>
              Drag a candidate between stages — go on, try it on the board.
            </li>
            <li>Keep notes on every candidate your whole team can see.</li>
          </ul>
          <a href="#waitlist" className="btn btn--ink">
            I&rsquo;m hiring
          </a>
        </div>

        <motion.div
          className="dashboard"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
        >
          <div className="dashboard__bar">
            <span className="dashboard__tag">Open role</span>
            <p>Frontend Intern — Lagos · {candidates.length} applicants</p>
          </div>

          <div className="dashboard__funnel" aria-hidden="true">
            {STAGES.map((stage) => {
              const count = candidates.filter((c) => c.stage === stage.id).length;
              const pct = (count / candidates.length) * 100;
              return pct > 0 ? (
                <motion.span
                  key={stage.id}
                  style={{ background: TONE_COLOR[stage.tone] }}
                  initial={false}
                  animate={{ width: `${pct}%` }}
                  transition={{ duration: 0.4, ease: "easeOut" }}
                />
              ) : null;
            })}
          </div>

          <DndContext
            sensors={sensors}
            onDragStart={(e) => setActiveId(e.active.id)}
            onDragEnd={handleDragEnd}
            onDragCancel={() => setActiveId(null)}
          >
            <div className="dashboard__board">
              {STAGES.map((stage) => (
                <Column
                  key={stage.id}
                  stage={stage}
                  candidates={candidates.filter((c) => c.stage === stage.id)}
                />
              ))}
            </div>

            <DragOverlay>
              {activeCandidate ? <Card candidate={activeCandidate} overlay /> : null}
            </DragOverlay>
          </DndContext>
        </motion.div>
      </div>
    </section>
  );
}

function Column({ stage, candidates }) {
  const { setNodeRef, isOver } = useDroppable({ id: stage.id });

  return (
    <div
      ref={setNodeRef}
      className={`dash-col ${isOver ? "dash-col--over" : ""}`}
    >
      <p className={`dash-col__head dash-col__head--${stage.tone}`}>
        {stage.name}
        <span>{candidates.length}</span>
      </p>
      {candidates.map((c) => (
        <Card key={c.id} candidate={c} />
      ))}
      {candidates.length === 0 && <div className="dash-col__empty">Drop here</div>}
    </div>
  );
}

function Card({ candidate, overlay = false }) {
  const { attributes, listeners, setNodeRef, transform, isDragging } = useDraggable({
    id: candidate.id,
  });

  const style = {
    transform: CSS.Translate.toString(transform),
  };

  return (
    <div
      ref={overlay ? undefined : setNodeRef}
      style={overlay ? undefined : style}
      {...(overlay ? {} : listeners)}
      {...(overlay ? {} : attributes)}
      className={`dash-card ${isDragging ? "dash-card--ghost" : ""} ${
        overlay ? "dash-card--overlay" : ""
      }`}
    >
      <div className="dash-card__top">
        <img src={candidate.photo} alt="" className="dash-card__avatar" />
        <div className="dash-card__info">
          <p className="dash-card__name">{candidate.name}</p>
          <p className="dash-card__role">{candidate.role}</p>
        </div>
        <span className="dash-card__score">{candidate.score}%</span>
      </div>
      <div className="dash-card__meter">
        <span
          className="dash-card__meter-fill"
          style={{
            width: `${candidate.score}%`,
            background: candidate.score >= 85 ? "var(--emerald)" : "var(--gold)",
          }}
        />
      </div>
    </div>
  );
}
