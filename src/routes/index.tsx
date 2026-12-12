import { createFileRoute } from "@tanstack/react-router";
import { Search, X, ArrowUpRight, BookOpen, Download, Flower2, Gift, Sparkles } from "lucide-react";
import { useMemo, useState } from "react";
import { CartSheet } from "@/components/agat/cart-sheet";
import { Contato, SiteFooter } from "@/components/agat/contato-footer";
import { HeroCarousel } from "@/components/agat/hero-carousel";
import { ProductCard } from "@/components/agat/product-card";
import { ProductDialog } from "@/components/agat/product-dialog";
import { SiteHeader } from "@/components/agat/site-header";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { AgatStoreProvider, useAgatStore } from "@/lib/agat-store";
import { categorias, produtos, type Produto } from "@/lib/products";
import catalog from "@/assets/catalogo-oui.pdf.asset.json";
import cover from "@/assets/chocolatine.jpg.asset.json";
export const Route = createFileRoute("/")({
 head: () => ({ meta: [
  { title: "Eduardo e Borges — Perfumaria & O.U.i Paris" },
  { name: "description", content: "Descubra a perfumaria Eduardo e Borges: fragrâncias O.U.i Paris, perfumes femininos e masculinos, presentes e o catálogo completo." },
  { property: "og:title", content: "Eduardo e Borges — Perfumaria & O.U.i Paris" },
  { property: "og:description", content: "Uma essência, muitas histórias. Explore perfumes O.U.i e o catálogo completo na Eduardo e Borges." },
  { property: "og:type", content: "website" },
  { name: "twitter:card", content: "summary_large_image" },
 ] }),
 component: () => <AgatStoreProvider><Home/></AgatStoreProvider>,
});
function Home() {
 const { favoritos } = useAgatStore();
 const [busca, setBusca] = useState(""); const [categoria, setCategoria] = useState("Todos");
 const [somenteFavoritos, setSomenteFavoritos] = useState(false); const [detalhe, setDetalhe] = useState<Produto | null>(null);
 const [carrinhoAberto, setCarrinhoAberto] = useState(false); const [pdfAberto, setPdfAberto] = useState(false);
 const lista = useMemo(() => { const termo = busca.trim().toLocaleLowerCase(); return produtos.filter(p => (!termo || `${p.nome} ${p.descricao} ${p.categoria}`.toLocaleLowerCase().includes(termo)) && (categoria === "Todos" || p.categoria === categoria) && (!somenteFavoritos || favoritos.includes(p.id))); }, [busca,categoria,somenteFavoritos,favoritos]);
 return <div className="min-h-screen">
  <SiteHeader onAbrirCarrinho={() => setCarrinhoAberto(true)} somenteFavoritos={somenteFavoritos} onAlternarFavoritos={() => {setSomenteFavoritos(v=>!v); document.getElementById("catalogo")?.scrollIntoView({behavior:"smooth"});}}/>
  <main><HeroCarousel/>
   <div className="border-y border-border"><div className="mx-auto grid max-w-7xl grid-cols-3 gap-3 px-5 py-5 text-[10px] sm:px-10 sm:text-xs">{[[Flower2,"Alta perfumaria O.U.i"],[Gift,"Presentes com essência"],[Sparkles,"Sua assinatura olfativa"]].map(([Icon,text]) => {const C=Icon as typeof Flower2;return <div key={String(text)} className="flex items-center justify-center gap-2 text-muted-foreground"><C className="h-4 w-4 shrink-0 text-primary"/><span>{String(text)}</span></div>;})}</div></div>
   <section id="catalogo" className="mx-auto max-w-7xl scroll-mt-24 px-5 py-12 sm:px-10 sm:py-16">
    <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end"><div><p className="text-[10px] uppercase text-primary">A coleção</p><h2 className="mt-3 font-display text-4xl sm:text-5xl">Encontre sua <em>essência.</em></h2><p className="mt-3 text-xs text-muted-foreground">Uma seleção de fragrâncias para cada versão de você.</p></div><div className="relative w-full sm:w-64"><Search className="absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-muted-foreground"/><Input value={busca} onChange={e=>setBusca(e.target.value)} placeholder="Buscar uma fragrância" aria-label="Buscar no catálogo" className="h-11 bg-transparent pr-10 pl-9"/>{busca && <Button variant="ghost" size="icon" aria-label="Limpar busca" onClick={()=>setBusca("")} className="absolute top-1 right-1"><X/></Button>}</div></div>
    <div className="mt-8 flex flex-wrap items-center gap-2 border-b border-border pb-5">{["Todos", ...categorias].map(c=><Button key={c} variant={categoria===c ? "default":"ghost"} aria-pressed={categoria===c} onClick={()=>setCategoria(c)} className="h-9 px-4 text-xs">{c}</Button>)}<span className="ml-auto text-[10px] text-muted-foreground">{lista.length} fragrâncias e cuidados</span></div>
    {somenteFavoritos && <div className="mt-5 flex items-center justify-between text-xs text-primary"><span>Seus favoritos</span><Button variant="ghost" size="sm" onClick={()=>setSomenteFavoritos(false)}>Ver toda a coleção <X/></Button></div>}
    <div className="mt-7 grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-3 lg:grid-cols-4 sm:gap-x-6">{lista.map(p=><ProductCard key={p.id} produto={p} onDetalhes={setDetalhe}/>)}</div>
    {lista.length===0 && <div className="py-16 text-center"><p className="text-sm text-muted-foreground">Nenhuma fragrância encontrada.</p><Button variant="link" onClick={()=>{setBusca("");setCategoria("Todos");setSomenteFavoritos(false);}}>Ver toda a coleção</Button></div>}
   </section>
   <section id="catalogo-digital" className="scroll-mt-24 border-t border-border bg-secondary/40"><div className="mx-auto grid max-w-7xl gap-8 px-5 py-12 sm:px-10 md:grid-cols-[240px_1fr] md:items-center">
    <div className="catalog-cover"><img src={cover.url} alt="Perfume O.U.i Madeleine 862 La Chocolatine" loading="lazy"/><span>O.U.i <small>PARIS</small></span></div>
    <div><p className="text-[10px] uppercase text-primary">O universo O.U.i Paris</p><h2 className="mt-3 font-display text-4xl sm:text-5xl">Uma coleção para <em>se encantar.</em></h2><p className="mt-4 max-w-lg text-sm leading-relaxed text-muted-foreground">Explore as fragrâncias, os rituais de cuidado e as opções de presentes no catálogo completo O.U.i.</p><div className="mt-6 flex flex-wrap gap-3"><Button onClick={()=>setPdfAberto(v=>!v)} className="h-11"><BookOpen/>{pdfAberto?"Fechar catálogo":"Folhear catálogo"}</Button><Button asChild variant="outline" className="h-11"><a href={catalog.url} target="_blank" rel="noopener noreferrer">Abrir PDF <ArrowUpRight/></a></Button><Button asChild variant="ghost" size="icon"><a href={catalog.url} download="catalogo-oui.pdf" aria-label="Baixar catálogo" title="Baixar catálogo"><Download/></a></Button></div><p className="mt-4 text-[10px] leading-relaxed text-muted-foreground">Catálogo original da marca. Condições e disponibilidade devem ser confirmadas com a loja.</p></div>
    {pdfAberto && <div className="md:col-span-2"><iframe src={catalog.url} title="Catálogo completo O.U.i Paris" className="h-[70vh] min-h-96 w-full rounded-md border border-border bg-card"/><p className="mt-3 text-xs text-muted-foreground">Se o PDF não aparecer, use “Abrir PDF”.</p></div>}
   </div></section>
   <Contato/>
  </main><SiteFooter/><ProductDialog produto={detalhe} onClose={()=>setDetalhe(null)}/><CartSheet open={carrinhoAberto} onOpenChange={setCarrinhoAberto}/>
 </div>;
}
