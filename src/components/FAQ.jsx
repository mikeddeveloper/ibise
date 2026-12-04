import { useState } from "react";
import { FiPlus, FiDollarSign, FiShield, FiBookOpen, FiMessageCircle, FiCalendar, FiMail } from "react-icons/fi";
import SpotlightCard from "./SpotlightCard";

const faqs = [
  {
    icon: FiDollarSign,
    q: "Is ibise free for job seekers?",
    a: "Yes — searching and applying for jobs on ibise is completely free for job seekers, always.",
  },
  {
    icon: FiShield,
    q: "How do you verify employers?",
    a: "Every business is manually checked before they're allowed to post a job, so you can apply with confidence and avoid fake listings or scams.",
  },
  {
    icon: FiBookOpen,
    q: "I'm an NYSC corps member — is this for me?",
    a: "Absolutely. Ibise has openings specifically for NYSC corps members, alongside internships made for students and fresh graduates.",
  },
  {
    icon: FiMessageCircle,
    q: "What happens if I don't get a reply?",
    a: "That's the whole point of ibise — every application gets tracked, and employers are expected to respond. No more applying into silence.",
  },
  {
    icon: FiCalendar,
    q: "When does ibise launch?",
    a: "We're launching soon. Join the waitlist and we'll email you the moment ibise is live in your area.",
  },
];

export default function FAQ() {
  const [open, setOpen] = useState(0);

  return (
    <section id="faq" className="relative overflow-hidden bg-paper py-24 text-ink md:py-32">
      <div className="dot-grid absolute inset-0 opacity-15 mask-[radial-gradient(ellipse_70%_60%_at_50%_0%,black,transparent)]" aria-hidden="true" />

      <div className="relative mx-auto max-w-6xl px-5 md:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          {/* Left: intro + contact card, sticky on desktop */}
          <div className="lg:sticky lg:top-32 lg:self-start" data-aos="fade-up">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-leaf">FAQ</p>
            <h2 className="mt-4 font-display text-3xl font-bold leading-tight sm:text-4xl">
              Questions, answered.
            </h2>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-ink/55">
              Everything you need to know before you join. Can't find your answer? We're one
              email away.
            </p>

            <SpotlightCard
              as="a"
              href="mailto:hello@ibise.com.ng"
              data-cursor="hover"
              glow="47,179,92"
              className="mt-8 flex items-center gap-3 overflow-hidden rounded-2xl border border-ink/10 bg-white p-4 shadow-sm transition-transform duration-300 hover:-translate-y-0.5"
            >
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-leaf/10 text-leaf">
                <FiMail className="h-4.5 w-4.5" />
              </span>
              <span>
                <span className="block text-sm font-bold">Still curious?</span>
                <span className="block text-xs text-ink/50">hello@ibise.com.ng</span>
              </span>
            </SpotlightCard>
          </div>

          {/* Right: accordion */}
          <div className="space-y-3">
            {faqs.map((item, i) => {
              const isOpen = open === i;
              return (
                <SpotlightCard
                  key={item.q}
                  glow="47,179,92"
                  data-cursor="hover"
                  data-aos="fade-up"
                  data-aos-delay={i * 60}
                  className="overflow-hidden rounded-2xl border border-ink/10 bg-white transition-shadow duration-300"
                >
                  <span className="pointer-events-none absolute right-5 top-3 select-none font-display text-4xl font-bold text-ink/4">
                    {String(i + 1).padStart(2, "0")}
                  </span>

                  <button
                    onClick={() => setOpen(isOpen ? -1 : i)}
                    className="relative flex w-full items-center gap-4 px-5 py-5 text-left sm:px-6"
                  >
                    <span
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl transition-colors duration-300 ${
                        isOpen ? "bg-leaf text-ink" : "bg-leaf/10 text-leaf"
                      }`}
                    >
                      <item.icon className="h-4 w-4" />
                    </span>
                    <span className="flex-1 font-display text-sm font-bold sm:text-base">{item.q}</span>
                    <FiPlus
                      className={`h-4 w-4 shrink-0 text-leaf transition-transform duration-300 ${
                        isOpen ? "rotate-45" : ""
                      }`}
                    />
                  </button>

                  <div
                    className="grid transition-[grid-template-rows] duration-300 ease-out"
                    style={{ gridTemplateRows: isOpen ? "1fr" : "0fr" }}
                  >
                    <div className="overflow-hidden">
                      <p className="px-5 pb-5 pl-18 text-sm leading-relaxed text-ink/60 sm:px-6 sm:pl-19">
                        {item.a}
                      </p>
                    </div>
                  </div>
                </SpotlightCard>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
