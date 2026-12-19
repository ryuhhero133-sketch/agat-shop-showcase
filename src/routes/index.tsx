import { createFileRoute } from "@tanstack/react-router";
import {
  Search,
  X,
  ArrowUpRight,
  BookOpen,
  Download,
  Flower2,
  Gift,
  Sparkles,
} from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { CartSheet } from "@/components/agat/cart-sheet";
import { Atendente } from "@/components/agat/atendente";
import { Contato, SiteFooter } from "@/components/agat/contato-footer";
import { HeroCarousel } from "@/components/agat/hero-carousel";
import { ProductCard } from "@/components/agat/product-card";
import { ProductDialog } from "@/components/agat/product-dialog";
import { SiteHeader } from "@/components/agat/site-header";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { AgatStoreProvider, useAgatStore } from "@/lib/agat-store";
import { catalogos } from "@/lib/catalogs";
import { categorias, marcas, produtos, type Produto } from "@/lib/products";

const POR_PAGINA = 24;

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Eduardo e Borges — Perfumaria, Presentes e Catálogos" },
      {
        name: "description",
        content:
          "Descubra a perfumaria Eduardo e Borges: fragrâncias O.U.i Paris, Avon, Natura, O Boticário e Eudora, presentes e os catálogos completos.",
      },
      { property: "og:title", content: "Eduardo e Borges — Perfumaria, Presentes e Catálogos" },
      {
        property: "og:description",
        content:
          "Uma essência, muitas histórias. Explore perfumes, presentes e os catálogos completos na Eduardo e Borges.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: () => (
    <AgatStoreProvider>
      <Home />
    </AgatStoreProvider>
  ),
});

