import { FiShield, FiMessageCircle, FiMapPin, FiBookOpen, FiChevronDown } from "react-icons/fi";
import PhoneMockup from "./PhoneMockup";
import WaitlistForm from "./WaitlistForm";
import RevealWords from "./RevealWords";
import { GradientBlob, GrainOverlay } from "../illustrations/Blobs";
import avatarGrad from "../assets/avatars/avatar-grad.jpg";
import avatarStudent from "../assets/avatars/avatar-student.jpg";
import avatarIntern from "../assets/avatars/avatar-intern.jpg";
import avatarProfessional from "../assets/avatars/avatar-professional.jpg";

const floatChips = [
  { icon: FiShield, text: "Employer verified", pos: "left-[-10px] top-[6%] sm:left-[-34px]", delay: "0s" },
  { icon: FiMessageCircle, text: "You got a reply!", pos: "right-[-14px] top-[40%] sm:right-[-38px]", delay: "0.6s" },
  { icon: FiMapPin, text: "2.3km away", pos: "left-[-18px] bottom-[16%] sm:left-[-44px]", delay: "1.1s" },
  { icon: FiBookOpen, text: "NYSC roles open", pos: "right-[6%] -top-5 sm:-top-7", delay: "1.6s" },
];

const avatarGroup = [
  { src: avatarGrad, alt: "Smiling recent graduate" },
  { src: avatarStudent, alt: "Smiling student" },
  { src: avatarIntern, alt: "Smiling intern" },
  { src: avatarProfessional, alt: "Smiling young professional" },
];

export default function Hero() {
  return (
    <section id="top" className="grain relative overflow-hidden bg-ink pb-24 pt-36 md:pb-32 md:pt-44">
      <GrainOverlay />
      <div className="dot-grid absolute inset-0 mask-[radial-gradient(ellipse_80%_60%_at_50%_0%,black,transparent)]" />
      <GradientBlob className="-left-40 -top-40" from="#2fb35c" to="transparent" size={520} />
      <GradientBlob className="-right-32 top-20" from="#d4f564" to="transparent" size={420} delay="2s" />
      <GradientBlob className="bottom-0 left-1/3" from="#ffb627" to="transparent" size={360} delay="4s" />

      <div className="relative z-10 mx-auto grid max-w-7xl grid-cols-1 items-center gap-16 px-5 md:px-8 lg:grid-cols-2 lg:gap-8">
        {/* Left: copy */}
        <div data-aos="fade-up">
          <div
            className="inline-flex items-center gap-2 rounded-full border border-leaf/30 bg-leaf/10 px-4 py-1.5 text-xs font-semibold text-leaf-light"
            data-aos="fade-up"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-leaf-light opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-leaf-light" />
            </span>
            Launching soon across Nigeria
          </div>

          <h1 className="mt-6 font-display text-4xl font-bold leading-[1.08] text-cream sm:text-5xl md:text-6xl">
            <RevealWords text="Your place of" />
            <br className="hidden sm:block" />
            <span className="text-gradient">
              <RevealWords text="work." startDelay={0.35} />
            </span>
          </h1>

          <p className="mt-3 font-display text-sm font-medium text-cream/50">
            <em>ibi iṣẹ́</em> — Yoruba for "place of work"
          </p>

          <p className="mt-6 max-w-lg text-base leading-relaxed text-cream/70 md:text-lg">
            Real jobs from <span className="text-cream font-semibold">verified employers</span> near
            you — internships, NYSC placements and full-time roles — with a{" "}
            <span className="text-cream font-semibold">reply on every application</span>. Built for
            graduating students, corps members and fresh graduates.
          </p>

          <div className="mt-8 max-w-md" data-aos="fade-up" data-aos-delay="150">
            <WaitlistForm variant="compact" />
          </div>

          <div className="mt-8 flex items-center gap-3" data-aos="fade-up" data-aos-delay="250">
            <div className="flex -space-x-2">
              {avatarGroup.map((avatar, i) => (
                <img
                  key={i}
                  src={avatar.src}
                  alt={avatar.alt}
                  className="h-9 w-9 rounded-full border-2 border-ink object-cover"
                  loading="lazy"
                />
              ))}
            </div>
            <p className="text-xs text-cream/50">
              Built for students, NYSC corps members &amp; fresh graduates across Nigeria
            </p>
          </div>
        </div>

        {/* Right: phone mockup with floating proof chips */}
        <div className="relative mx-auto flex justify-center lg:justify-end" data-aos="fade-up" data-aos-delay="200">
          <div className="relative">
            <PhoneMockup />
            {floatChips.map(({ icon: Icon, text, pos, delay }) => (
              <div
                key={text}
                data-cursor="hover"
                className={`glass chip-bob absolute z-30 flex items-center gap-2 rounded-full px-3.5 py-2 text-xs font-semibold text-cream shadow-xl ${pos}`}
                style={{ animationDelay: delay }}
                data-aos="zoom-in"
                data-aos-delay={300 + Number(delay.replace("s", "")) * 300}
              >
                <Icon className="h-3.5 w-3.5 text-lime" />
                {text}
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-20 flex justify-center">
        <a href="#problem" data-cursor="hover" className="flex flex-col items-center gap-1 text-cream/30 transition hover:text-cream/60">
          <span className="text-[10px] font-semibold uppercase tracking-widest">Scroll</span>
          <FiChevronDown className="h-4 w-4 animate-bounce" />
        </a>
      </div>
    </section>
  );
}
