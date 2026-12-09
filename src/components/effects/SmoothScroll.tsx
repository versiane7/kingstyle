"use client";

import { useEffect } from "react";
import type Lenis from "lenis";

import { prefersReducedMotion } from "@/lib/motion";

/**
 * Rolagem suave (Lenis) no mesmo relógio do GSAP: um único ticker para Lenis
 * e ScrollTrigger, então as animações com `scrub` nunca tremem. No toque o
 * celular usa a rolagem nativa, que é a mais fluida.
 */
let instance: Lenis | null = null;

/** Rola até um seletor respeitando o Lenis quando ativo. */
export function scrollToTarget(target: string, offset = -72) {
  const el = document.querySelector<HTMLElement>(target);
  if (!el) return;
  if (instance) {
    instance.scrollTo(el, { offset, duration: 1.5 });
  } else {
    const y = el.getBoundingClientRect().top + window.scrollY + offset;
    window.scrollTo({ top: y, behavior: prefersReducedMotion() ? "auto" : "smooth" });
  }
}

export function lockScroll(lock: boolean) {
  if (instance) {
    if (lock) instance.stop();
    else instance.start();
  }
  document.documentElement.classList.toggle("is-locked", lock);
}

export function SmoothScroll() {
  useEffect(() => {
    if (prefersReducedMotion()) return;

    let cancelled = false;
    let cleanup: (() => void) | undefined;

    (async () => {
      const [{ default: LenisCtor }, { gsap, ScrollTrigger }] = await Promise.all([
        import("lenis"),
        import("@/lib/gsap"),
      ]);
      if (cancelled) return;

      const lenis = new LenisCtor({ duration: 1.2 });
      instance = lenis;
      if (document.documentElement.classList.contains("is-locked")) lenis.stop();

      lenis.on("scroll", ScrollTrigger.update);
      const tick = (time: number) => lenis.raf(time * 1000);
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);

      cleanup = () => {
        gsap.ticker.remove(tick);
        gsap.ticker.lagSmoothing(500, 33);
        lenis.destroy();
        instance = null;
      };
    })();

    return () => {
      cancelled = true;
      cleanup?.();
    };
  }, []);

  return null;
}
