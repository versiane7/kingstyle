"use client";

import Image from "next/image";
import { useRef } from "react";

import { ArrowUpRight } from "@/components/brand/Icons";
import { SNEAKERS, contactHref } from "@/data/site";
import { gsap, useGSAP } from "@/lib/gsap";
import { DESKTOP_QUERY, MOBILE_QUERY, prefersReducedMotion } from "@/lib/motion";

/**
 * Calçados — no desktop a seção trava e os tênis passam na horizontal por
 * cima do título (cada foto com parallax próprio). No celular vira um
 * carrossel nativo com snap: o polegar é o melhor scroll que existe.
 */
export function Sneakers() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const el = root.current;
      if (!el || prefersReducedMotion()) return;
      const q = gsap.utils.selector(el);
      const mm = gsap.matchMedia();

      mm.add(DESKTOP_QUERY, () => {
        const track = q<HTMLElement>(".snk__track")[0];
        const distance = () => Math.max(0, track.scrollWidth - window.innerWidth);

        const tl = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: {
            trigger: q(".snk__pin")[0],
            start: "top top",
            end: () => `+=${distance()}`,
            pin: true,
            scrub: 1,
            invalidateOnRefresh: true,
            anticipatePin: 1,
          },
        });
        const move = gsap.to(track, { x: () => -distance(), duration: 1, ease: "none" });
        tl.add(move, 0)
          .to(q(".snk__head"), { x: -80, autoAlpha: 0, duration: 0.22 }, 0.04)
          .fromTo(q(".snk__bar i"), { scaleX: 0 }, { scaleX: 1, duration: 1 }, 0);

        q<HTMLElement>(".snk__par").forEach((p) => {
          gsap.fromTo(
            p,
            { xPercent: -7 },
            {
              xPercent: 7,
              ease: "none",
              scrollTrigger: {
                trigger: p.parentElement!,
                containerAnimation: move,
                start: "left right",
                end: "right left",
                scrub: true,
              },
            },
          );
        });

        gsap.from(q(".snk__head-in"), {
          y: 30,
          autoAlpha: 0,
          duration: 1.1,
          stagger: 0.08,
          ease: "apple",
          scrollTrigger: { trigger: el, start: "top 70%" },
        });
      });

      mm.add(MOBILE_QUERY, () => {
        gsap.from(q(".snk__head-in"), {
          y: 24,
          autoAlpha: 0,
          duration: 1,
          stagger: 0.08,
          ease: "apple",
          scrollTrigger: { trigger: el, start: "top 80%" },
        });
        gsap.from(q(".snk__panel"), {
          x: 60,
          autoAlpha: 0,
          duration: 1.1,
          stagger: 0.08,
          ease: "apple",
          scrollTrigger: { trigger: q(".snk__track")[0], start: "top 85%" },
        });
      });

      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section className="snk" id="calcados" ref={root} aria-labelledby="snk-title">
      <div className="snk__pin">
        <header className="snk__head">
          <p className="eyebrow snk__head-in">Calçados</p>
          <h2 className="sec-title snk__head-in" id="snk-title">
            Do pé à <span className="serif">cabeça</span>
          </h2>
          <p className="sec-lead snk__head-in">
            O look começa pelo chão. Tênis, casuais e sapatênis escolhidos para fechar a produção — sem errar a mão.
          </p>
        </header>

        <div className="snk__track">
          {SNEAKERS.map((s, i) => (
            <figure key={s.title} className={`snk__panel snk__panel--${i + 1}`}>
              <div className="snk__media">
                <div className="snk__par">
                  <Image src={s.image} alt={`${s.title} — ${s.text}`} fill sizes="(max-width: 900px) 82vw, 52vw" style={{ objectPosition: s.pos }} />
                </div>
              </div>
              <figcaption className="snk__cap glass">
                <span className="snk__num">0{i + 1}</span>
                <span className="snk__t">{s.title}</span>
                <span className="snk__d">{s.text}</span>
              </figcaption>
            </figure>
          ))}

          <div className="snk__end">
            <p className="snk__end-t">
              Achou o <span className="serif gold">seu par?</span>
            </p>
            <a className="btn btn--gold" href={contactHref("Olá, King Style! Quero ver os calçados disponíveis e a numeração.")} target="_blank" rel="noreferrer">
              Consultar numeração <ArrowUpRight />
            </a>
          </div>
        </div>

        <div className="snk__bar" aria-hidden>
          <i />
        </div>
      </div>
    </section>
  );
}
