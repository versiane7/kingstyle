"use client";

import Image from "next/image";
import { useRef } from "react";

import { Crown } from "@/components/brand/Logo";
import { ArrowUpRight, Instagram, Pin, WhatsApp } from "@/components/brand/Icons";
import { SITE } from "@/data/site";
import { gsap, useGSAP } from "@/lib/gsap";
import { prefersReducedMotion } from "@/lib/motion";

/** A loja: chamada final com a fachada real e os três caminhos de contato. */
export function Visit() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const el = root.current;
      if (!el || prefersReducedMotion()) return;
      const q = gsap.utils.selector(el);

      gsap.fromTo(
        q(".vis__bg")[0],
        { yPercent: -12, scale: 1.1 },
        { yPercent: 12, scale: 1, ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true } },
      );

      gsap
        .timeline({ scrollTrigger: { trigger: el, start: "top 65%" }, defaults: { ease: "apple" } })
        .from(q(".vis__crown"), { y: 20, autoAlpha: 0, scale: 0.8, duration: 1.1 }, 0)
        .from(q(".vis__title .line-mask > span"), { yPercent: 110, duration: 1.3, stagger: 0.1 }, 0.1)
        .from(q(".vis__lead"), { y: 20, autoAlpha: 0, duration: 1 }, 0.4)
        .from(q(".vis__card"), { y: 50, autoAlpha: 0, duration: 1.3 }, 0.5)
        .from(q(".vis__row"), { y: 16, autoAlpha: 0, duration: 0.9, stagger: 0.07 }, 0.75)
        .from(q(".vis__photo"), { y: 60, rotation: 6, autoAlpha: 0, duration: 1.4 }, 0.6);
    },
    { scope: root },
  );

  return (
    <section className="vis" id="loja" ref={root} aria-labelledby="vis-title">
      <div className="vis__bg" aria-hidden>
        <Image src="/images/photos/store-dark.webp" alt="" fill sizes="100vw" />
      </div>
      <div className="vis__shade" aria-hidden />

      <div className="container vis__inner">
        <div className="vis__copy">
          <Crown className="vis__crown" />
          <h2 className="vis__title display" id="vis-title">
            <span className="line-mask">
              <span>Vista-se</span>
            </span>
            <span className="line-mask">
              <span>
                como um <span className="serif gold-text">Rei.</span>
              </span>
            </span>
          </h2>
          <p className="vis__lead">
            Venha provar na loja, peça pelo Direct ou entre no grupo VIP e receba as novidades antes de todo mundo.
          </p>
        </div>

        <div className="vis__side">
          <figure className="vis__photo glass">
            <span className="vis__photo-img">
              <Image src="/images/ig/p02.webp" alt="Fachada da King Style com o letreiro dourado e a coroa" fill sizes="220px" quality={85} />
            </span>
            <figcaption>Nossa fachada · {SITE.city}</figcaption>
          </figure>

          <div className="vis__card glass">
            <a className="vis__row" href={SITE.mapsUrl} target="_blank" rel="noreferrer">
              <span className="vis__ic">
                <Pin />
              </span>
              <span className="vis__txt">
                <small>Loja física</small>
                <strong>
                  {SITE.city} — {SITE.state}
                </strong>
              </span>
              <ArrowUpRight className="vis__go" />
            </a>
            <a className="vis__row" href={SITE.whatsappGroup} target="_blank" rel="noreferrer">
              <span className="vis__ic">
                <WhatsApp />
              </span>
              <span className="vis__txt">
                <small>Novidades primeiro</small>
                <strong>Grupo VIP no WhatsApp</strong>
              </span>
              <ArrowUpRight className="vis__go" />
            </a>
            <a className="vis__row" href={SITE.directUrl} target="_blank" rel="noreferrer">
              <span className="vis__ic">
                <Instagram />
              </span>
              <span className="vis__txt">
                <small>Atendimento</small>
                <strong>@{SITE.instagram}</strong>
              </span>
              <ArrowUpRight className="vis__go" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
