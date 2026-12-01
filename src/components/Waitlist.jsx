import { useState } from "react";
import { FiZap, FiAward, FiTarget } from "react-icons/fi";
import WaitlistForm from "./WaitlistForm";
import { GradientBlob, GrainOverlay } from "../illustrations/Blobs";
import { useWaitlistCount } from "../hooks/useWaitlistCount";
import avatarGrad from "../assets/avatars/avatar-grad.jpg";
import avatarStudent from "../assets/avatars/avatar-student.jpg";
import avatarIntern from "../assets/avatars/avatar-intern.jpg";
import avatarProfessional from "../assets/avatars/avatar-professional.jpg";

const perks = [
  { icon: FiZap, text: "Early access before public launch" },
  { icon: FiAward, text: "A founding member badge on your profile" },
  { icon: FiTarget, text: "Priority matching the day we launch near you" },
];

const stackAvatars = [avatarStudent, avatarGrad, avatarIntern, avatarProfessional];

export default function Waitlist() {
  const liveCount = useWaitlistCount();
  const [bump, setBump] = useState(0);
  const count = liveCount === null ? null : liveCount + bump;

  return (
    <section id="waitlist" className="grain relative overflow-hidden bg-ink py-24 md:py-32">
      <GrainOverlay />
      <GradientBlob className="left-1/2 top-0 -translate-x-1/2" from="#2fb35c" to="transparent" size={600} />

      <div className="relative z-10 mx-auto max-w-3xl px-5 md:px-8">
        <div className="glass gradient-border rounded-4xl p-8 text-center sm:p-14" data-aos="zoom-in">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-lime">Join the waitlist</p>
          <h2 className="mt-4 font-display text-3xl font-bold leading-tight text-cream sm:text-4xl md:text-5xl">
            Be first in line for <span className="text-gradient">your place of work.</span>
          </h2>
          <p className="mx-auto mt-4 max-w-md text-sm text-cream/60 md:text-base">
            Join students, NYSC corps members, fresh graduates and employers getting ready for
            launch.
          </p>

          <div className="mx-auto mt-9 max-w-lg text-left">
            <WaitlistForm variant="full" onSuccess={() => setBump((b) => b + 1)} />
          </div>

          {count !== null && (
            <div className="mt-7 flex items-center justify-center gap-3" data-aos="fade-up" data-aos-delay="50">
              <div className="flex -space-x-2">
                {stackAvatars.map((avatar, i) => (
                  <img
                    key={i}
                    src={avatar}
                    alt=""
                    className="h-7 w-7 rounded-full border-2 border-ink object-cover"
                    loading="lazy"
                  />
                ))}
                {count > stackAvatars.length && (
                  <span className="flex h-7 w-7 items-center justify-center rounded-full border-2 border-ink bg-lime text-[10px] font-bold text-ink">
                    +{count - stackAvatars.length}
                  </span>
                )}
              </div>
              <p className="text-xs text-cream/50">
                <span key={count} className="count-bump inline-block font-bold text-cream">
                  {count}
                </span>{" "}
                {count === 1 ? "person has" : "people have"} already joined
              </p>
            </div>
          )}

          <div className="mx-auto mt-10 grid max-w-xl grid-cols-1 gap-4 sm:grid-cols-3">
            {perks.map((p) => (
              <div key={p.text} className="flex flex-col items-center gap-2 text-center">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-cream/5">
                  <p.icon className="h-4 w-4 text-lime" />
                </span>
                <p className="text-xs text-cream/60">{p.text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
