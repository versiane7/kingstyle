"use client";

import Image from "next/image";
import { useRef } from "react";

import { Instagram, ArrowUpRight } from "@/components/brand/Icons";
import { FEED, SITE } from "@/data/site";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { prefersReducedMotion } from "@/lib/motion";

/**
 * Direto da loja: posts reais do @king_style038 numa esteira infinita. A
 * velocidade acompanha a rolagem (acelera quando você rola, volta ao ritmo
 * quando para) e pausa quando o mouse repousa sobre ela.
 */
export function Feed() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const el = root.current;
      if (!el) return;
      const q = gsap.utils.selector(el);
      const reduce = prefersReducedMotion();

      if (!reduce) {
        gsap.from(q(".feed__head > *"), {
          y: 26,
          autoAlpha: 0,
          duration: 1.1,
          stagger: 0.08,
          ease: "apple",
          scrollTrigger: { trigger: el, start: "top 80%" },
        });
      }
      if (reduce) return;

      const rail = q<HTMLElement>(".feed__rail")[0];
      const loop = gsap.to(rail, { xPercent: -50, duration: 46, ease: "none", repeat: -1 });

      let boost = 1;
      const hover = { v: 1 };
      const st = ScrollTrigger.create({
        trigger: el,
        start: "top bottom",
        end: "bottom top",
        onToggle: (self) => (self.isActive ? loop.play() : loop.pause()),
        onUpdate: (self) => {
          boost = gsap.utils.clamp(1, 5, 1 + Math.abs(self.getVelocity()) / 600);
        },
      });
      const tick = () => {
        boost += (1 - boost) * 0.06;
        loop.timeScale(boost * hover.v);
      };
      gsap.ticker.add(tick);

      const onEnter = () => gsap.to(hover, { v: 0.15, duration: 0.6, overwrite: true });
      const onLeave = () => gsap.to(hover, { v: 1, duration: 0.6, overwrite: true });
      rail.addEventListener("pointerenter", onEnter);
      rail.addEventListener("pointerleave", onLeave);

      return () => {
        gsap.ticker.remove(tick);
        st.kill();
        rail.removeEventListener("pointerenter", onEnter);
        rail.removeEventListener("pointerleave", onLeave);
      };
    },
    { scope: root },
  );

  const items = [...FEED, ...FEED];

  return (
    <section className="feed" ref={root} aria-labelledby="feed-title">
      <div className="container feed__head">
        <p className="eyebrow">Direto da loja</p>
        <h2 className="sec-title" id="feed-title">
          @king<span className="serif">_</span>style038
        </h2>
        <a className="btn btn--ghost" href={SITE.instagramUrl} target="_blank" rel="noreferrer">
          <Instagram /> Seguir no Instagram
        </a>
      </div>

      <div className="feed__viewport">
        <ul className="feed__rail">
          {items.map((p, i) => (
            <li key={i} className="feed__item" aria-hidden={i >= FEED.length}>
              <a href={SITE.instagramUrl} target="_blank" rel="noreferrer" tabIndex={i >= FEED.length ? -1 : 0}>
                <Image src={p.src} alt={i >= FEED.length ? "" : p.alt} fill sizes="(max-width: 900px) 52vw, 260px" quality={85} />
                <span className="feed__over" aria-hidden>
                  <ArrowUpRight />
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
