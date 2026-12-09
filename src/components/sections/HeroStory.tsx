"use client";

import Image from "next/image";
import { useRef, useState } from "react";

import { ArrowDown, ArrowRight, ArrowUpRight } from "@/components/brand/Icons";
import { scrollToTarget } from "@/components/effects/SmoothScroll";
import { SITE, SIZES, STYLES, contactHref, type StyleId } from "@/data/site";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { MOBILE_QUERY, prefersReducedMotion } from "@/lib/motion";
import { whenIntroDone } from "@/components/layout/Intro";

const HERO_IMG = "/images/photos/hero-king.webp";
const HERO_ALT = "Homem de jaqueta biker e camiseta preta ajustando os óculos escuros, em fundo preto";

/** Palavras entre *asteriscos* acendem em dourado. */
const STATEMENT =
  "Um novo conceito em *moda* *masculina.* Peças escolhidas a dedo para o homem que não se veste por acaso — e sabe que *presença* começa pelo que *veste.*";
const WORDS = STATEMENT.split(" ").map((w) => ({ word: w.replace(/\*/g, ""), hot: w.startsWith("*") }));

const FEATURES = [
  { t: "Grifes selecionadas", d: "As marcas que você procura, conferidas peça por peça antes de ir para a arara." },
  { t: "Atendimento 1:1", d: "Do tamanho ao look completo — a gente monta junto com você, na loja ou no Direct." },
  { t: "Novidades toda semana", d: "Reposição constante. Quem está no grupo VIP vê primeiro e garante antes." },
  { t: "Loja em Arinos", d: "Espaço físico para provar, ajustar e sair vestido. Sem achismo de tamanho." },
];

/**
 * Hero + Manifesto compartilham UMA imagem (o "flyer"). Ela nasce no palco
 * do hero e, conforme a rolagem, viaja até o quadro do manifesto — muda de
 * tamanho, perde a vinheta de "produto flutuando" e ganha moldura de foto.
 * Os dois quadros (`.hero__slot` e `.mf__slot`) são só referências de
 * posição: o flyer lê a geometria deles a cada refresh, então funciona igual
 * no desktop e no celular.
 */
