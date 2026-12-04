import MarqueeModule from "react-fast-marquee";

// react-fast-marquee's CJS build gets double-wrapped by Vite's esbuild
// dep optimizer in dev (the ESM default export resolves to the whole
// CJS exports object instead of its .default). Unwrap defensively.
const Marquee = MarqueeModule.default ?? MarqueeModule;

export default Marquee;
