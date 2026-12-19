import { useState } from "react";
import { MessageCircle, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { marcas, categorias, produtos } from "@/lib/products";
import { whatsappLink } from "@/lib/agat-config";

export function Atendente({
  mostrar,
}: {
  mostrar: (marca: string, tipo: string, aroma: string) => void;
}) {
  const [aberto, abrir] = useState(false);
  const [marca, mudarMarca] = useState("Todas");
  const [tipo, mudarTipo] = useState("Todos");
  const [aroma, mudarAroma] = useState("");
  const porMarca = produtos.filter((p) => marca === "Todas" || p.marca === marca);
  const disponiveis = porMarca.filter((p) => tipo === "Todos" || tipo === p.categoria);
  const aromas = ["floral", "amadeirad", "cítric", "frutal", "gourmand"];
  const rotulos = ["Floral", "Amadeirado", "Cítrico", "Frutal", "Gourmand"];
  const combina = (p: (typeof produtos)[number], a: string) =>
    `${p.nome} ${p.descricao} ${p.detalhes.join(" ")}`.toLocaleLowerCase().includes(a);
  const total = disponiveis.filter((p) => combina(p, aroma)).length;
  const interesse = [
    marca !== "Todas" && marca,
    tipo !== "Todos" && tipo,
    aroma && rotulos[aromas.indexOf(aroma)],
  ]
    .filter(Boolean)
    .join(" · ");
  const zap = whatsappLink(
    `Paz do Senhor! Gostaria de ajuda para escolher ${interesse || "um produto do catálogo"}.`,
  );
  const select = "mt-1 block w-full rounded-md border border-border bg-background p-2 text-sm text-foreground";

  return (
    <Dialog open={aberto} onOpenChange={abrir}>
      <DialogTrigger asChild>
        <button
          type="button"
          aria-label="Falar com a atendente Paz do Senhor"
          className="group fixed right-4 bottom-4 z-40 flex items-end gap-2 border-0 bg-transparent p-0 text-left"
        >
          <span className="mb-11 hidden rounded-2xl rounded-br-sm border border-primary/40 bg-background px-3 py-2 text-xs text-foreground shadow-lg sm:block">
            <strong className="block text-primary">Paz do Senhor!</strong>
            Posso ajudar você?
          </span>
          <span className="relative block h-24 w-24 shrink-0 rounded-full transition-transform duration-300 group-hover:scale-105 sm:h-28 sm:w-28">
            <img
              src="/assets/atendente.svg"
              alt="Atendente da Eduardo e Borges"
              className="h-full w-full rounded-full shadow-xl"
            />
            <span className="absolute -bottom-0.5 left-1/2 -translate-x-1/2 rounded-full border border-primary bg-primary px-2 py-0.5 text-[8px] font-semibold tracking-wide uppercase text-primary-foreground shadow">
              Atendente
            </span>
          </span>
        </button>
      </DialogTrigger>

      <DialogContent className="max-h-[88dvh] gap-0 overflow-hidden p-0 sm:max-w-md">
        <div className="flex items-center gap-3 border-b border-border bg-secondary/70 px-4 py-3 pr-12">
          <img
            src="/assets/atendente.svg"
            alt="Atendente Paz do Senhor"
            className="h-12 w-12 shrink-0 rounded-full"
          />
          <div>
            <DialogTitle className="font-display text-xl leading-tight">
              Atendente Eduardo e Borges
            </DialogTitle>
            <DialogDescription className="text-xs text-primary">
              Paz do Senhor! Posso ajudar você a escolher?
            </DialogDescription>
          </div>
        </div>

        <div className="max-h-[68dvh] space-y-4 overflow-y-auto p-4 text-sm">
          <p className="ml-auto max-w-[92%] rounded-2xl rounded-tr-sm bg-primary px-4 py-3 text-xs leading-relaxed text-primary-foreground sm:text-sm">
            Paz do Senhor! Que bom te ver aqui. Vamos encontrar o produto ideal? Me diga a
            marca, o tipo e o aroma que você procura.
          </p>

          <div className="space-y-3 rounded-2xl rounded-tl-sm border border-border bg-card p-3">
            <label className="block text-xs text-muted-foreground">
              Qual marca você prefere?
              <select
                className={select}
                value={marca}
                onChange={(e) => {
                  mudarMarca(e.target.value);
                  mudarTipo("Todos");
                  mudarAroma("");
                }}
              >
                {["Todas", ...marcas].map((m) => (
                  <option key={m}>{m}</option>
                ))}
              </select>
            </label>
            <label className="block text-xs text-muted-foreground">
              O que você procura?
              <select
                className={select}
                value={tipo}
                onChange={(e) => {
                  mudarTipo(e.target.value);
                  mudarAroma("");
                }}
              >
                {["Todos", ...categorias.filter((c) => porMarca.some((p) => p.categoria === c))].map(
                  (c) => (
                    <option key={c}>{c}</option>
                  ),
                )}
              </select>
            </label>
            <label className="block text-xs text-muted-foreground">
              Tem um aroma favorito?
              <select
                className={select}
                value={aroma}
                onChange={(e) => mudarAroma(e.target.value)}
              >
                <option value="">Sem preferência</option>
                {aromas.map(
                  (a, i) =>
                    disponiveis.some((p) => combina(p, a)) && (
                      <option key={a} value={a}>
                        {rotulos[i]}
                      </option>
                    ),
                )}
              </select>
            </label>
          </div>

          <div className="grid gap-2">
            <Button
              onClick={() => {
                abrir(false);
                mostrar(marca, tipo, aroma);
              }}
            >
              <Search /> Ver {total} {total === 1 ? "opção" : "opções"} no catálogo
            </Button>
            {zap && (
              <Button asChild variant="outline">
                <a href={zap} target="_blank" rel="noopener noreferrer">
                  <MessageCircle /> Chamar a loja no WhatsApp
                </a>
              </Button>
            )}
          </div>
          <p className="text-center text-[10px] text-muted-foreground">
            Atendimento pelo WhatsApp (81) 98854-1712
          </p>
        </div>
      </DialogContent>
    </Dialog>
  );
}
