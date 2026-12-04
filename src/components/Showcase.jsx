import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Phone from "./Phone";
import SectionHeading from "./SectionHeading";
import Tappable from "./Tappable";

const JOBS = [
  { id: 1, role: "Junior Data Analyst", place: "Lekki, Lagos", dist: 1.1, type: "full-time", tone: "gold" },
  { id: 2, role: "NYSC Teaching Corper", place: "Agodi, Ibadan", dist: 2.4, type: "nysc", tone: "emerald" },
  { id: 3, role: "Customer Support Intern", place: "Wuse, Abuja", dist: 3.7, type: "internship", tone: "magenta" },
  { id: 4, role: "Marketing Intern", place: "Yaba, Lagos", dist: 4.5, type: "internship", tone: "gold" },
  { id: 5, role: "NYSC IT Support", place: "Garki, Abuja", dist: 6.2, type: "nysc", tone: "emerald" },
  { id: 6, role: "Junior Backend Developer", place: "GRA, Enugu", dist: 7.4, type: "full-time", tone: "magenta" },
  { id: 7, role: "Operations Intern", place: "Oluyole, Ibadan", dist: 8.8, type: "internship", tone: "gold" },
];

const FILTERS = [
  { id: "all", label: "All roles" },
  { id: "internship", label: "Internship" },
  { id: "nysc", label: "NYSC" },
  { id: "full-time", label: "Full-time" },
];

export default function Showcase() {
  const [radius, setRadius] = useState(5);
  const [filter, setFilter] = useState("all");
  const [toast, setToast] = useState(null);
  const [saved, setSaved] = useState(() => new Set());
  const prevIds = useRef(null);
  const toastTimer = useRef(null);

  function toggleSave(id) {
    setSaved((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }

  const visible = JOBS.filter(
    (j) => j.dist <= radius && (filter === "all" || j.type === filter)
  ).sort((a, b) => a.dist - b.dist);

  useEffect(() => {
    const currentIds = new Set(visible.map((j) => j.id));
    if (prevIds.current) {
      const added = visible.find((j) => !prevIds.current.has(j.id));
      if (added) {
        clearTimeout(toastTimer.current);
        setToast(added);
        toastTimer.current = setTimeout(() => setToast(null), 2400);
      }
    }
    prevIds.current = currentIds;
    return () => clearTimeout(toastTimer.current);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [radius, filter]);

  return (
    <section className="section section--alt showcase" id="how-it-works">
      <div className="container showcase__grid">
        <div className="showcase__copy">
          <SectionHeading
            title="Search by distance, not just by keyword."
            lead="Open the app and the first thing you see is what’s close — ranked by how far you’d actually have to travel, with transport cost in mind, not just job title."
            tone="cream"
          />

          <div className="radius-control">
            <div className="radius-control__row">
              <span>Search radius from your lodge</span>
              <strong>{radius} km</strong>
            </div>
            <input
              type="range"
              min={1}
              max={10}
              step={1}
              value={radius}
              onChange={(e) => setRadius(Number(e.target.value))}
              className="radius-slider"
              style={{ "--fill": `${((radius - 1) / 9) * 100}%` }}
              aria-label="Search radius in kilometers"
            />
          </div>

          <div className="filter-chips" role="group" aria-label="Filter by role type">
            {FILTERS.map((f) => (
              <Tappable
                key={f.id}
                as="button"
                type="button"
                className={`filter-chip ${filter === f.id ? "is-active" : ""}`}
                onClick={() => setFilter(f.id)}
              >
                {f.label}
              </Tappable>
            ))}
          </div>

          <p className="showcase__hint">
            This is the real filter — drag the radius or tap a type and watch
            the phone update.
          </p>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.92, rotate: -3 }}
          whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <Phone tone="light">
            <div className="nearby-app">
              <div className="nearby-app__head">
                <p className="nearby-app__title">
                  {visible.length} {visible.length === 1 ? "role" : "roles"} within {radius} km
                </p>
                <span className="radius-badge">{radius}km</span>
              </div>

              <AnimatePresence>
                {toast && (
                  <motion.div
                    className="nearby-toast"
                    initial={{ height: 0, opacity: 0, marginBottom: 0 }}
                    animate={{ height: "auto", opacity: 1, marginBottom: 10 }}
                    exit={{ height: 0, opacity: 0, marginBottom: 0 }}
                    transition={{ duration: 0.3, ease: "easeOut" }}
                    style={{ overflow: "hidden" }}
                  >
                    <div style={{ padding: "8px 10px" }}>
                      New match &middot; {toast.role} &middot; {toast.dist}km away
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              <motion.div className="nearby-app__list" layout>
                <AnimatePresence initial={false}>
                  {visible.length === 0 && (
                    <motion.p
                      key="empty"
                      className="nearby-app__empty"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                    >
                      Nothing in range yet — try widening the radius.
                    </motion.p>
                  )}
                  {visible.map((j) => (
                    <Tappable
                      className="nearby-row"
                      key={j.id}
                      onClick={() => toggleSave(j.id)}
                      layout
                      initial={{ opacity: 0, y: -10, scale: 0.97 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      transition={{ duration: 0.3, ease: "easeOut" }}
                    >
                      <div className="nearby-row__top">
                        <p className="nearby-row__role">{j.role}</p>
                        <span className="nearby-row__top-right">
                          <span className="nearby-row__dist">{j.dist} km</span>
                          <svg
                            width="14"
                            height="14"
                            viewBox="0 0 14 14"
                            fill={saved.has(j.id) ? "currentColor" : "none"}
                            className="nearby-row__save"
                            aria-hidden="true"
                          >
                            <path
                              d="M3.5 2.5h7a.5.5 0 0 1 .5.5v8.5l-4-2.4-4 2.4V3a.5.5 0 0 1 .5-.5Z"
                              stroke="currentColor"
                              strokeWidth="1.2"
                              strokeLinejoin="round"
                            />
                          </svg>
                        </span>
                      </div>
                      <p className="nearby-row__place">{j.place}</p>
                      <div className="nearby-row__bar">
                        <motion.span
                          className={`nearby-row__bar-fill nearby-row__bar-fill--${j.tone}`}
                          initial={false}
                          animate={{ width: `${Math.max(12, 100 - (j.dist / radius) * 85)}%` }}
                          transition={{ duration: 0.4, ease: "easeOut" }}
                        />
                      </div>
                    </Tappable>
                  ))}
                </AnimatePresence>
              </motion.div>
            </div>
          </Phone>
        </motion.div>
      </div>
    </section>
  );
}
