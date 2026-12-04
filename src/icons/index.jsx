// Hand-drawn icon set for Ibisee — consistent 1.6 stroke, rounded joins,
// deliberately asymmetric marks so nothing reads as a stock icon-font glyph.

const base = {
  width: 28,
  height: 28,
  viewBox: "0 0 28 28",
  fill: "none",
};

export function IconPin(props) {
  return (
    <svg {...base} {...props}>
      <path
        d="M14 4c-4.4 0-8 3.5-8 7.9C6 17.8 14 24 14 24s8-6.2 8-12.1C22 7.5 18.4 4 14 4Z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <circle cx="14" cy="11.6" r="3.1" stroke="currentColor" strokeWidth="1.6" />
    </svg>
  );
}

export function IconFeed(props) {
  return (
    <svg {...base} {...props}>
      <rect x="4" y="5" width="20" height="14.5" rx="4" stroke="currentColor" strokeWidth="1.6" />
      <circle cx="9.4" cy="10.4" r="1.9" stroke="currentColor" strokeWidth="1.5" />
      <path d="M13.6 9.8h7" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      <path d="M13.6 12.4h4.6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      <path d="M7 16.1h14" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      <path d="M8 23v-3.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      <path d="M20 23v-3.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}

export function IconPipeline(props) {
  return (
    <svg {...base} {...props}>
      <rect x="3.5" y="6" width="7" height="16" rx="3" stroke="currentColor" strokeWidth="1.6" />
      <rect x="12.5" y="10.5" width="7" height="11.5" rx="3" stroke="currentColor" strokeWidth="1.6" />
      <rect x="21" y="3.5" width="3.5" height="18.5" rx="1.75" stroke="currentColor" strokeWidth="1.6" />
      <path d="M7 11.2h0" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

export function IconResume(props) {
  return (
    <svg {...base} {...props}>
      <path
        d="M7.5 3.5h8.3L21 8.2V23a1 1 0 0 1-1 1H7.5a1 1 0 0 1-1-1V4.5a1 1 0 0 1 1-1Z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path d="M15.8 3.5V8h5.1" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
      <path d="M9.6 13.4h8.3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M9.6 16.4h8.3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M9.6 19.4h5.2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

export function IconArrowUpRight(props) {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" {...props}>
      <path d="M5 13 13 5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
      <path d="M7 5h6v6" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function IconMenu(props) {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" {...props}>
      <path d="M4 7h16" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M4 12h11" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M4 17h16" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

export function IconClose(props) {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" {...props}>
      <path d="M5 5l14 14M19 5 5 19" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

export function IconHeart(props) {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" {...props}>
      <path
        d="M8 13.6S2.4 10.3 2.4 6.4A3.1 3.1 0 0 1 8 4.6a3.1 3.1 0 0 1 5.6 1.8c0 3.9-5.6 7.2-5.6 7.2Z"
        stroke="currentColor"
        strokeWidth="1.4"
      />
    </svg>
  );
}

export function IconComment(props) {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" {...props}>
      <path
        d="M2.5 4.5h11v6.5H6.6L3.5 13.5v-2.5h-1v-6.5Z"
        stroke="currentColor"
        strokeWidth="1.3"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function IconHome(props) {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" {...props}>
      <path d="M3 8.6 9 3l6 5.6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M4.6 7.6V15h8.8V7.6" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
    </svg>
  );
}

export function IconBriefcase(props) {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" {...props}>
      <rect x="2.5" y="6" width="13" height="8.5" rx="1.6" stroke="currentColor" strokeWidth="1.5" />
      <path d="M6.5 6V4.6a1.6 1.6 0 0 1 1.6-1.6h1.8a1.6 1.6 0 0 1 1.6 1.6V6" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}

export function IconPlus(props) {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" {...props}>
      <circle cx="9" cy="9" r="7.3" stroke="currentColor" strokeWidth="1.5" />
      <path d="M9 5.8v6.4M5.8 9h6.4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

export function IconMessage(props) {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" {...props}>
      <path d="M3 4h12v8H8.4L5 15v-3H3V4Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
    </svg>
  );
}

export function IconUser(props) {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" {...props}>
      <circle cx="9" cy="6.4" r="2.9" stroke="currentColor" strokeWidth="1.5" />
      <path d="M3.4 15c.8-3 2.9-4.5 5.6-4.5s4.8 1.5 5.6 4.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

export function IconCheck(props) {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" {...props}>
      <path d="M3.5 8.4 6.6 11.5 12.5 5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function LogoMark(props) {
  return (
    <svg width="32" height="32" viewBox="0 0 32 32" fill="none" {...props}>
      <path
        d="M16 5c-5.2 0-9.4 4.1-9.4 9.2C6.6 21 16 28 16 28s9.4-7 9.4-13.8C25.4 9.1 21.2 5 16 5Z"
        fill="currentColor"
      />
      <path
        d="M13.4 18v-4a2.6 2.6 0 0 1 5.2 0v4Z"
        fill="var(--bg)"
      />
      <circle cx="17.4" cy="16" r="0.75" fill="currentColor" />
    </svg>
  );
}

export function IconX(props) {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" {...props}>
      <path d="M3 3l12 12M15 3 3 15" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

export function IconInstagram(props) {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" {...props}>
      <rect x="2.5" y="2.5" width="13" height="13" rx="4" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="9" cy="9" r="3.2" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="12.6" cy="5.4" r="0.9" fill="currentColor" />
    </svg>
  );
}

export function IconLinkedin(props) {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" {...props}>
      <rect x="2.5" y="2.5" width="13" height="13" rx="2.6" stroke="currentColor" strokeWidth="1.5" />
      <path d="M6 7.8v5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      <circle cx="6" cy="5.6" r="0.9" fill="currentColor" />
      <path d="M9 12.8V9.6c0-1.1.7-1.8 1.8-1.8 1 0 1.7.7 1.7 1.8v3.2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M9 7.8v5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}
