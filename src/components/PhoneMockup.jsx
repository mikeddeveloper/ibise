import { useEffect, useState } from "react";
import { FiShield, FiMapPin, FiSearch, FiHome, FiBriefcase, FiMessageCircle, FiUser, FiCheck } from "react-icons/fi";
import { useTilt } from "../hooks/useTilt";

const jobs = [
  {
    letter: "T",
    color: "bg-leaf",
    title: "Frontend Intern",
    company: "Teknobyte Ltd",
    meta: "Ibadan · 1.2km away",
    status: "reply",
  },
  {
    letter: "G",
    color: "bg-gold",
    title: "NYSC — Admin Officer",
    company: "Greenfield Logistics",
    meta: "Lagos · Corps member",
    status: "verified",
  },
  {
    letter: "A",
    color: "bg-coral",
    title: "Social Media Associate",
    company: "Afriq Brands",
    meta: "Remote · Full-time",
    status: "verified",
  },
];

export default function PhoneMockup({ className = "" }) {
  const tiltRef = useTilt({ max: 7, scale: 1.015 });
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setActiveIndex((i) => (i + 1) % jobs.length);
    }, 2600);
    return () => clearInterval(id);
  }, []);

  return (
    <div
      ref={tiltRef}
      className={`relative w-67.5 sm:w-75 select-none transition-transform duration-300 ease-out will-change-transform ${className}`}
    >
      {/* Phone shell */}
      <div className="phone-shell relative rounded-[2.6rem] bg-ink p-3 border border-white/10">
        {/* Dynamic island */}
        <div className="absolute left-1/2 top-3 z-20 h-6 w-28 -translate-x-1/2 rounded-full bg-black/80" />

        {/* Live pulse indicator */}
        <div className="absolute right-6 top-6 z-20 flex items-center gap-1.5 rounded-full bg-black/60 px-2 py-1">
          <span className="relative flex h-1.5 w-1.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-lime opacity-75" />
            <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-lime" />
          </span>
          <span className="text-[8px] font-bold uppercase tracking-wide text-cream/80">Live</span>
        </div>

        {/* Screen */}
        <div className="relative overflow-hidden rounded-[2.1rem] bg-paper aspect-[9/19.5]">
          {/* Status bar */}
          <div className="flex items-center justify-between px-5 pt-4 text-[11px] font-semibold text-ink/70">
            <span>9:41</span>
            <span className="flex items-center gap-1">
              <span className="h-1.5 w-1.5 rounded-full bg-ink/60" />
              <span className="h-1.5 w-1.5 rounded-full bg-ink/60" />
              <span className="h-1.5 w-1.5 rounded-full bg-ink/60" />
            </span>
          </div>

          {/* App header */}
          <div className="px-5 pt-3">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-[10px] text-ink/50">Good morning</p>
                <p className="font-display text-sm font-bold text-ink">Hi, Tolu 👋</p>
              </div>
              <div className="h-8 w-8 rounded-full bg-gradient-to-br from-leaf to-lime" />
            </div>
            <div className="mt-1 flex items-center gap-1 text-[10px] text-leaf font-semibold">
              <FiMapPin className="h-3 w-3" /> Ibadan, Oyo State
            </div>

            {/* Search bar */}
            <div className="mt-3 flex items-center gap-2 rounded-full bg-ink/5 px-3 py-2">
              <FiSearch className="h-3.5 w-3.5 text-ink/40" />
              <span className="text-[10px] text-ink/40">Search jobs near you…</span>
            </div>
          </div>

          {/* Job cards */}
          <div className="mt-3 space-y-2 px-4">
            {jobs.map((job, i) => {
              const isActive = i === activeIndex;
              return (
                <div
                  key={job.title}
                  className={`chip-bob rounded-2xl border bg-white p-3 shadow-sm transition-all duration-500 ${
                    isActive ? "border-leaf/50 shadow-[0_0_0_3px_rgba(47,179,92,0.15)]" : "border-ink/5"
                  }`}
                  style={{ animationDelay: `${i * 0.5}s`, animationDuration: "5s" }}
                >
                  <div className="flex items-start gap-2.5">
                    <div className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-xl ${job.color} font-display text-xs font-bold text-ink`}>
                      {job.letter}
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-1">
                        <p className="truncate text-[11px] font-bold text-ink">{job.title}</p>
                      </div>
                      <p className="truncate text-[10px] text-ink/50">{job.company}</p>
                      <p className="mt-0.5 truncate text-[9px] text-ink/40">{job.meta}</p>
                    </div>
                  </div>
                  <div className="mt-2 flex items-center justify-between">
                    {job.status === "verified" ? (
                      <span className="inline-flex items-center gap-1 rounded-full bg-leaf/10 px-2 py-0.5 text-[8.5px] font-bold text-leaf">
                        <FiShield className="h-2.5 w-2.5" /> Verified employer
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 rounded-full bg-gold/15 px-2 py-0.5 text-[8.5px] font-bold text-gold">
                        <FiCheck className="h-2.5 w-2.5" /> Reply received
                      </span>
                    )}
                    <span className="rounded-full bg-ink px-2.5 py-1 text-[8.5px] font-bold text-cream">Apply</span>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Bottom nav */}
          <div className="absolute inset-x-3 bottom-3 flex items-center justify-between rounded-2xl bg-ink px-5 py-3">
            <FiHome className="h-4 w-4 text-lime" />
            <FiBriefcase className="h-4 w-4 text-cream/40" />
            <FiMessageCircle className="h-4 w-4 text-cream/40" />
            <FiUser className="h-4 w-4 text-cream/40" />
          </div>
        </div>
      </div>

      {/* Side button details */}
      <div className="absolute -left-[3px] top-24 h-10 w-[3px] rounded-r bg-white/10" />
      <div className="absolute -left-[3px] top-40 h-14 w-[3px] rounded-r bg-white/10" />
      <div className="absolute -right-[3px] top-32 h-16 w-[3px] rounded-l bg-white/10" />
    </div>
  );
}
