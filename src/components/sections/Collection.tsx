"use client";

import Image from "next/image";
import { useRef } from "react";

import { ArrowUpRight } from "@/components/brand/Icons";
import { CATEGORIES, contactHref } from "@/data/site";
import { gsap, SplitText, useGSAP } from "@/lib/gsap";
import { isFinePointer, prefersReducedMotion } from "@/lib/motion";

/**
 * Coleção como índice editorial — nada de grade de cards. Cada linha é uma
 * categoria em tipografia grande; no desktop uma prévia em foto segue o
 * cursor e troca com cortina; no celular cada linha tem a sua miniatura.
 */
export function Collection() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const el = root.current;
      if (!el) return;
      const q = gsap.utils.selector(el);
      const reduce = prefersReducedMotion();

      if (!reduce) {
        SplitText.create(q(".col__title")[0], {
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

        gsap.from(q(".col__head-in"), {
          y: 24,
          autoAlpha: 0,
          duration: 1,
          stagger: 0.08,
          ease: "apple",
          scrollTrigger: { trigger: q(".col__head")[0], start: "top 82%" },
        });

        q<HTMLElement>(".col__row").forEach((row) => {
          gsap
            .timeline({ scrollTrigger: { trigger: row, start: "top 92%" }, defaults: { ease: "apple" } })
            .from(row.querySelector(".col__line"), { scaleX: 0, transformOrigin: "left center", duration: 1.4 }, 0)
            .from(row.querySelectorAll(".col__in"), { yPercent: 110, duration: 1.1, stagger: 0.05 }, 0.08)
            .from(row.querySelectorAll(".col__fade"), { autoAlpha: 0, y: 12, duration: 0.9 }, 0.25);
        });
      }

      /* ── prévia que segue o cursor (somente mouse) ── */
      if (!isFinePointer() || reduce) return;
      const preview = q<HTMLElement>(".col__preview")[0];
      const imgs = q<HTMLElement>(".col__preview-img");
      const xTo = gsap.quickTo(preview, "x", { duration: 0.7, ease: "power3.out" });
      const yTo = gsap.quickTo(preview, "y", { duration: 0.7, ease: "power3.out" });
      const rTo = gsap.quickTo(preview, "rotation", { duration: 0.9, ease: "power3.out" });
      let lastX = 0;
      let current = -1;

      gsap.set(preview, { xPercent: -50, yPercent: -50, autoAlpha: 0, scale: 0.85 });
      gsap.set(imgs, { clipPath: "inset(100% 0% 0% 0%)" });

      const list = q<HTMLElement>(".col__list")[0];
      const onMove = (e: PointerEvent) => {
        const b = list.getBoundingClientRect();
        xTo(e.clientX - b.left);
        yTo(e.clientY - b.top);
        rTo(gsap.utils.clamp(-8, 8, (e.clientX - lastX) * 0.6));
        lastX = e.clientX;
      };
      const show = (i: number) => {
        if (i === current) return;
        const prev = current;
        current = i;
        if (prev >= 0) gsap.to(imgs[prev], { clipPath: "inset(0% 0% 100% 0%)", duration: 0.6, ease: "power3.inOut" });
        gsap.fromTo(
          imgs[i],
          { clipPath: "inset(100% 0% 0% 0%)", zIndex: 2 },
          { clipPath: "inset(0% 0% 0% 0%)", duration: 0.7, ease: "power3.inOut", onComplete: () => void gsap.set(imgs[i], { zIndex: 1 }) },
        );
        gsap.fromTo(imgs[i].querySelector("img"), { scale: 1.3 }, { scale: 1, duration: 1, ease: "apple" });
      };
      const enter = () => gsap.to(preview, { autoAlpha: 1, scale: 1, duration: 0.5, ease: "apple" });
      const leave = () => {
        gsap.to(preview, { autoAlpha: 0, scale: 0.85, duration: 0.4, ease: "power2.in" });
        if (current >= 0) gsap.set(imgs[current], { clipPath: "inset(100% 0% 0% 0%)" });
        current = -1;
      };

      const rows = q<HTMLElement>(".col__row");
      const rowEnter = rows.map((r, i) => () => show(i));
      rows.forEach((r, i) => r.addEventListener("pointerenter", rowEnter[i]));
      list.addEventListener("pointermove", onMove);
      list.addEventListener("pointerenter", enter);
      list.addEventListener("pointerleave", leave);

      return () => {
        rows.forEach((r, i) => r.removeEventListener("pointerenter", rowEnter[i]));
        list.removeEventListener("pointermove", onMove);
        list.removeEventListener("pointerenter", enter);
        list.removeEventListener("pointerleave", leave);
      };
    },
    { scope: root },
  );

  return (
    <section className="col" id="colecao" ref={root} aria-labelledby="col-title">
      <div className="container">
        <header className="col__head">
          <p className="eyebrow col__head-in">A coleção</p>
          <h2 className="sec-title col__title" id="col-title">
            Do básico ao <span className="serif">impecável</span>
          </h2>
          <p className="sec-lead col__head-in">
            Sete frentes, um mesmo padrão. Toque na categoria e a gente te mostra o que chegou — com tamanho, cor e preço na hora.
          </p>
        </header>

        <div className="col__list">
          <ul>
          {CATEGORIES.map((c) => (
            <li key={c.n} className="col__row">
              <span className="col__line" aria-hidden />
              <a
                className="col__link"
                href={contactHref(`Olá, King Style! Quero ver as novidades de ${c.name.toLowerCase()}.`)}
                target="_blank"
                rel="noreferrer"
              >
                <span className="col__n col__fade">{c.n}</span>
                <span className="col__name-mask">
                  <span className="col__name col__in">{c.name}</span>
                </span>
                <span className="col__tags col__fade">{c.tags}</span>
                <span className="col__thumb" aria-hidden>
                  <Image src={c.image} alt="" fill sizes="80px" />
                </span>
                <span className="col__go" aria-hidden>
                  <ArrowUpRight className="col__fade" />
                </span>
              </a>
            </li>
          ))}

          </ul>

          <div className="col__preview" aria-hidden>
            {CATEGORIES.map((c) => (
              <span key={c.n} className="col__preview-img">
                <Image src={c.image} alt="" fill sizes="320px" />
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
