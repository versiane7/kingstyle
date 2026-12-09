"use client";

import Image from "next/image";
import { useRef } from "react";

import { STANDARD } from "@/data/site";
import { gsap, useGSAP } from "@/lib/gsap";
import { prefersReducedMotion } from "@/lib/motion";

/** O padrão King — a fileira de três imagens da referência, com títulos em ouro. */
export function Standard() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const el = root.current;
      if (!el || prefersReducedMotion()) return;
      const q = gsap.utils.selector(el);

      gsap.from(q(".std__head > *"), {
        y: 28,
        autoAlpha: 0,
        duration: 1.1,
        stagger: 0.08,
        ease: "apple",
        scrollTrigger: { trigger: q(".std__head")[0], start: "top 85%" },
      });

      q<HTMLElement>(".std__item").forEach((item, i) => {
        gsap
          .timeline({ scrollTrigger: { trigger: q(".std__list")[0], start: "top 80%" }, defaults: { ease: "apple" } })
          .from(item.querySelector(".std__media"), { y: 70, autoAlpha: 0, duration: 1.4 }, i * 0.12)
          .from(item.querySelectorAll(".std__t, .std__d"), { y: 20, autoAlpha: 0, duration: 1, stagger: 0.06 }, 0.3 + i * 0.12);

        gsap.fromTo(
          item.querySelector(".std__media img"),
          { scale: 1.18 },
          { scale: 1, ease: "none", scrollTrigger: { trigger: item, start: "top bottom", end: "bottom 40%", scrub: true } },
        );
      });
    },
    { scope: root },
  );

  return (
    <section className="std" ref={root} aria-labelledby="std-title">
      <div className="container">
        <header className="std__head">
          <p className="eyebrow">O padrão King</p>
          <h2 className="sec-title" id="std-title">
            Três regras. <span className="serif">Nenhuma exceção.</span>
          </h2>
        </header>

        <ul className="std__list">
          {STANDARD.map((s, i) => (
            <li key={s.title} className="std__item">
              <div className="std__media">
                <Image src={s.image} alt="" fill sizes="(max-width: 900px) 90vw, 31vw" style={{ objectPosition: s.pos }} />
                <span className="std__idx glass">0{i + 1}</span>
              </div>
              <h3 className="std__t">{s.title}</h3>
              <p className="std__d">{s.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
