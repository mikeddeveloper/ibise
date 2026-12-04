// Splits text into words and reveals them with a staggered slide-up on mount.
// Used for the hero headline — pure CSS animation (see .word-reveal in index.css),
// so it costs nothing at runtime and works even if JS is slow to hydrate.
export default function RevealWords({ text, startDelay = 0, stagger = 0.08, className = "" }) {
  const words = text.split(" ");
  return (
    <span className={className}>
      {words.map((word, i) => (
        <span key={i} className="word-reveal">
          <span style={{ animationDelay: `${startDelay + i * stagger}s` }}>
            {word}
            {i < words.length - 1 ? "\u00A0" : ""}
          </span>
        </span>
      ))}
    </span>
  );
}
