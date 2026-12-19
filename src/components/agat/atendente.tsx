import { useState } from "react";
import { BookOpen, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogTitle, DialogDescription, DialogTrigger } from "@/components/ui/dialog";
import { marcas, categorias, produtos } from "@/lib/products";
import { whatsappLink } from "@/lib/agat-config";
import { catalogos } from "@/lib/catalogs";

export function Atendente({ mostrar }: { mostrar: (marca: string, tipo: string, aroma: string) => void }) {
  const [aberto, abrir] = useState(false);
  const [marca, mudarMarca] = useState("Todas");
  const [tipo, mudarTipo] = useState("Todos");
  const [aroma, mudarAroma] = useState("");
  const porMarca = produtos.filter(p => marca === "Todas" || p.marca === marca);
  const disponiveis = porMarca.filter(p => tipo === "Todos" || tipo === p.categoria);
  const aromas = ["floral", "amadeirad", "cítric", "frutal", "gourmand"];
  const rotulos = ["Floral", "Amadeirado", "Cítrico", "Frutal", "Gourmand"];
  const combina = (p: typeof produtos[number], a: string) =>
    `${p.nome} ${p.descricao} ${p.detalhes.join(" ")}`.toLocaleLowerCase().includes(a);
  const total = disponiveis.filter(p => combina(p, aroma)).length;
  const interesse = [marca !== "Todas" && marca, tipo !== "Todos" && tipo, aroma && rotulos[aromas.indexOf(aroma)]].filter(Boolean).join(" · ");
  const zap = whatsappLink(`Paz do Senhor! Gostaria de ajuda para escolher ${interesse || "um produto do catálogo"}.`);
  const catalogo = catalogos.find(c => c.marca === marca);
  const select = "mt-1 block w-full rounded-md border bg-background p-2 text-foreground";
  return <Dialog open={aberto} onOpenChange={abrir}>
    <DialogTrigger asChild><Button className="fixed bottom-4 right-4 z-40 rounded-full shadow-lg"><MessageCircle/> Paz do Senhor! Posso ajudar?</Button></DialogTrigger>
    <DialogContent className="max-h-[85dvh] overflow-auto">
      <DialogTitle>PAZ DO SENHOR!</DialogTitle>
      <DialogDescription>Sou a atendente virtual da Eduardo e Borges. Vamos escolher um produto? Você pode começar pela marca ou pelo tipo.</DialogDescription>
      <label>Qual marca você prefere?<select className={select} value={marca} onChange={e=>{mudarMarca(e.target.value); mudarTipo("Todos"); mudarAroma("");}}>{["Todas",...marcas].map(m=><option key={m}>{m}</option>)}</select></label>
      <label>O que você procura?<select className={select} value={tipo} onChange={e=>{mudarTipo(e.target.value); mudarAroma("");}}>{["Todos",...categorias.filter(c=>porMarca.some(p=>p.categoria===c))].map(c=><option key={c}>{c}</option>)}</select></label>
      <label>Tem um aroma favorito?<select className={select} value={aroma} onChange={e=>mudarAroma(e.target.value)}><option value="">Sem preferência</option>{aromas.map((a,i)=>disponiveis.some(p=>combina(p,a)) && <option key={a} value={a}>{rotulos[i]}</option>)}</select></label>
      <Button onClick={()=>{abrir(false); mostrar(marca,tipo,aroma);}}>Ver {total} opções no catálogo</Button>
      {catalogo && <Button asChild variant="outline"><a href={catalogo.arquivo} target="_blank" rel="noopener noreferrer"><BookOpen/> Abrir catálogo {catalogo.titulo} em PDF</a></Button>}
      {zap && <Button asChild variant="outline"><a href={zap} target="_blank" rel="noopener noreferrer"><MessageCircle/> Falar com a loja no WhatsApp</a></Button>}
    </DialogContent>
  </Dialog>;
}
