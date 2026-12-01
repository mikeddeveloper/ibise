import { useEffect, useRef, useState } from "react";
import { FiArrowRight, FiCheck, FiLoader } from "react-icons/fi";
import confetti from "canvas-confetti";
import { useWaitlist } from "../hooks/useWaitlist";
import Button from "./Button";

export default function WaitlistForm({ variant = "compact", className = "", onSuccess }) {
  const [email, setEmail] = useState("");
  const [role, setRole] = useState("seeker");
  const { status, error, submit } = useWaitlist();
  const successRef = useRef(null);

  function handleSubmit(e) {
    e.preventDefault();
    submit({ email, role });
  }

  useEffect(() => {
    if (status !== "success") return;
    onSuccess?.();
    const origin = { x: 0.5, y: 0.6 };
    const el = successRef.current;
    if (el) {
      const rect = el.getBoundingClientRect();
      origin.x = (rect.left + rect.width / 2) / window.innerWidth;
      origin.y = (rect.top + rect.height / 2) / window.innerHeight;
    }
    confetti({
      particleCount: 90,
      spread: 75,
      startVelocity: 32,
      ticks: 180,
      gravity: 0.9,
      origin,
      colors: ["#2fb35c", "#d4f564", "#ffb627", "#5fdc8a"],
      disableForReducedMotion: true,
    });
  }, [status]);

  if (status === "success") {
    return (
      <div
        ref={successRef}
        className={`flex items-center gap-3 rounded-2xl border border-leaf/30 bg-leaf/10 px-5 py-4 ${className}`}
      >
        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-leaf text-ink">
          <FiCheck className="h-5 w-5" />
        </span>
        <div>
          <p className="font-display text-sm font-bold text-cream">You're on the list! 🎉</p>
          <p className="text-xs text-cream/60">We'll email you the moment ibise opens near you.</p>
        </div>
      </div>
    );
  }

  const isFull = variant === "full";

  return (
    <form onSubmit={handleSubmit} className={className}>
      {isFull && (
        <div className="mb-4 flex flex-wrap gap-2" role="radiogroup" aria-label="I am a">
          {[
            { id: "seeker", label: "🎓 Job seeker / NYSC corps member" },
            { id: "employer", label: "🏢 Employer" },
          ].map((opt) => (
            <button
              type="button"
              key={opt.id}
              data-cursor="hover"
              onClick={() => setRole(opt.id)}
              className={`rounded-full px-4 py-2 text-xs font-semibold transition-colors ${
                role === opt.id
                  ? "bg-lime text-ink"
                  : "border border-cream/20 text-cream/70 hover:border-cream/40"
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>
      )}

      <div className="flex flex-col gap-3 sm:flex-row">
        <input
          type="email"
          required
          data-cursor="hover"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="you@example.com"
          className="w-full flex-1 rounded-full border border-cream/15 bg-white/5 px-5 py-3.5 text-sm text-cream placeholder:text-cream/40 outline-none ring-lime/50 transition focus:border-lime/50 focus:ring-2"
        />
        <Button type="submit" size="md" disabled={status === "loading"} className="shrink-0">
          {status === "loading" ? (
            <FiLoader className="h-4 w-4 animate-spin" />
          ) : (
            <>
              Join waitlist <FiArrowRight className="h-4 w-4" />
            </>
          )}
        </Button>
      </div>
      {status === "error" && <p className="mt-2 text-xs font-medium text-coral">{error}</p>}
      {!isFull && (
        <p className="mt-2 text-xs text-cream/40">No spam. One email when we launch near you.</p>
      )}
    </form>
  );
}
