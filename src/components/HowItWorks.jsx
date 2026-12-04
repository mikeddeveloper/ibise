import { FiUserPlus, FiSearch, FiCheckCircle } from "react-icons/fi";
import { DashedPath } from "../illustrations/Blobs";

const steps = [
  {
    icon: FiUserPlus,
    yoruba: "ọ̀kan",
    title: "Create your profile",
    desc: "Tell us who you are — student, corps member or fresh graduate — and what kind of work you're after.",
  },
  {
    icon: FiSearch,
    yoruba: "èjì",
    title: "Get matched nearby",
    desc: "We surface verified roles close to where you live, filtered to fit your skills and goals.",
  },
  {
    icon: FiCheckCircle,
    yoruba: "ẹ̀ta",
    title: "Apply & get a real reply",
    desc: "Every application is tracked. You get an answer, every time — no more silence.",
  },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="relative overflow-hidden bg-ink py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <div className="mx-auto max-w-xl text-center" data-aos="fade-up">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-leaf-light">How it works</p>
          <h2 className="mt-4 font-display text-3xl font-bold text-cream sm:text-4xl md:text-5xl">
            Three steps to your <span className="text-gradient">next job.</span>
          </h2>
        </div>

        <div className="relative mt-16 grid grid-cols-1 gap-10 md:grid-cols-3 md:gap-6">
          <DashedPath className="absolute left-0 right-0 top-8 w-full text-leaf-light/30" />

          {steps.map((s, i) => (
            <div
              key={s.title}
              data-cursor="hover"
              className="group relative text-center"
              data-aos="fade-up"
              data-aos-delay={i * 150}
            >
              <div className="relative mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-forest ring-1 ring-cream/10 transition-all duration-300 group-hover:-translate-y-1 group-hover:ring-leaf-light/40 group-hover:shadow-[0_0_30px_-6px_rgba(95,220,138,0.5)]">
                <span className="absolute -top-2 -right-2 flex h-6 w-6 items-center justify-center rounded-full bg-lime font-display text-[11px] font-bold text-ink">
                  {i + 1}
                </span>
                <s.icon className="h-6 w-6 text-leaf-light transition-transform duration-300 group-hover:scale-110" />
              </div>
              <p className="mt-4 font-display text-[11px] font-semibold uppercase tracking-[0.2em] text-leaf-light/50">
                {s.yoruba}
              </p>
              <h3 className="mt-1 font-display text-lg font-bold text-cream">{s.title}</h3>
              <p className="mx-auto mt-2 max-w-xs text-sm leading-relaxed text-cream/60">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
