import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { Intro } from "@/components/layout/Intro";
import { MobileBar } from "@/components/layout/MobileBar";
import { Collection } from "@/components/sections/Collection";
import { Feed } from "@/components/sections/Feed";
import { HeroStory } from "@/components/sections/HeroStory";
import { Lookbook } from "@/components/sections/Lookbook";
import { Sneakers } from "@/components/sections/Sneakers";
import { Standard } from "@/components/sections/Standard";
import { Visit } from "@/components/sections/Visit";

export default function HomePage() {
  return (
    <>
      <a className="skip-link" href="#colecao">
        Pular para a coleção
      </a>
      <Intro />
      <Header />

      <main>
        <HeroStory />
        <Collection />
        <Sneakers />
        <Lookbook />
        <Standard />
        <Feed />
        <Visit />
      </main>

      <Footer year={new Date().getFullYear()} />
      <MobileBar />
    </>
  );
}
