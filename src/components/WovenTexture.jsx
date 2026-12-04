// Solid diagonal strip-weave texture, standing in for the dot pattern.
// Pulls from aso-oke cloth, which is woven from solid-colored strips
// rather than printed with dots — a deliberately "solid" motif.
export default function WovenTexture({ className = "", id = "weave" }) {
  return (
    <svg className={`adire-bg ${className}`} aria-hidden="true" width="100%" height="100%">
      <defs>
        <pattern
          id={id}
          width="34"
          height="34"
          patternUnits="userSpaceOnUse"
          patternTransform="rotate(22)"
        >
          <rect width="34" height="34" fill="none" />
          <rect x="0" y="0" width="11" height="34" fill="currentColor" />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#${id})`} />
    </svg>
  );
}
