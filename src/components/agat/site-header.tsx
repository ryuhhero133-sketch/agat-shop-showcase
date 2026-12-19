import { Heart, ShoppingBag } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useAgatStore } from "@/lib/agat-store";

export function SiteHeader({
  onAbrirCarrinho,
  somenteFavoritos,
  onAlternarFavoritos,
}: {
  onAbrirCarrinho: () => void;
  somenteFavoritos: boolean;
  onAlternarFavoritos: () => void;
}) {
  const { totalItens, favoritos } = useAgatStore();

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-5 py-4 sm:px-10">
        <a href="/" className="flex min-w-0 items-center gap-3" aria-label="Eduardo e Borges — início">
          <span className="brand-monogram">
            E<span>&</span>B
          </span>
          <span className="min-w-0">
            <span className="block font-display text-xl leading-none sm:text-2xl">
              Eduardo e Borges
            </span>
            <span className="mt-1.5 block text-[9px] uppercase text-primary">Perfumaria</span>
          </span>
        </a>
        <nav
          className="hidden items-center gap-7 text-xs text-muted-foreground lg:flex"
          aria-label="Principal"
        >
          <a href="#catalogo" className="hover:text-primary">
            Produtos
          </a>
          <a href="#catalogos" className="hover:text-primary">
            Catálogos
          </a>
          <a href="#contato" className="hover:text-primary">
            Contato
          </a>
        </nav>
        <div className="flex items-center gap-1 sm:gap-3">
          <Button
            variant="ghost"
            size="icon"
            aria-label="Ver favoritos"
            aria-pressed={somenteFavoritos}
            title="Favoritos"
            onClick={onAlternarFavoritos}
            className="relative"
          >
            <Heart className={somenteFavoritos ? "fill-primary text-primary" : ""} />
            {favoritos.length > 0 && <span className="count-badge">{favoritos.length}</span>}
          </Button>
          <Button
            variant="outline"
            size="icon"
            aria-label="Abrir carrinho"
            title="Minha sacola"
            onClick={onAbrirCarrinho}
            className="relative"
          >
            <ShoppingBag />
            {totalItens > 0 && <span className="count-badge">{totalItens}</span>}
          </Button>
        </div>
      </div>
    </header>
  );
}
