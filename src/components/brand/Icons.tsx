import type { SVGProps } from "react";

type P = SVGProps<SVGSVGElement>;
const base = { fill: "none", stroke: "currentColor", strokeWidth: 1.5, strokeLinecap: "round", strokeLinejoin: "round" } as const;

export const ArrowRight = (p: P) => (
  <svg viewBox="0 0 24 24" aria-hidden {...base} {...p}>
    <path d="M4 12h15M13 6l6 6-6 6" />
  </svg>
);

export const ArrowUpRight = (p: P) => (
  <svg viewBox="0 0 24 24" aria-hidden {...base} {...p}>
    <path d="M7 17 17 7M8 7h9v9" />
  </svg>
);

export const ArrowDown = (p: P) => (
  <svg viewBox="0 0 24 24" aria-hidden {...base} {...p}>
    <path d="M12 4v15M6 13l6 6 6-6" />
  </svg>
);

export const Instagram = (p: P) => (
  <svg viewBox="0 0 24 24" aria-hidden {...base} {...p}>
    <rect x="3" y="3" width="18" height="18" rx="5" />
    <circle cx="12" cy="12" r="4.2" />
    <circle cx="17.4" cy="6.6" r="0.9" fill="currentColor" stroke="none" />
  </svg>
);

export const WhatsApp = (p: P) => (
  <svg viewBox="0 0 24 24" aria-hidden {...base} {...p}>
    <path d="M4 20l1.3-4A8 8 0 1 1 8.4 19z" />
    <path d="M9 9.2c.2 2.4 2.6 4.8 5 5l1.2-1.3-1.8-1-1 .8c-.9-.4-1.6-1.1-2-2l.8-1-1-1.8Z" />
  </svg>
);

export const Pin = (p: P) => (
  <svg viewBox="0 0 24 24" aria-hidden {...base} {...p}>
    <path d="M12 21s-7-6.2-7-12a7 7 0 1 1 14 0c0 5.8-7 12-7 12Z" />
    <circle cx="12" cy="9" r="2.5" />
  </svg>
);

export const Send = (p: P) => (
  <svg viewBox="0 0 24 24" aria-hidden {...base} {...p}>
    <path d="M21 3 10 14M21 3l-7 18-4-7-7-4Z" />
  </svg>
);
