import { ArrowDown, ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import hero from "@/assets/collection.jpg.asset.json";

export function HeroCarousel() {
  return (
    <section className="perfume-hero">
      <img
        src={hero.url}
        alt="Coleção O.U.i Madeleine 862 com três frascos de perfume e tampas douradas"
        className="hero-photograph"
        fetchPriority="high"
      />
      <div className="hero-shade" />
      <div className="relative z-10 mx-auto flex h-full max-w-7xl items-center px-6 sm:px-10">
        <div className="hero-copy">
          <p className="mb-6 flex items-center gap-3 text-[10px] font-medium uppercase text-primary">
            <span className="h-px w-9 bg-primary" />
            Uma nova essência
          </p>
          <h1 className="font-display text-5xl leading-[1.02] font-normal sm:text-7xl">
            Eduardo
            <br />e <em className="text-primary">Borges</em>
          </h1>
          <p className="mt-5 text-xs uppercase text-foreground/80">Perfumaria</p>
          <p className="mt-6 max-w-xs text-sm leading-relaxed text-foreground/75">
            Fragrâncias que revelam quem você é.
            <br />
            Encontre a sua assinatura entre perfumes e presentes das marcas que você ama.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button asChild className="h-11 px-5">
              <a href="#catalogo">
                Explorar produtos <ArrowDown />
              </a>
            </Button>
            <Button asChild variant="ghost" className="h-11 text-foreground">
              <a href="#catalogos">
                Ver catálogos <ArrowUpRight />
              </a>
            </Button>
          </div>
        </div>
      </div>
      <div className="hero-caption">
        <span>PERFUMARIA & PRESENTES</span>
        <span className="text-foreground/70">O.U.i · Avon · Natura · O Boticário · Eudora</span>
      </div>
    </section>
  );
}
