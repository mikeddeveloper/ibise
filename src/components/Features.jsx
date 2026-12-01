import { useMemo } from "react";
import { FiMapPin, FiShield, FiMessageCircle, FiBookOpen, FiFileText, FiUsers, FiCheck, FiHeart } from "react-icons/fi";
import SpotlightCard from "./SpotlightCard";
import { DashedPath } from "../illustrations/Blobs";
import avatarStudent from "../assets/avatars/avatar-student.jpg";
import avatarProfessional from "../assets/avatars/avatar-professional.jpg";

// Small radar ping cluster reused from the Problem section's visual language —
// there it meant "sent into the void"; here it means "found, nearby, verified."
function MiniRadar({ color = "47,179,92" }) {
  const pings = useMemo(
    () =>
      Array.from({ length: 6 }).map((_, i) => {
        const angle = (i / 6) * Math.PI * 2;
        const dist = 30 + (i % 2) * 8;
        return { tx: `${Math.cos(angle) * dist}px`, ty: `${Math.sin(angle) * dist}px`, delay: `${-(i * 0.6)}s` };
      }),
    []
  );
  return (
    <div className="relative h-20 w-20">
      <div className="radar-ring" style={{ borderColor: `rgba(${color},0.4)` }} />
      <div className="radar-ring" style={{ borderColor: `rgba(${color},0.4)`, animationDelay: "-1.3s" }} />
      {pings.map((p, i) => (
        <span
          key={i}
          className="void-ping h-1.5 w-1.5 rounded-full"
          style={{ "--tx": p.tx, "--ty": p.ty, animationDelay: p.delay, background: `rgba(${color},0.9)`, animationDuration: "3.6s" }}
        />
      ))}
      <span className="absolute left-1/2 top-1/2 flex h-8 w-8 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-leaf text-ink shadow-md">
        <FiMapPin className="h-4 w-4" />
      </span>
    </div>
  );
}

function VerifiedBadge() {
  return (
    <div className="relative flex h-20 w-20 items-center justify-center overflow-hidden rounded-full bg-gradient-to-br from-gold to-coral">
      <FiShield className="h-8 w-8 text-ink" />
      <span className="absolute inset-0 scan-sweep bg-gradient-to-r from-transparent via-white/50 to-transparent" />
    </div>
  );
}

function ReplyBubbles() {
  return (
    <div className="relative flex h-20 w-full flex-col items-start justify-center gap-1.5 pl-1">
      <span className="bubble-sent rounded-full rounded-bl-sm bg-ink/8 px-3 py-1.5 text-[10px] font-semibold text-ink/60">
        Application sent
      </span>
      <span className="bubble-reply ml-4 flex items-center gap-1 rounded-full rounded-bl-sm bg-leaf px-3 py-1.5 text-[10px] font-bold text-ink">
        <FiCheck className="h-3 w-3" /> You're shortlisted!
      </span>
    </div>
  );
}

function NyscChips() {
  const chips = ["🎓", "📋", "🧑🏽‍💼"];
  return (
    <div className="relative flex h-16 items-center justify-center gap-6 sm:gap-10">
      <DashedPath className="absolute inset-x-0 top-1/2 -translate-y-1/2 text-leaf/40" />
      {chips.map((c, i) => (
        <span
          key={i}
          className="relative z-10 flex h-11 w-11 items-center justify-center rounded-full border border-ink/10 bg-white text-lg shadow-sm"
        >
          {c}
        </span>
      ))}
    </div>
  );
}

function CvStamp() {
  return (
    <div className="relative flex h-20 w-20 items-center justify-center rounded-2xl bg-leaf-light/15">
      <FiFileText className="h-7 w-7 text-leaf" />
      <span className="stamp-pop absolute -right-2 -top-1 flex items-center gap-1 rounded-full border-2 border-coral bg-paper px-2 py-0.5 text-[9px] font-bold text-coral">
        <FiCheck className="h-2.5 w-2.5" /> Reviewed
      </span>
    </div>
  );
}

