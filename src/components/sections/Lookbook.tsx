"use client";

import Image from "next/image";
import { useRef } from "react";

import { LOOKS } from "@/data/site";
import { gsap, SplitText, useGSAP } from "@/lib/gsap";
import { prefersReducedMotion } from "@/lib/motion";

/**
 * Lookbook editorial: composição assimétrica, cada foto abre com cortina e
 * corre em velocidade própria (parallax leve, sem enjoar). No meio, a frase
 * que resume a marca.
 */
export function Lookbook() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const el = root.current;
      if (!el || prefersReducedMotion()) return;
      const q = gsap.utils.selector(el);

      SplitText.create(q(".lb__title")[0], {
        type: "lines",
        mask: "lines",
        autoSplit: true,
        onSplit: (self) =>
          gsap.from(self.lines, {
            yPercent: 110,
            duration: 1.2,
            stagger: 0.08,
            ease: "apple",
            scrollTrigger: { trigger: self.elements[0] as Element, start: "top 85%" },
          }),
      });

      q<HTMLElement>(".lb__item").forEach((item) => {
        const media = item.querySelector(".lb__media");
        const img = item.querySelector(".lb__par");
        const speed = Number(item.dataset.speed ?? 0);

        gsap
          .timeline({ scrollTrigger: { trigger: item, start: "top 88%" }, defaults: { ease: "apple" } })
          .fromTo(media, { clipPath: "inset(18% 10% 18% 10% round 26px)" }, { clipPath: "inset(0% 0% 0% 0% round 26px)", duration: 1.6 }, 0)
          .from(img, { scale: 1.25, duration: 1.8 }, 0)
          .from(item.querySelectorAll(".lb__cap > *"), { y: 18, autoAlpha: 0, duration: 1, stagger: 0.06 }, 0.4);

        gsap.fromTo(
          item,
          { yPercent: speed },
          { yPercent: -speed, ease: "none", scrollTrigger: { trigger: item, start: "top bottom", end: "bottom top", scrub: true } },
        );
        gsap.fromTo(
          img,
          { yPercent: -6 },
          { yPercent: 6, ease: "none", scrollTrigger: { trigger: item, start: "top bottom", end: "bottom top", scrub: true } },
        );
      });

      /* frase: cada palavra sobe e o itálico dourado chega por último */
      gsap.from(q(".lb__quote .w > span"), {
        yPercent: 110,
        duration: 1.2,
        stagger: 0.06,
        ease: "apple",
        scrollTrigger: { trigger: q(".lb__quote")[0], start: "top 80%" },
      });
    },
    { scope: root },
  );

  const quote = ["Não", "se", "veste", "por"];

  return (
    <section className="lb" id="lookbook" ref={root} aria-labelledby="lb-title">
      <div className="container">
        <header className="lb__head">
          <p className="eyebrow">Lookbook · Temporada 26</p>
          <h2 className="sec-title lb__title" id="lb-title">
            O guarda-roupa <span className="serif">do Rei</span>
          </h2>
        </header>

        <div className="lb__grid">
          {LOOKS.map((l, i) => (
            <figure key={l.n} className={`lb__item lb__item--${i + 1}`} data-speed={[6, 12, 4, 10][i]}>
              <div className="lb__media">
                <div className="lb__par">
                  <Image src={l.image} alt={`Look ${l.name}: ${l.note}`} fill sizes="(max-width: 900px) 86vw, 42vw" style={{ objectPosition: l.pos }} />
                </div>
              </div>
              <figcaption className="lb__cap">
                <span className="lb__n">{l.n}</span>
                <span className="lb__name">{l.name}</span>
                <span className="lb__note">{l.note}</span>
              </figcaption>
            </figure>
          ))}

          <blockquote className="lb__quote">
            <p>
              {quote.map((w) => (
                <span className="w" key={w}>
                  <span>{w}</span>
                </span>
              ))}
              <span className="w">
                <span className="serif gold-text">acaso.</span>
              </span>
            </p>
            <cite>King Style · Arinos, MG</cite>
          </blockquote>
        </div>
      </div>
    </section>
  );
}
