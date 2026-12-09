"use client";

import { useRef, useState } from "react";

import { Crown } from "@/components/brand/Logo";
import { lockScroll } from "@/components/effects/SmoothScroll";
import { gsap, useGSAP } from "@/lib/gsap";
import { prefersReducedMotion } from "@/lib/motion";

const EVENT = "ks:intro-done";
let done = false;

/** Executa `fn` quando a cortina de abertura terminar (ou na hora, se já terminou). */
export function whenIntroDone(fn: () => void): () => void {
  if (done) {
    fn();
    return () => {};
  }
  const handler = () => fn();
  window.addEventListener(EVENT, handler, { once: true });
  return () => window.removeEventListener(EVENT, handler);
}

function finish() {
  done = true;
  window.dispatchEvent(new Event(EVENT));
}

const WORD = "KING STYLE";

/** Abertura curta: a coroa acende, o nome sobe e a cortina abre para o hero. */
export function Intro() {
  const root = useRef<HTMLDivElement>(null);
  const [gone, setGone] = useState(false);

  useGSAP(
    () => {
      const el = root.current;
      if (!el) return;
      // a trava de segurança em CSS não é mais necessária: o JS assumiu
      el.style.animation = "none";

      if (prefersReducedMotion()) {
        setGone(true);
        finish();
        return;
      }

      lockScroll(true);
      window.scrollTo(0, 0);
      const q = gsap.utils.selector(el);
      gsap
        .timeline({ defaults: { ease: "apple" } })
        .from(q(".intro__crown"), { y: 18, autoAlpha: 0, scale: 0.8, duration: 0.9 }, 0)
        .from(q(".intro__word span"), { yPercent: 110, duration: 0.9, stagger: 0.035 }, 0.15)
        .to(q(".intro__bar i"), { scaleX: 1, duration: 0.9, ease: "power2.inOut" }, 0.2)
        .to(q(".intro__mark"), { y: -24, autoAlpha: 0, duration: 0.6, ease: "power3.in" }, 1.25)
        .to(el, { clipPath: "inset(0% 0% 100% 0%)", duration: 1, ease: "power4.inOut" }, 1.5)
        .add(() => {
          lockScroll(false);
          finish();
        }, 1.75)
        .add(() => setGone(true));
    },
    { scope: root },
  );

  if (gone) return null;

  return (
    <div className="intro" ref={root} aria-hidden>
      <div className="intro__mark">
        <Crown className="intro__crown" />
        <p className="intro__word">
          {Array.from(WORD).map((c, i) => (
            <span key={i} className="gold-text">{c === " " ? " " : c}</span>
          ))}
        </p>
        <span className="intro__bar">
          <i />
        </span>
      </div>
    </div>
  );
}
