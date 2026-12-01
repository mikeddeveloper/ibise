export default function Mission() {
  return (
    <section className="relative overflow-hidden bg-paper py-24 text-ink md:py-32">
      {/* Decorative oversized quote mark */}
      <svg
        className="pointer-events-none absolute -top-6 left-1/2 h-48 w-48 -translate-x-1/2 text-ink/4 sm:h-64 sm:w-64"
        viewBox="0 0 100 100"
        fill="currentColor"
        aria-hidden="true"
      >
        <path d="M27 32C14 38 8 48 8 60c0 10 7 18 17 18 9 0 16-7 16-16 0-8-6-14-13-15 1-7 6-12 13-15l-14-0zm46 0c-13 6-19 16-19 28 0 10 7 18 17 18 9 0 16-7 16-16 0-8-6-14-13-15 1-7 6-12 13-15l-14-0z" />
      </svg>

      <div className="relative mx-auto max-w-3xl px-5 text-center md:px-8">
        <div
          className="mx-auto inline-flex flex-col items-center gap-1 rounded-2xl border border-ink/10 bg-white px-6 py-4 shadow-sm"
          data-aos="zoom-in"
        >
          <p className="font-display text-2xl font-bold text-ink">ibi iṣẹ́</p>
          <p className="text-xs font-medium uppercase tracking-widest text-ink/40">
            Yoruba for &ldquo;place of work&rdquo;
          </p>
        </div>

        <p
          className="mt-10 font-display text-2xl font-bold leading-snug text-ink sm:text-3xl md:text-4xl"
          data-aos="fade-up"
          data-aos-delay="100"
        >
          Ibise is your place of work: real jobs from{" "}
          <span className="bg-gradient-to-r from-leaf to-ink bg-clip-text text-transparent">
            verified employers near you
          </span>
          , and{" "}
          <span className="bg-gradient-to-r from-leaf to-ink bg-clip-text text-transparent">
            a reply on every application.
          </span>
        </p>

        <p className="mx-auto mt-6 max-w-xl text-sm text-ink/50" data-aos="fade-up" data-aos-delay="200">
          Built with one goal: to help cut youth unemployment, one honest reply at a time.
        </p>
      </div>
    </section>
  );
}
