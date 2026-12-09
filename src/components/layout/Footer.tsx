"use client";

import { useRef } from "react";

import { Crown } from "@/components/brand/Logo";
import { scrollToTarget } from "@/components/effects/SmoothScroll";
import { NAV, SITE } from "@/data/site";
import { gsap, useGSAP } from "@/lib/gsap";
import { prefersReducedMotion } from "@/lib/motion";

const BIG = "KING STYLE";

export function Footer({ year }: { year: number }) {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const el = root.current;
      if (!el || prefersReducedMotion()) return;
      const q = gsap.utils.selector(el);
      gsap.from(q(".ftr__big span"), {
        yPercent: 105,
        duration: 1.4,
        stagger: 0.045,
        ease: "apple",
        scrollTrigger: { trigger: q(".ftr__big")[0], start: "top 95%" },
      });
      gsap.from(q(".ftr__cols > *"), {
        y: 24,
        autoAlpha: 0,
        duration: 1,
        stagger: 0.07,
        ease: "apple",
        scrollTrigger: { trigger: el, start: "top 85%" },
      });
    },
    { scope: root },
  );

  return (
    <footer className="ftr" ref={root}>
      <div className="container">
        <div className="ftr__cols">
          <div className="ftr__brand">
            <Crown className="ftr__crown" />
            <p>
              {SITE.description}
              <br />
              {SITE.tagline}.
            </p>
          </div>
          <nav aria-label="Rodapé">
            <p className="ftr__h">Navegar</p>
            {NAV.map((n) => (
              <a key={n.href} href={n.href} onClick={(e) => (e.preventDefault(), scrollToTarget(n.href))}>
                {n.label}
              </a>
            ))}
          </nav>
          <div>
            <p className="ftr__h">Contato</p>
            <a href={SITE.directUrl} target="_blank" rel="noreferrer">
              Direct do Instagram
            </a>
            <a href={SITE.whatsappGroup} target="_blank" rel="noreferrer">
              Grupo VIP no WhatsApp
            </a>
            <a href={SITE.mapsUrl} target="_blank" rel="noreferrer">
              {SITE.city} — {SITE.state}
            </a>
          </div>
          <div>
            <p className="ftr__h">Siga</p>
            <a href={SITE.instagramUrl} target="_blank" rel="noreferrer">
              @{SITE.instagram}
            </a>
          </div>
        </div>
      </div>

      <p className="ftr__big" aria-label="King Style">
        {Array.from(BIG).map((c, i) => (
          <span key={i} className="ftr__mask" aria-hidden>
            <span className="gold-text">{c === " " ? " " : c}</span>
          </span>
        ))}
      </p>

      <div className="container ftr__legal">
        <span>
          © {year} {SITE.name} · Moda Masculina · {SITE.city}, {SITE.state}
        </span>
        <span>Fotos editoriais: Unsplash · Fotos da loja: @{SITE.instagram}</span>
      </div>
    </footer>
  );
}
