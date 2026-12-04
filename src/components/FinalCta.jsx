import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { WAITLIST_FACES } from "../lib/people";

export default function FinalCta() {
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);

  function handleSubmit(e) {
    e.preventDefault();
    if (!email) return;
    setSent(true);
  }

  return (
    <section className="section section--dark final-cta" id="waitlist">
      <div className="container final-cta__inner">
        <h2 className="final-cta__headline">
          Your next job might be closer than you think.
        </h2>
        <p className="section-lead section-lead--cream">
          Join the waitlist and we&rsquo;ll email you the day Ibisee opens in
          your city.
        </p>

        <div className="waitlist-wrap">
          <AnimatePresence mode="wait">
            {sent ? (
              <motion.div
                key="success"
                className="final-cta__success"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.3, ease: "easeOut" }}
              >
                <span className="final-cta__success-mark">
                  <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                    <path d="M4.5 10.5 8 14l7.5-8" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
                You&rsquo;re on the list — look out for an email from Ibisee.
              </motion.div>
            ) : (
              <motion.form
                key="form"
                className="waitlist-form"
                onSubmit={handleSubmit}
                initial={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              >
                <label htmlFor="email" className="sr-only">
                  Email address
                </label>
                <input
                  id="email"
                  type="email"
                  required
                  placeholder="you@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
                <button type="submit" className="btn btn--gold">
                  Join the waitlist
                </button>
              </motion.form>
            )}
          </AnimatePresence>
        </div>

        <div className="social-proof">
          <div className="face-pile face-pile--lg">
            {WAITLIST_FACES.map((src) => (
              <img key={src} src={src} alt="" />
            ))}
          </div>
          <span>You&rsquo;ll be in good company.</span>
        </div>

        <p className="final-cta__fine">No spam. One email, the day we launch.</p>
      </div>
    </section>
  );
}
