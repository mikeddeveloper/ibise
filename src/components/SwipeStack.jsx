import { useState } from "react";
import { motion, useMotionValue, useTransform } from "framer-motion";
import Tappable from "./Tappable";

const DECK = [
  {
    id: 1,
    role: "Product Design Intern",
    company: "Flux Studio",
    place: "Yaba, Lagos",
    dist: "0.8 km",
    tags: ["Figma", "Entry level"],
    applicants: 24,
    posted: "2d ago",
  },
  {
    id: 2,
    role: "NYSC Teaching Corper",
    company: "Bright Minds Academy",
    place: "Agodi, Ibadan",
    dist: "2.4 km",
    tags: ["Education", "NYSC"],
    applicants: 9,
    posted: "5h ago",
  },
  {
    id: 3,
    role: "Junior Data Analyst",
    company: "Northbeam",
    place: "Lekki, Lagos",
    dist: "1.1 km",
    tags: ["SQL", "Excel"],
    applicants: 41,
    posted: "1d ago",
  },
];

export default function SwipeStack() {
  const [deck, setDeck] = useState(DECK);
  const [history, setHistory] = useState([]);

  function handleDecision(id, decision) {
    const card = deck.find((c) => c.id === id);
    setDeck((prev) => prev.filter((c) => c.id !== id));
    setHistory((prev) => [...prev, { ...card, decision }]);
  }

  const appliedCount = history.filter((h) => h.decision === "applied").length;

  function reset() {
    setDeck(DECK);
    setHistory([]);
  }

  return (
    <div className="swipe">
      <div className="swipe__stage">
        {deck.length === 0 && (
          <motion.div
            className="swipe__done"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
          >
            <p>
              That&rsquo;s everything nearby for today
              {appliedCount > 0 ? ` — you applied to ${appliedCount}.` : "."}
            </p>
            <Tappable as="button" type="button" onClick={reset}>
              See them again
            </Tappable>
          </motion.div>
        )}
        {deck
          .slice(0, 3)
          .reverse()
          .map((job, i) => {
            const depth = deck.length > 3 ? 2 : deck.slice(0, 3).length - 1 - i;
            return (
              <SwipeCard
                key={job.id}
                job={job}
                depth={depth}
                isTop={depth === 0}
                onDecide={handleDecision}
              />
            );
          })}
      </div>
      <div className="swipe__hint">Drag a card — right to apply, left to pass</div>
    </div>
  );
}

function SwipeCard({ job, depth, isTop, onDecide }) {
  const x = useMotionValue(0);
  const rotate = useTransform(x, [-180, 180], [-14, 14]);
  const applyOpacity = useTransform(x, [20, 110], [0, 1]);
  const passOpacity = useTransform(x, [-110, -20], [1, 0]);

  function onDragEnd(_, info) {
    if (info.offset.x > 120) {
      onDecide(job.id, "applied");
    } else if (info.offset.x < -120) {
      onDecide(job.id, "skipped");
    }
  }

  return (
    <motion.div
      className="swipe-card"
      style={{
        x: isTop ? x : 0,
        rotate: isTop ? rotate : 0,
        zIndex: 10 - depth,
      }}
      initial={false}
      animate={{
        scale: 1 - depth * 0.05,
        y: depth * 10,
        opacity: depth > 2 ? 0 : 1,
      }}
      exit={{
        x: x.get() > 0 ? 260 : -260,
        opacity: 0,
        rotate: x.get() > 0 ? 18 : -18,
        transition: { duration: 0.35 },
      }}
      drag={isTop ? "x" : false}
      dragConstraints={{ left: 0, right: 0 }}
      dragElastic={0.7}
      onDragEnd={onDragEnd}
      whileTap={{ cursor: "grabbing" }}
    >
      {isTop && (
        <>
          <motion.span className="swipe-card__stamp swipe-card__stamp--apply" style={{ opacity: applyOpacity }}>
            Apply
          </motion.span>
          <motion.span className="swipe-card__stamp swipe-card__stamp--pass" style={{ opacity: passOpacity }}>
            Pass
          </motion.span>
        </>
      )}

      <div className="swipe-card__logo">{job.company.slice(0, 2).toUpperCase()}</div>
      <p className="swipe-card__role">{job.role}</p>
      <p className="swipe-card__company">{job.company}</p>
      <p className="swipe-card__place">
        {job.place} &middot; <strong>{job.dist} away</strong>
      </p>
      <div className="swipe-card__tags">
        {job.tags.map((t) => (
          <span key={t}>{t}</span>
        ))}
      </div>
      <p className="swipe-card__meta">
        {job.applicants} applicants &middot; posted {job.posted}
      </p>

      {isTop && (
        <div className="swipe-card__buttons">
          <Tappable
            as="button"
            type="button"
            className="swipe-card__btn swipe-card__btn--pass"
            onClick={() => onDecide(job.id, "skipped")}
            aria-label="Pass on this role"
          >
            ✕
          </Tappable>
          <Tappable
            as="button"
            type="button"
            className="swipe-card__btn swipe-card__btn--apply"
            onClick={() => onDecide(job.id, "applied")}
            aria-label="Apply to this role"
          >
            ✓
          </Tappable>
        </div>
      )}
    </motion.div>
  );
}
