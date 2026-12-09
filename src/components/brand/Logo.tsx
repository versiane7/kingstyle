import { useId } from "react";

/** Coroa da marca — a mesma que pousa sobre o "KING" no letreiro da loja. */
export function Crown({ className, title }: { className?: string; title?: string }) {
  const id = useId().replace(/:/g, "");
  return (
    <svg className={className} viewBox="0 0 48 32" role={title ? "img" : undefined} aria-hidden={title ? undefined : true}>
      {title ? <title>{title}</title> : null}
      <defs>
        <linearGradient id={`cg${id}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#f5e2a8" />
          <stop offset="0.45" stopColor="#c9a45c" />
          <stop offset="1" stopColor="#8a6a2f" />
        </linearGradient>
      </defs>
      <g fill={`url(#cg${id})`}>
        <path d="M5 25 3 9.5l9.6 7.2L24 4.5l11.4 12.2L45 9.5 43 25Z" />
        <rect x="5" y="27" width="38" height="3" rx="0.8" />
        <circle cx="3" cy="8.6" r="2.2" />
        <circle cx="24" cy="3.4" r="2.2" />
        <circle cx="45" cy="8.6" r="2.2" />
      </g>
    </svg>
  );
}

/** Logotipo: coroa + "KING STYLE" em serifa romana dourada. */
export function Logo({ className = "" }: { className?: string }) {
  return (
    <span className={`logo ${className}`}>
      <Crown className="logo__crown" />
      <span className="logo__word gold-text">
        King Style
      </span>
    </span>
  );
}
