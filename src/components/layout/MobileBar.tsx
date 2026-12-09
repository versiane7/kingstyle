"use client";

import { useEffect, useState } from "react";

import { Instagram, WhatsApp } from "@/components/brand/Icons";
import { SITE } from "@/data/site";

/** Barra de ação do celular: aparece depois do hero e some no rodapé. */
export function MobileBar() {
  const [on, setOn] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      const nearEnd = y + window.innerHeight > document.documentElement.scrollHeight - 420;
      setOn(y > window.innerHeight * 0.9 && !nearEnd);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className={`mbar glass${on ? " is-on" : ""}`} aria-hidden={!on}>
      <a className="btn btn--gold" href={SITE.whatsappGroup} target="_blank" rel="noreferrer" tabIndex={on ? 0 : -1}>
        <WhatsApp /> Grupo VIP
      </a>
      <a className="mbar__ig" href={SITE.directUrl} target="_blank" rel="noreferrer" aria-label="Chamar no Direct" tabIndex={on ? 0 : -1}>
        <Instagram />
      </a>
    </div>
  );
}
