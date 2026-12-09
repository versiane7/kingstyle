"use client";

import { gsap } from "gsap";
import { CustomEase } from "gsap/CustomEase";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { useGSAP } from "@gsap/react";

/**
 * Ponto único de registro do GSAP — importe sempre daqui para garantir que
 * os plugins estejam registrados antes do primeiro uso.
 */
if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, SplitText, CustomEase, useGSAP);

  /* saída longa e macia — a curva "Apple". */
  CustomEase.create("apple", "0.16,1,0.3,1");
  /* entrada solene: começa contida, termina assentando como tecido. */
  CustomEase.create("drape", "M0,0 C0.3,0 0.12,1 1,1");

  // barra de endereço do celular aparecendo/sumindo não recalcula tudo
  ScrollTrigger.config({ ignoreMobileResize: true });
  gsap.defaults({ ease: "power3.out" });
}

export { gsap, ScrollTrigger, SplitText, CustomEase, useGSAP };
