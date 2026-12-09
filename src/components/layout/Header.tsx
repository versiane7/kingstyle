"use client";

import { useEffect, useRef, useState } from "react";

import { Logo } from "@/components/brand/Logo";
import { Instagram, WhatsApp } from "@/components/brand/Icons";
import { lockScroll, scrollToTarget } from "@/components/effects/SmoothScroll";
import { NAV, SITE } from "@/data/site";
import { gsap, useGSAP } from "@/lib/gsap";
import { prefersReducedMotion } from "@/lib/motion";

export function Header() {
  const root = useRef<HTMLElement>(null);
  const menu = useRef<HTMLDivElement>(null);
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const menuTl = useRef<gsap.core.Timeline | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useGSAP(
    () => {
      const m = menu.current;
      if (!m) return;
      menuTl.current = gsap
        .timeline({ paused: true, defaults: { ease: "apple" } })
        .set(m, { visibility: "visible" })
        .fromTo(m, { clipPath: "inset(0 0 100% 0 round 0 0 28px 28px)" }, { clipPath: "inset(0 0 0% 0 round 0 0 0px 0px)", duration: 0.8 })
        .fromTo(m.querySelectorAll(".menu__link > span"), { yPercent: 110 }, { yPercent: 0, duration: 0.9, stagger: 0.06 }, 0.18)
        .fromTo(m.querySelectorAll(".menu__foot > *"), { autoAlpha: 0, y: 16 }, { autoAlpha: 1, y: 0, duration: 0.7, stagger: 0.06 }, 0.4);
    },
    { scope: root },
  );

  useEffect(() => {
    const tl = menuTl.current;
    if (!tl) return;
    if (open) {
      lockScroll(true);
      if (prefersReducedMotion()) tl.progress(1);
      else tl.timeScale(1).play();
    } else {
      lockScroll(false);
      if (prefersReducedMotion()) tl.progress(0);
      else tl.timeScale(1.6).reverse();
    }
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const go = (href: string) => (e: React.MouseEvent) => {
    e.preventDefault();
    setOpen(false);
    // espera a cortina do menu subir antes de rolar
    window.setTimeout(() => scrollToTarget(href), open ? 380 : 0);
  };

  return (
    <header ref={root} className={`hdr${scrolled ? " is-scrolled" : ""}${open ? " is-open" : ""}`}>
      <div className="hdr__bar">
        <a href="#inicio" className="hdr__logo" onClick={go("#inicio")} aria-label="King Style — início">
          <Logo />
        </a>

        <nav className="hdr__nav" aria-label="Principal">
          {NAV.map((n) => (
            <a key={n.href} href={n.href} onClick={go(n.href)}>
              {n.label}
            </a>
          ))}
        </nav>

        <div className="hdr__actions">
          <a className="hdr__icon" href={SITE.instagramUrl} target="_blank" rel="noreferrer" aria-label="Instagram @king_style038">
            <Instagram />
          </a>
          <a className="btn btn--gold btn--sm hdr__cta" href={SITE.whatsappGroup} target="_blank" rel="noreferrer">
            <WhatsApp /> Grupo VIP
          </a>
          <button
            className="hdr__burger"
            aria-label={open ? "Fechar menu" : "Abrir menu"}
            aria-expanded={open}
            aria-controls="menu"
            onClick={() => setOpen((v) => !v)}
          >
            <i />
            <i />
          </button>
        </div>
      </div>

      <div className="menu glass" id="menu" ref={menu} aria-hidden={!open}>
        <nav className="menu__nav" aria-label="Menu">
          {NAV.map((n, i) => (
            <a key={n.href} href={n.href} className="menu__link" onClick={go(n.href)} tabIndex={open ? 0 : -1}>
              <span>
                <small>0{i + 1}</small>
                {n.label}
              </span>
            </a>
          ))}
        </nav>
        <div className="menu__foot">
          <a className="btn btn--gold" href={SITE.whatsappGroup} target="_blank" rel="noreferrer" tabIndex={open ? 0 : -1}>
            <WhatsApp /> Entrar no grupo VIP
          </a>
          <a className="btn btn--ghost" href={SITE.directUrl} target="_blank" rel="noreferrer" tabIndex={open ? 0 : -1}>
            <Instagram /> Chamar no Direct
          </a>
          <p className="menu__note">
            {SITE.city} • {SITE.state} — {SITE.tagline}.
          </p>
        </div>
      </div>
    </header>
  );
}
