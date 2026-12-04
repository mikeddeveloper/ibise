import { useLayoutEffect, useRef } from "react";
import { gsap } from "../lib/smoothScroll";

export default function SectionHeading({ title, lead, tone = "ink", align = "left", id }) {
  const headRef = useRef(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const words = headRef.current.querySelectorAll(".reveal-word > span");
      gsap.fromTo(
        words,
        { yPercent: 115, rotate: 3 },
        {
          yPercent: 0,
          rotate: 0,
          duration: 0.9,
          ease: "power4.out",
          stagger: 0.045,
          scrollTrigger: {
            trigger: headRef.current,
            start: "top 85%",
          },
        }
      );

      if (headRef.current.querySelector(".section__lead")) {
        gsap.fromTo(
          headRef.current.querySelector(".section__lead"),
          { autoAlpha: 0, y: 16 },
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.8,
            delay: 0.25,
            ease: "power3.out",
            scrollTrigger: {
              trigger: headRef.current,
              start: "top 85%",
            },
          }
        );
      }
    }, headRef);

    return () => ctx.revert();
  }, []);

  const words = title.split(" ");

  return (
    <div
      className={`section__head section__head--${align}`}
      ref={headRef}
      id={id}
    >
      <h2 className={`reveal-heading reveal-heading--${tone}`}>
        {words.map((w, i) => (
          <span className="reveal-word" key={i}>
            <span>
              {w}
              {i < words.length - 1 ? " " : ""}
            </span>
          </span>
        ))}
      </h2>
      {lead && (
        <p className={`section-lead section__lead ${tone === "cream" ? "section-lead--cream" : ""}`}>
          {lead}
        </p>
      )}
    </div>
  );
}