export function HeroStory() {
  const root = useRef<HTMLDivElement>(null);
  const [size, setSize] = useState<(typeof SIZES)[number]>("M");
  const [style, setStyle] = useState<StyleId>("casual");
  const styleLabel = STYLES.find((s) => s.id === style)?.label ?? "";

  useGSAP(
    () => {
      const el = root.current;
      if (!el || prefersReducedMotion()) return;
      const q = gsap.utils.selector(el);

      const flyer = q<HTMLElement>(".flyer")[0];
      const heroSlot = q<HTMLElement>(".hero__slot")[0];
      const mfSlot = q<HTMLElement>(".mf__slot")[0];
      const hero = q<HTMLElement>(".hero")[0];

      el.classList.add("is-live");

      /** geometria de um quadro relativa ao container da história */
      const rect = (slot: HTMLElement) => {
        const a = slot.getBoundingClientRect();
        const b = el.getBoundingClientRect();
        return { x: a.left - b.left, y: a.top - b.top, w: a.width, h: a.height };
      };

      /* ── entrada (espera a cortina de abertura) ── */
      const a = rect(heroSlot);
      gsap.set(flyer, { x: a.x, y: a.y, width: a.w, height: a.h });
      gsap.set(q(".flyer__clip"), { clipPath: "inset(100% 0% 0% 0%)" });
      gsap.set(q(".flyer__img"), { scale: 1.35 });
      gsap.set(q(".hero__title .line-mask > span"), { yPercent: 110 });
      gsap.set(q(".hero__in"), { autoAlpha: 0, y: 22 });
      gsap.set(q(".flyer__tag"), { autoAlpha: 0, y: 14 });

      const intro = gsap.timeline({ paused: true, defaults: { ease: "apple" } });
      intro
        .to(q(".flyer__clip"), { clipPath: "inset(0% 0% 0% 0%)", duration: 1.6, ease: "drape" }, 0)
        .to(q(".flyer__img"), { scale: 1.06, duration: 2.2 }, 0)
        .to(q(".hero__title .line-mask > span"), { yPercent: 0, duration: 1.3, stagger: 0.1 }, 0.35)
        .to(q(".hero__in"), { autoAlpha: 1, y: 0, duration: 1.1, stagger: 0.045 }, 0.6)
        .to(q(".flyer__tag"), { autoAlpha: 1, y: 0, duration: 1 }, 1.2);
      const stopWaiting = whenIntroDone(() => intro.play());

      /* ── a viagem: hero → manifesto ── */
      const travel = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: {
          trigger: hero,
          // no celular o hero é mais alto que a tela: só decola depois que tudo nele foi visto
          start: () => (hero.offsetHeight > window.innerHeight + 4 ? "bottom bottom" : "top top"),
          endTrigger: mfSlot,
          end: "center center",
          scrub: 0.9,
          invalidateOnRefresh: true,
        },
      });
      travel
        .fromTo(
          flyer,
          { x: () => rect(heroSlot).x, y: () => rect(heroSlot).y, width: () => rect(heroSlot).w, height: () => rect(heroSlot).h },
          { x: () => rect(mfSlot).x, y: () => rect(mfSlot).y, width: () => rect(mfSlot).w, height: () => rect(mfSlot).h, ease: "power2.inOut", duration: 1 },
          0,
        )
        .fromTo(q(".flyer__clip"), { borderRadius: 0 }, { borderRadius: () => getComputedStyle(mfSlot).borderRadius, ease: "power2.in", duration: 1 }, 0)
        .fromTo(
          q(".flyer__fade"),
          { "--fx": "20%", "--ft": "10%", "--fb": "34%" },
          { "--fx": "0%", "--ft": "0%", "--fb": "0%", ease: "power1.in", duration: 0.8 },
          0,
        )
        .fromTo(q(".flyer__frame"), { opacity: 0 }, { opacity: 1, ease: "power2.in", duration: 0.55 }, 0.45)
        .fromTo(q(".flyer__tag"), { autoAlpha: 1, y: 0 }, { autoAlpha: 0, y: -10, duration: 0.15, immediateRender: false }, 0);

      /* inner zoom separado do intro para não brigarem pela mesma propriedade */
      gsap.fromTo(
        q(".flyer__zoom"),
        { scale: 1 },
        {
          scale: 0.94,
          ease: "none",
          scrollTrigger: { trigger: hero, start: "top top", endTrigger: mfSlot, end: "center center", scrub: 0.9 },
        },
      );

      /* ── o hero recua enquanto a imagem viaja ── */
      const mm = gsap.matchMedia();
      mm.add(`not all and ${MOBILE_QUERY}`, () => {
        gsap
          .timeline({ scrollTrigger: { trigger: hero, start: "top top", end: "65% top", scrub: 0.6 }, defaults: { ease: "none" } })
          .to(q(".hero__left"), { y: -80, autoAlpha: 0 }, 0)
          .to(q(".hero__right"), { y: -60, autoAlpha: 0 }, 0)
          .to(q(".hero__foot"), { y: 30, autoAlpha: 0 }, 0)
          .to(q(".hero__glow"), { yPercent: 30, autoAlpha: 0.2 }, 0);
      });
      mm.add(MOBILE_QUERY, () => {
        gsap
          .timeline({ scrollTrigger: { trigger: hero, start: "bottom bottom", end: "bottom 35%", scrub: 0.5 }, defaults: { ease: "none" } })
          .to(q(".hero__right"), { y: -30, autoAlpha: 0 }, 0)
          .to(q(".hero__left"), { y: -50, autoAlpha: 0 }, 0);
      });

      /* ── manifesto: palavras acendem com a rolagem ── */
      gsap.fromTo(
        q(".mf__word"),
        { opacity: 0.14 },
        {
          opacity: 1,
          stagger: 0.1,
          ease: "none",
          scrollTrigger: { trigger: q(".mf__text")[0], start: "top 80%", end: "bottom 50%", scrub: 0.8 },
        },
      );
      gsap.fromTo(
        q(".mf__word.is-hot"),
        { color: "#f2ede4" },
        {
          color: "#e2c27c",
          stagger: 0.1,
          ease: "none",
          scrollTrigger: { trigger: q(".mf__text")[0], start: "top 70%", end: "bottom 50%", scrub: 0.8 },
        },
      );

      gsap.from(q(".mf__reveal"), {
        y: 30,
        autoAlpha: 0,
        duration: 1.1,
        stagger: 0.08,
        ease: "apple",
        scrollTrigger: { trigger: q(".mf__features")[0], start: "top 85%" },
      });
      gsap.from(q(".mf__feat-line"), {
        scaleX: 0,
        transformOrigin: "left center",
        duration: 1.4,
        stagger: 0.1,
        ease: "apple",
        scrollTrigger: { trigger: q(".mf__features")[0], start: "top 85%" },
      });

      /* fontes e imagens mudam a geometria: recalcula depois que tudo carregou */
      const refresh = () => ScrollTrigger.refresh();
      document.fonts?.ready.then(refresh);

      return () => {
        stopWaiting();
        mm.revert();
        el.classList.remove("is-live");
      };
    },
    { scope: root },
  );

  const message = `Olá, King Style! Vi o site e quero montar um look ${styleLabel.toLowerCase()} no tamanho ${size}.`;

  return (
    <div className="story" ref={root}>
      {/* ─────────────── HERO ─────────────── */}
      <section className="hero" id="inicio" aria-labelledby="hero-title">
        <div className="hero__glow" aria-hidden />

        <div className="hero__grid">
          <div className="hero__left">
            <p className="eyebrow eyebrow--plain hero__in">Nova coleção · 2026</p>
            <h1 className="hero__title display" id="hero-title">
              <span className="line-mask">
                <span>Vista-se</span>
              </span>
              <span className="line-mask">
                <span>como um</span>
              </span>
              <span className="line-mask">
                <span className="gold-text hero__rei">Rei.</span>
              </span>
            </h1>
            <p className="hero__sub hero__in">
              Moda masculina <span>· {SITE.city} — {SITE.state}</span>
            </p>

            <div className="hero__rule hero__in" />
            <p className="hero__label hero__in">Manifesto</p>
            <p className="hero__desc hero__in">
              Um novo conceito em moda masculina. Camisetas, polos, bermudas, jaquetas, social e calçados — escolhidos para
              quem entende que estilo é postura.
            </p>
            <ul className="hero__rows">
              <li className="hero__in">
                <a href="#colecao" onClick={(e) => (e.preventDefault(), scrollToTarget("#colecao"))}>
                  Ver a coleção <ArrowDown />
                </a>
              </li>
              <li className="hero__in">
                <a href="#calcados" onClick={(e) => (e.preventDefault(), scrollToTarget("#calcados"))}>
                  Calçados <ArrowDown />
                </a>
              </li>
            </ul>
          </div>

          <div className="hero__slot" aria-hidden>
            <Image className="slot-static" src={HERO_IMG} alt="" fill sizes="(max-width: 900px) 92vw, 40vw" quality={85} />
          </div>

          <div className="hero__right">
            <fieldset className="hero__group hero__in">
              <legend className="hero__h">Tamanho</legend>
              <div className="sizes" role="radiogroup" aria-label="Tamanho">
                {SIZES.map((s) => (
                  <button
                    key={s}
                    type="button"
                    role="radio"
                    aria-checked={size === s}
                    className={`size${size === s ? " is-on" : ""}`}
                    onClick={() => setSize(s)}
                  >
                    {s}
                  </button>
                ))}
              </div>
              <a className="hero__guide" href={SITE.directUrl} target="_blank" rel="noreferrer">
                Dúvida no tamanho?
              </a>
            </fieldset>

            <div className="hero__rule hero__rule--r hero__in" />

            <fieldset className="hero__group hero__in">
              <legend className="hero__h">Estilo</legend>
              <div className="styles" role="radiogroup" aria-label="Estilo">
                {STYLES.map((s) => (
                  <button
                    key={s.id}
                    type="button"
                    role="radio"
                    aria-checked={style === s.id}
                    className={`stl${style === s.id ? " is-on" : ""}`}
                    onClick={() => setStyle(s.id)}
                  >
                    <span className="stl__img">
                      <Image src={s.image} alt="" fill sizes="64px" style={{ objectPosition: s.pos }} />
                    </span>
                    <span className="stl__label">{s.label}</span>
                  </button>
                ))}
              </div>
            </fieldset>

            <div className="hero__ctas hero__in">
              <a className="btn btn--ghost" href="#colecao" onClick={(e) => (e.preventDefault(), scrollToTarget("#colecao"))}>
                Ver coleção
              </a>
              <a className="btn btn--gold" href={contactHref(message)} target="_blank" rel="noreferrer">
                Quero esse look <ArrowUpRight />
              </a>
            </div>
          </div>
        </div>

        <div className="hero__foot" aria-hidden>
          <span className="gold">King Style · Moda Masculina</span>
          <span>Role para descobrir</span>
          <i />
        </div>
      </section>

      {/* ─────────────── MANIFESTO ─────────────── */}
      <section className="mf" id="manifesto" aria-labelledby="mf-title">
        <div className="mf__grid">
          <figure className="mf__media">
            <div className="mf__slot">
              <Image className="slot-static" src={HERO_IMG} alt={HERO_ALT} fill sizes="(max-width: 900px) 92vw, 40vw" quality={85} />
            </div>
            <figcaption className="mf__cap">
              <span className="gold">Look 01</span>
              <span>Jaqueta biker · Camiseta preta · Óculos aviador</span>
            </figcaption>
          </figure>

          <div className="mf__body">
            <p className="eyebrow">A casa · {SITE.city} — {SITE.state}</p>
            <h2 className="mf__text" id="mf-title">
              {WORDS.map((w, i) => (
                <span key={i} className={`mf__word${w.hot ? " is-hot" : ""}`}>
                  {w.word}{" "}
                </span>
              ))}
            </h2>

            <ul className="mf__features">
              {FEATURES.map((f) => (
                <li key={f.t} className="mf__feat">
                  <span className="mf__feat-line" aria-hidden />
                  <h3 className="mf__reveal">{f.t}</h3>
                  <p className="mf__reveal">{f.d}</p>
                </li>
              ))}
            </ul>

            <a className="u-link mf__reveal mf__link" href="#colecao" onClick={(e) => (e.preventDefault(), scrollToTarget("#colecao"))}>
              Conhecer a coleção <ArrowRight width={16} height={16} />
            </a>
          </div>
        </div>
      </section>

      {/* ─────────────── A IMAGEM QUE VIAJA ─────────────── */}
      <div className="flyer" aria-hidden>
        <div className="flyer__clip">
          <div className="flyer__fade">
            <div className="flyer__zoom">
              <div className="flyer__img">
                <Image src={HERO_IMG} alt="" fill sizes="(max-width: 900px) 92vw, 40vw" quality={85} preload />
              </div>
            </div>
          </div>
          <div className="flyer__frame" />
        </div>
        <div className="flyer__tag glass">
          <span className="gold">Nº 01</span>
          <span>Jaqueta biker</span>
        </div>
      </div>
    </div>
  );
}

