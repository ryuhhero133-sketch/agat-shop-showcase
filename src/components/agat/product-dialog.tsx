import { ArrowUpRight, Heart, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { useAgatStore } from "@/lib/agat-store";
import { catalogos } from "@/lib/catalogs";
import type { Produto } from "@/lib/products";

export function ProductDialog({
  produto,
  onClose,
}: {
  produto: Produto | null;
  onClose: () => void;
}) {
  const { adicionar, alternarFavorito, ehFavorito } = useAgatStore();
  const catalogo = produto?.catalogoId
    ? catalogos.find((item) => item.id === produto.catalogoId)
    : undefined;

  return (
    <Dialog open={!!produto} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-lg">
        {produto && (
          <>
            <img
              src={produto.imagem}
              alt={produto.nome}
              width={1024}
              height={1024}
              loading="lazy"
              className="aspect-square w-full rounded-md object-contain bg-[var(--image-surface)]"
            />
            <DialogHeader>
              {produto.imagem.includes("/colecao-") && <p className="text-xs text-muted-foreground">Imagem da coleção · página {produto.pagina} do catálogo.</p>}
              {produto.imagem.includes("/capas/") && <p className="text-xs text-muted-foreground">Capa do catálogo. Consulte a página {produto.pagina} para ver o produto.</p>}
              <span className="text-[11px] tracking-widest text-primary uppercase">
                {produto.marca} · {produto.categoria}
              </span>
              <DialogTitle className="text-xl">{produto.nome}</DialogTitle>
              <DialogDescription>{produto.descricao}</DialogDescription>
            </DialogHeader>

            <ul className="space-y-1 text-sm text-muted-foreground">
              {produto.detalhes.map((d) => (
                <li key={d} className="flex gap-2">
                  <span className="text-primary">•</span>
                  {d}
                </li>
              ))}
            </ul>

            {catalogo && produto.pagina && (
              <Button asChild variant="link" className="h-auto justify-start px-0 text-xs">
                <a
                  href={`${catalogo.arquivo}#page=${produto.pagina}`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Ver no catálogo {catalogo.titulo} (pág. {produto.pagina}) <ArrowUpRight />
                </a>
              </Button>
            )}

            <div className="flex flex-wrap gap-2">
              <Button
                className="flex-1"
                onClick={() => {
                  adicionar(produto.id);
                  onClose();
                }}
              >
                <Plus className="mr-1 h-4 w-4" /> Adicionar à sacola
              </Button>
              <Button variant="outline" onClick={() => alternarFavorito(produto.id)}>
                <Heart
                  className={`mr-1 h-4 w-4 ${
                    ehFavorito(produto.id) ? "fill-primary text-primary" : ""
                  }`}
                />
                Favorito
              </Button>
            </div>
          </>
        )}
      </DialogContent>
    </Dialog>
  );
}
