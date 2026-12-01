import { FiZap, FiAward, FiTarget } from "react-icons/fi";
import WaitlistForm from "./WaitlistForm";
import { GradientBlob, GrainOverlay } from "../illustrations/Blobs";

const perks = [
  { icon: FiZap, text: "Early access before public launch" },
  { icon: FiAward, text: "A founding member badge on your profile" },
  { icon: FiTarget, text: "Priority matching the day we launch near you" },
];

export default function Waitlist() {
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
            <WaitlistForm variant="full" />
          </div>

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
