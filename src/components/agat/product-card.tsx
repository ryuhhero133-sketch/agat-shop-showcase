import { Heart, Plus, ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useAgatStore } from "@/lib/agat-store";
import type { Produto } from "@/lib/products";

export function ProductCard({
  produto,
  onDetalhes,
}: {
  produto: Produto;
  onDetalhes: (p: Produto) => void;
}) {
  const { adicionar, alternarFavorito, ehFavorito } = useAgatStore();
  const favorito = ehFavorito(produto.id);

  return (
    <article className="group flex min-w-0 flex-col">
      <div className="product-image relative overflow-hidden rounded-md">
        <Button
          variant="ghost"
          onClick={() => onDetalhes(produto)}
          className="h-full w-full rounded-none p-0 hover:bg-transparent"
          aria-label={`Ver detalhes de ${produto.nome}`}
        >
          <img
            src={produto.imagem}
            alt={produto.nome}
            width={600}
            height={750}
            loading="lazy"
            className={`h-full w-full transition-transform duration-500 group-hover:scale-105 ${
              produto.catalogoId ? "object-cover" : "object-contain"
            }`}
          />
        </Button>
        <Button
          variant="secondary"
          size="icon"
          onClick={() => alternarFavorito(produto.id)}
          aria-label={favorito ? "Remover dos favoritos" : "Adicionar aos favoritos"}
          aria-pressed={favorito}
          title="Favorito"
          className="absolute top-3 right-3 rounded-full"
        >
          <Heart className={favorito ? "fill-primary text-primary" : ""} />
        </Button>
        <span className="absolute bottom-3 left-3 max-w-[calc(100%-1.5rem)] truncate rounded-sm bg-background/90 px-2.5 py-1 text-[9px] font-medium uppercase text-primary">
          {produto.marca}
        </span>
      </div>
      <div className="flex flex-1 flex-col pt-4">
        <p className="text-[9px] uppercase text-primary">{produto.categoria}</p>
        <h3 className="mt-1.5 line-clamp-2 font-display text-2xl leading-tight" title={produto.nome}>
          {produto.nome}
        </h3>
        <p className="mt-2 text-[11px] text-muted-foreground">{produto.detalhes[0]}</p>
        <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-muted-foreground">
          {produto.descricao}
        </p>
        <div className="mt-auto flex items-center gap-2 pt-4">
          <Button size="sm" variant="outline" className="flex-1" onClick={() => adicionar(produto.id)}>
            <Plus /> Adicionar à sacola
          </Button>
          <Button
            size="icon"
            variant="ghost"
            aria-label={`Detalhes de ${produto.nome}`}
            title="Detalhes"
            onClick={() => onDetalhes(produto)}
          >
            <ArrowUpRight />
          </Button>
        </div>
      </div>
    </article>
  );
}