function Home() {
  const { favoritos } = useAgatStore();
  const [busca, setBusca] = useState("");
  const [categoria, setCategoria] = useState("Todos");
  const [marca, setMarca] = useState("Todas");
  const [somenteFavoritos, setSomenteFavoritos] = useState(false);
  const [detalhe, setDetalhe] = useState<Produto | null>(null);
  const [carrinhoAberto, setCarrinhoAberto] = useState(false);
  const [pdfAbertoId, setPdfAbertoId] = useState<string | null>(null);
  const [limite, setLimite] = useState(POR_PAGINA);

  useEffect(() => {
    setLimite(POR_PAGINA);
  }, [busca, categoria, marca, somenteFavoritos]);

  const lista = useMemo(() => {
    const termo = busca.trim().toLocaleLowerCase();
    return produtos.filter(
      (p) =>
        (!termo ||
          `${p.nome} ${p.marca} ${p.descricao} ${p.categoria} ${p.detalhes.join(" ")}`
            .toLocaleLowerCase()
            .includes(termo)) &&
        (categoria === "Todos" || p.categoria === categoria) &&
        (marca === "Todas" || p.marca === marca) &&
        (!somenteFavoritos || favoritos.includes(p.id)),
    );
  }, [busca, categoria, marca, somenteFavoritos, favoritos]);

  const visiveis = lista.slice(0, limite);
  const catalogoAberto = pdfAbertoId
    ? catalogos.find((catalogo) => catalogo.id === pdfAbertoId)
    : undefined;

  const limparFiltros = () => {
    setBusca("");
    setCategoria("Todos");
    setMarca("Todas");
    setSomenteFavoritos(false);
  };

  return (
    <div className="min-h-screen">
      <SiteHeader
        onAbrirCarrinho={() => setCarrinhoAberto(true)}
        somenteFavoritos={somenteFavoritos}
        onAlternarFavoritos={() => {
          setSomenteFavoritos((v) => !v);
          document.getElementById("catalogo")?.scrollIntoView({ behavior: "smooth" });
        }}
      />
      <main>
        <HeroCarousel />
        <div className="border-y border-border">
          <div className="mx-auto grid max-w-7xl grid-cols-3 gap-3 px-5 py-5 text-[10px] sm:px-10 sm:text-xs">
            {[
              [Flower2, "Perfumaria e presentes"],
              [Gift, "Catálogos completos"],
              [Sparkles, "Sua assinatura olfativa"],
            ].map(([Icon, text]) => {
              const Icone = Icon as typeof Flower2;
              return (
                <div
                  key={String(text)}
                  className="flex items-center justify-center gap-2 text-muted-foreground"
                >
                  <Icone className="h-4 w-4 shrink-0 text-primary" />
                  <span>{String(text)}</span>
                </div>
              );
            })}
          </div>
        </div>

        <section
          id="catalogo"
          className="mx-auto max-w-7xl scroll-mt-24 px-5 py-12 sm:px-10 sm:py-16"
        >
          <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <div>
              <p className="text-[10px] uppercase text-primary">A coleção</p>
              <h2 className="mt-3 font-display text-4xl sm:text-5xl">
                Encontre sua <em>essência.</em>
              </h2>
              <p className="mt-3 text-xs text-muted-foreground">
                Perfumes, presentes e cuidados das marcas que você ama.
              </p>
            </div>
            <div className="relative w-full sm:w-64">
              <Search className="absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                value={busca}
                onChange={(e) => setBusca(e.target.value)}
                placeholder="Buscar por produto ou marca"
                aria-label="Buscar no catálogo"
                className="h-11 bg-transparent pr-10 pl-9"
              />
              {busca && (
                <Button
                  variant="ghost"
                  size="icon"
                  aria-label="Limpar busca"
                  onClick={() => setBusca("")}
                  className="absolute top-1 right-1"
                >
                  <X />
                </Button>
              )}
            </div>
          </div>

          <div className="mt-8 space-y-3 border-b border-border pb-5">
            <div className="flex flex-wrap items-center gap-2">
              {["Todos", ...categorias].map((c) => (
                <Button
                  key={c}
                  variant={categoria === c ? "default" : "ghost"}
                  aria-pressed={categoria === c}
                  onClick={() => setCategoria(c)}
                  className="h-9 px-4 text-xs"
                >
                  {c}
                </Button>
              ))}
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="mr-1 text-[10px] uppercase text-muted-foreground">Marcas</span>
              {["Todas", ...marcas].map((m) => (
                <Button
                  key={m}
                  size="sm"
                  variant={marca === m ? "outline" : "ghost"}
                  aria-pressed={marca === m}
                  onClick={() => setMarca(m)}
                  className="h-8 px-3 text-[11px]"
                >
                  {m}
                </Button>
              ))}
              <span className="ml-auto text-[10px] text-muted-foreground">
                {lista.length} {lista.length === 1 ? "produto" : "produtos"}
              </span>
            </div>
          </div>

          {somenteFavoritos && (
            <div className="mt-5 flex items-center justify-between text-xs text-primary">
              <span>Seus favoritos</span>
              <Button variant="ghost" size="sm" onClick={() => setSomenteFavoritos(false)}>
                Ver toda a coleção <X />
              </Button>
            </div>
          )}

          <div className="mt-7 grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 md:grid-cols-3 lg:grid-cols-4">
            {visiveis.map((p) => (
              <ProductCard key={p.id} produto={p} onDetalhes={setDetalhe} />
            ))}
          </div>

          {lista.length > visiveis.length && (
            <div className="mt-10 flex flex-col items-center gap-2">
              <p className="text-[11px] text-muted-foreground">
                Mostrando {visiveis.length} de {lista.length} produtos
              </p>
              <Button variant="outline" onClick={() => setLimite((v) => v + POR_PAGINA)}>
                Ver mais produtos
              </Button>
            </div>
          )}

          {lista.length === 0 && (
            <div className="py-16 text-center">
              <p className="text-sm text-muted-foreground">Nenhum produto encontrado.</p>
              <Button variant="link" onClick={limparFiltros}>
                Ver todos os produtos
              </Button>
            </div>
          )}
        </section>

        <section
          id="catalogos"
          className="scroll-mt-24 border-t border-border bg-secondary/40"
        >
          <div className="mx-auto max-w-7xl px-5 py-12 sm:px-10 sm:py-16">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <p className="text-[10px] uppercase text-primary">Catálogos completos</p>
                <h2 className="mt-3 font-display text-4xl sm:text-5xl">
                  Folheie nossas <em>coleções.</em>
                </h2>
                <p className="mt-3 max-w-xl text-xs leading-relaxed text-muted-foreground">
                  Catálogos originais das marcas parceiras para você descobrir cada fragrância,
                  presente e novidade.
                </p>
              </div>
            </div>

            <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
              {catalogos.map((cat) => {
                const aberto = pdfAbertoId === cat.id;
                return (
                  <article
                    key={cat.id}
                    className="flex flex-col rounded-md border border-border bg-card p-4"
                  >
                    <div className="catalog-cover">
                      <img
                        src={cat.capa}
                        alt={`Capa do catálogo ${cat.titulo}`}
                        loading="lazy"
                        className={cat.id === "oui" ? "object-contain p-4" : ""}
                      />
                      {cat.id === "oui" && (
                        <span>
                          O.U.i <small>PARIS</small>
                        </span>
                      )}
                    </div>
                    <p className="mt-4 text-[10px] uppercase text-primary">{cat.marca}</p>
                    <h3 className="mt-1 font-display text-2xl leading-tight">{cat.titulo}</h3>
                    <p className="mt-1 text-xs text-muted-foreground">
                      {cat.ciclo}
                      {cat.paginas ? ` · ${cat.paginas} páginas` : ""}
                    </p>
                    <p className="mt-2 line-clamp-3 text-xs leading-relaxed text-muted-foreground">
                      {cat.descricao}
                    </p>
                    <div className="mt-4 flex flex-wrap gap-2">
                      <Button
                        size="sm"
                        onClick={() => setPdfAbertoId(aberto ? null : cat.id)}
                        aria-expanded={aberto}
                        className="flex-1"
                      >
                        <BookOpen />
                        {aberto ? "Fechar" : "Folhear"}
                      </Button>
                      <Button asChild size="icon" variant="outline">
                        <a
                          href={cat.arquivo}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`Abrir PDF do catálogo ${cat.titulo}`}
                          title="Abrir PDF"
                        >
                          <ArrowUpRight />
                        </a>
                      </Button>
                      <Button asChild size="icon" variant="ghost">
                        <a
                          href={cat.arquivo}
                          download={cat.download}
                          aria-label={`Baixar catálogo ${cat.titulo}`}
                          title="Baixar catálogo"
                        >
                          <Download />
                        </a>
                      </Button>
                    </div>
                  </article>
                );
              })}
            </div>

            {catalogoAberto && (
              <div className="mt-8">
                <div className="flex items-center justify-between gap-3">
                  <p className="text-xs text-muted-foreground">
                    Catálogo {catalogoAberto.titulo} · {catalogoAberto.ciclo}
                  </p>
                  <Button variant="ghost" size="sm" onClick={() => setPdfAbertoId(null)}>
                    Fechar <X />
                  </Button>
                </div>
                <iframe
                  key={catalogoAberto.id}
                  src={catalogoAberto.arquivo}
                  title={`Catálogo completo ${catalogoAberto.titulo}`}
                  className="mt-3 h-[75vh] min-h-96 w-full rounded-md border border-border bg-card"
                />
                <p className="mt-3 text-xs leading-relaxed text-muted-foreground">
                  Se o PDF não aparecer, use “Abrir PDF”. Os preços e condições exibidos
                  são os do catálogo original e devem ser confirmados com a loja.
                </p>
              </div>
            )}
          </div>
        </section>

        <Contato />
      </main>
      <SiteFooter />
      <Atendente mostrar={(m,c,a)=>{
        setMarca(m); setCategoria(c); setBusca(a); setSomenteFavoritos(false); setLimite(POR_PAGINA);
        requestAnimationFrame(()=>document.getElementById("catalogo")?.scrollIntoView({behavior:"smooth"}));
      }}/>
      <ProductDialog produto={detalhe} onClose={() => setDetalhe(null)} />
      <CartSheet open={carrinhoAberto} onOpenChange={setCarrinhoAberto} />
    </div>
  );
}