function FeedRows() {
  const avatars = [avatarStudent, avatarProfessional];
  return (
    <div className="flex h-20 w-full flex-col justify-center gap-2.5">
      {avatars.map((avatar, i) => (
        <div key={i} className="flex items-center gap-2 rounded-xl bg-ink/5 px-2.5 py-2">
          <img src={avatar} alt="" className="h-5 w-5 shrink-0 rounded-full object-cover" loading="lazy" />
          <div className="flex-1 space-y-1">
            <div className="h-1.5 w-3/4 rounded-full bg-ink/15" />
            <div className="h-1.5 w-1/2 rounded-full bg-ink/10" />
          </div>
          {i === 0 && <FiHeart className="heart-pop h-3.5 w-3.5 shrink-0 fill-coral text-coral" />}
        </div>
      ))}
    </div>
  );
}

const features = [
  {
    icon: FiMapPin,
    title: "Jobs near you",
    desc: "Find work close to where you actually live — not only in Lagos or Abuja.",
    accent: "from-leaf to-leaf-light",
    span: "lg:col-span-2",
    visual: <MiniRadar color="47,179,92" />,
  },
  {
    icon: FiShield,
    title: "Verified employers",
    desc: "Every employer is checked before they can post, so you avoid fake jobs and scams.",
    accent: "from-gold to-coral",
    visual: <VerifiedBadge />,
  },
  {
    icon: FiMessageCircle,
    title: "A reply on every application",
    desc: "No more applying into the void and hearing absolutely nothing back.",
    accent: "from-coral to-gold",
    visual: <ReplyBubbles />,
  },
  {
    icon: FiBookOpen,
    title: "Internships & NYSC roles",
    desc: "Openings made specifically for students and corps members.",
    accent: "from-lime to-leaf",
    span: "lg:col-span-2",
    visual: <NyscChips />,
  },
  {
    icon: FiFileText,
    title: "Free CV review",
    desc: "Get your CV reviewed by real people, at absolutely no cost.",
    accent: "from-leaf-light to-lime",
    visual: <CvStamp />,
  },
  {
    icon: FiUsers,
    title: "A professional feed",
    desc: "Share wins, post updates and connect with others — like LinkedIn, made for us.",
    accent: "from-gold to-leaf",
    visual: <FeedRows />,
  },
];

export default function Features() {
  return (
    <section id="features" className="relative bg-paper py-24 text-ink md:py-32">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="mx-auto max-w-2xl text-center" data-aos="fade-up">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-leaf">For job seekers</p>
          <h2 className="mt-4 font-display text-3xl font-bold leading-tight sm:text-4xl md:text-5xl">
            Everything you need to <span className="bg-gradient-to-r from-leaf to-ink bg-clip-text text-transparent">actually get hired.</span>
          </h2>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((f, i) => (
            <SpotlightCard
              key={f.title}
              glow="47,179,92"
              data-cursor="hover"
              className={`group cursor-default overflow-hidden rounded-3xl border border-ink/8 bg-white p-7 shadow-[0_2px_20px_-4px_rgba(10,29,20,0.06)] transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_20px_40px_-10px_rgba(10,29,20,0.15)] ${f.span || ""}`}
              data-aos="fade-up"
              data-aos-delay={i * 80}
            >
              <div className="flex items-center justify-center rounded-2xl bg-ink/2">{f.visual}</div>

              <div className="mt-5 flex items-center gap-2.5">
                <span className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br ${f.accent}`}>
                  <f.icon className="h-4 w-4 text-ink" />
                </span>
                <h3 className="font-display text-lg font-bold">{f.title}</h3>
              </div>
              <p className="mt-2 text-sm leading-relaxed text-ink/60">{f.desc}</p>
            </SpotlightCard>
          ))}
        </div>
      </div>
    </section>
  );
}
