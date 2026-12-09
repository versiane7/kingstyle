import type { Metadata, Viewport } from "next";
import { Archivo, Bodoni_Moda } from "next/font/google";

import { SmoothScroll } from "@/components/effects/SmoothScroll";

import "./globals.css";

/* Texto e títulos — grotesco de largura variável: largo e fino nos títulos,
   normal no texto corrido. */
const archivo = Archivo({
  subsets: ["latin", "latin-ext"],
  axes: ["wdth"],
  display: "swap",
  variable: "--font-archivo",
});

/* Marca e acento — Didone de revista de moda, com eixo óptico. */
const bodoni = Bodoni_Moda({
  subsets: ["latin", "latin-ext"],
  style: ["normal", "italic"],
  axes: ["opsz"],
  display: "swap",
  variable: "--font-bodoni",
});

export const metadata: Metadata = {
  title: "King Style — Moda Masculina em Arinos-MG",
  description:
    "Um novo conceito em moda masculina. Camisetas, polos, bermudas, jaquetas, social e calçados em Arinos-MG. Vista-se como um Rei.",
  openGraph: {
    title: "King Style — Vista-se como um Rei",
    description: "Um novo conceito em moda masculina. Arinos • MG.",
    images: ["/images/photos/hero-king.webp"],
    locale: "pt_BR",
    type: "website",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#070707",
  viewportFit: "cover",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="pt-BR" className={`${archivo.variable} ${bodoni.variable}`}>
      {/* extensões do navegador injetam atributos no body */}
      <body suppressHydrationWarning>
        <SmoothScroll />
        {children}
      </body>
    </html>
  );
}
