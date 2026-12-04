import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { gsap } from "../lib/smoothScroll";
import { PEOPLE } from "../lib/people";
import Phone from "./Phone";
import MagneticButton from "./MagneticButton";
import SwipeStack from "./SwipeStack";
import WovenTexture from "./WovenTexture";
import Tappable from "./Tappable";
import {
  IconComment,
  IconHome,
  IconBriefcase,
  IconMessage,
  IconUser,
} from "../icons";

const TAB_ORDER = ["home", "jobs", "messages"];

export default function Hero() {
  const headRef = useRef(null);
  const phoneWrapRef = useRef(null);
  const autoTimer = useRef(null);
  const [tab, setTab] = useState("home");
  const [liked, setLiked] = useState(false);
  const [likeCount, setLikeCount] = useState(37);

  const px = useMotionValue(0.5);
  const py = useMotionValue(0.5);
  const springX = useSpring(px, { stiffness: 120, damping: 16 });
  const springY = useSpring(py, { stiffness: 120, damping: 16 });
  const rotateX = useTransform(springY, [0, 1], [8, -8]);
  const rotateY = useTransform(springX, [0, 1], [-10, 10]);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ delay: 0.15 });
      tl.fromTo(
        headRef.current.querySelectorAll(".reveal-word > span"),
        { yPercent: 120, rotate: 4 },
        { yPercent: 0, rotate: 0, duration: 1, ease: "power4.out", stagger: 0.05 }
      )
        .fromTo(
          ".hero__sub, .hero__proof",
          { autoAlpha: 0, y: 18 },
          { autoAlpha: 1, y: 0, duration: 0.7, stagger: 0.12, ease: "power3.out" },
          "-=0.5"
        )
        .fromTo(
          ".hero__ctas .magnetic",
          { autoAlpha: 0, y: 14, scale: 0.92 },
          { autoAlpha: 1, y: 0, scale: 1, duration: 0.6, stagger: 0.1, ease: "back.out(1.7)" },
          "-=0.4"
        )
        .fromTo(
          phoneWrapRef.current,
          { autoAlpha: 0, scale: 0.85, rotate: 4 },
          { autoAlpha: 1, scale: 1, rotate: 0, duration: 1, ease: "power3.out" },
          "-=0.9"
        );
    });
    return () => ctx.revert();
  }, []);

  function scheduleAuto() {
    clearInterval(autoTimer.current);
    autoTimer.current = setInterval(() => {
      setTab((t) => TAB_ORDER[(TAB_ORDER.indexOf(t) + 1) % TAB_ORDER.length]);
    }, 4200);
  }

  useEffect(() => {
    scheduleAuto();
    return () => clearInterval(autoTimer.current);
  }, []);

  function selectTab(t) {
    setTab(t);
    scheduleAuto();
  }

  function handleMove(e) {
    const rect = phoneWrapRef.current.getBoundingClientRect();
    px.set((e.clientX - rect.left) / rect.width);
    py.set((e.clientY - rect.top) / rect.height);
  }
  function handleEnter() {
    clearInterval(autoTimer.current);
  }
  function handleLeave() {
    px.set(0.5);
    py.set(0.5);
    scheduleAuto();
  }

  function toggleLike() {
    setLiked((v) => !v);
    setLikeCount((c) => (liked ? c - 1 : c + 1));
  }

  const words = "Work starts where you are".split(" ");

  return (
    <section className="hero section--dark" id="top">
      <WovenTexture id="weave-hero" />
      <div className="container hero__grid">
        <div className="hero__copy">
          <h1 className="hero__headline reveal-heading" ref={headRef}>
            {words.map((w, i) => (
              <span className="reveal-word" key={i}>
                <span>
                  {w}
                  {i < words.length - 1 ? " " : ""}
                </span>
              </span>
            ))}
            <span className="reveal-word">
              <span>.</span>
            </span>
          </h1>
          <p className="hero__sub">
            Ibisee matches you with employers near you, gives you a feed to
            grow your name in your field, and helps you write a resume that
            actually gets read — built for graduating students, NYSC corps
            members and interns.
          </p>
          <div className="hero__ctas">
            <MagneticButton href="#waitlist" className="btn btn--gold">
              Find work near you
            </MagneticButton>
            <MagneticButton href="#employers" className="btn btn--outline">
              I&rsquo;m hiring
            </MagneticButton>
          </div>
          <p className="hero__proof">
            Built for the walk between graduation and your first job offer.
          </p>
        </div>

        <div
          className="hero__phone-wrap"
          ref={phoneWrapRef}
          onMouseEnter={handleEnter}
          onMouseMove={handleMove}
          onMouseLeave={handleLeave}
        >
          <motion.div style={{ rotateX, rotateY, transformPerspective: 1000 }} className="hero__phone-float">
            <Phone>
              <AnimatePresence mode="wait">
                {tab === "home" ? (
                  <motion.div
                    key="feed"
                    className="feed-app"
                    initial={{ opacity: 0, x: 16 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -16 }}
                    transition={{ duration: 0.35, ease: "easeOut" }}
                  >
                    <div className="feed-app__bar">
                      <span className="feed-app__brand">Ibisee</span>
                      <span className="feed-app__bell" aria-hidden="true">
                        <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                          <path
                            d="M9 2.8c-2 0-3.4 1.6-3.4 3.8v2.1c0 .8-.3 1.6-.9 2.3l-.6.7h9.8l-.6-.7c-.6-.7-.9-1.5-.9-2.3V6.6c0-2.2-1.4-3.8-3.4-3.8Z"
                            stroke="currentColor"
                            strokeWidth="1.3"
                            strokeLinejoin="round"
                          />
                          <path d="M7.5 13.6a1.5 1.5 0 0 0 3 0" stroke="currentColor" strokeWidth="1.3" />
                        </svg>
                      </span>
                    </div>

                    <Tappable className="feed-card">
                      <div className="feed-card__head">
                        <span className="avatar-ring avatar-ring--open">
                          <img src={PEOPLE.adaeze.photo} alt="" className="feed-card__avatar" />
                        </span>
                        <div>
                          <p className="feed-card__name">{PEOPLE.adaeze.name}</p>
                          <p className="feed-card__meta">NYSC &middot; Lagos</p>
                        </div>
                        <span className="pill pill--open">
                          <span className="pill--open__dot" aria-hidden="true" />
                          Open to work
                        </span>
                      </div>
                      <p className="feed-card__text">
                        Just wrapped my service year at a fintech startup —
                        officially looking for a full-time product design
                        role.
                      </p>
                      <div className="feed-card__actions">
                        <Tappable
                          as="button"
                          type="button"
                          className={`feed-action ${liked ? "is-liked" : ""}`}
                          onClick={toggleLike}
                        >
                          <motion.svg
                            width="16"
                            height="16"
                            viewBox="0 0 16 16"
                            fill={liked ? "currentColor" : "none"}
                            animate={liked ? { scale: [1, 1.35, 1] } : { scale: 1 }}
                            transition={{ duration: 0.35 }}
                          >
                            <path
                              d="M8 13.6S2.4 10.3 2.4 6.4A3.1 3.1 0 0 1 8 4.6a3.1 3.1 0 0 1 5.6 1.8c0 3.9-5.6 7.2-5.6 7.2Z"
                              stroke="currentColor"
                              strokeWidth="1.4"
                            />
                          </motion.svg>
                          {likeCount}
                        </Tappable>
                        <Tappable as="button" type="button" className="feed-action">
                          <IconComment /> 12
                        </Tappable>
                      </div>
                    </Tappable>

                    <MatchCard />
                  </motion.div>
                ) : tab === "jobs" ? (
                  <motion.div
                    key="jobs"
                    initial={{ opacity: 0, x: 16 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -16 }}
                    transition={{ duration: 0.35, ease: "easeOut" }}
                    className="swipe-wrap"
                  >
                    <div className="feed-app__bar">
                      <span className="feed-app__brand">Nearby</span>
                      <span className="feed-app__bell">0.8&nbsp;km</span>
                    </div>
                    <SwipeStack />
                  </motion.div>
                ) : (
                  <motion.div
                    key="messages"
                    initial={{ opacity: 0, x: 16 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -16 }}
                    transition={{ duration: 0.35, ease: "easeOut" }}
                    className="feed-app"
                  >
                    <div className="feed-app__bar">
                      <span className="feed-app__brand">Messages</span>
                    </div>
                    <Tappable className="dm-row">
                      <img src={PEOPLE.kazeem.photo} alt="" className="feed-card__avatar" />
                      <div>
                        <p className="feed-card__name">Northbeam &middot; Hiring</p>
                        <p className="feed-card__meta">
                          Your resume score is strong — want to schedule a call?
                        </p>
                      </div>
                    </Tappable>
                    <Tappable className="dm-row">
                      <img src={PEOPLE.halima.photo} alt="" className="feed-card__avatar" />
                      <div>
                        <p className="feed-card__name">Halima S.</p>
                        <p className="feed-card__meta">Thanks for the referral — starting Monday</p>
                      </div>
                    </Tappable>
                  </motion.div>
                )}
              </AnimatePresence>

              <nav className="phone__tabbar" aria-label="Phone preview navigation">
                <Tappable
                  as="button"
                  type="button"
                  className={tab === "home" ? "is-active" : ""}
                  onClick={() => selectTab("home")}
                  aria-label="Feed"
                >
                  <IconHome />
                </Tappable>
                <Tappable
                  as="button"
                  type="button"
                  className={tab === "jobs" ? "is-active" : ""}
                  onClick={() => selectTab("jobs")}
                  aria-label="Nearby jobs"
                >
                  <IconBriefcase />
                </Tappable>
                <Tappable
                  as="button"
                  type="button"
                  className={tab === "messages" ? "is-active" : ""}
                  onClick={() => selectTab("messages")}
                  aria-label="Messages"
                >
                  <IconMessage />
                </Tappable>
                <Tappable as="button" type="button" aria-label="Profile">
                  <IconUser />
                </Tappable>
              </nav>
            </Phone>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function MatchCard() {
  const [applied, setApplied] = useState(false);
  return (
    <Tappable className="match-card">
      <div className="match-card__logo">FS</div>
      <div className="match-card__body">
        <p className="match-card__role">Frontend Intern</p>
        <p className="match-card__place">Ibadan &middot; 2.3 km away</p>
      </div>
      <Tappable
        as="button"
        className={`match-card__apply ${applied ? "is-applied" : ""}`}
        type="button"
        onClick={() => setApplied((v) => !v)}
      >
        {applied ? "Applied" : "Apply"}
      </Tappable>
    </Tappable>
  );
}

