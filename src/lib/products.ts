import a0 from "@/assets/madeleine.jpg.asset.json";
import a1 from "@/assets/pistacherie.jpg.asset.json";
import a2 from "@/assets/chocolatine.jpg.asset.json";
import a3 from "@/assets/scapin.jpg.asset.json";
import a4 from "@/assets/scapin-intense.jpg.asset.json";
import a5 from "@/assets/amour.jpg.asset.json";
import a6 from "@/assets/villette.jpg.asset.json";
import a7 from "@/assets/mon-amie.jpg.asset.json";
import a8 from "@/assets/paradis.jpg.asset.json";
import a9 from "@/assets/elegance.jpg.asset.json";
import a10 from "@/assets/desir.jpg.asset.json";
import a11 from "@/assets/iconique.jpg.asset.json";
import a12 from "@/assets/iconique-intense.jpg.asset.json";
import a13 from "@/assets/flaneur.jpg.asset.json";
import a14 from "@/assets/charmeur.jpg.asset.json";
import a15 from "@/assets/hotel.jpg.asset.json";
import a16 from "@/assets/experience.jpg.asset.json";
import a17 from "@/assets/jardin.jpg.asset.json";
import a18 from "@/assets/jardin-rose.jpg.asset.json";
import a19 from "@/assets/lotion.jpg.asset.json";
import a20 from "@/assets/gift.jpg.asset.json";
import { produtosCatalogo } from "@/lib/catalog-products";

export type Produto = {
  id: string;
  nome: string;
  marca: string;
  categoria: string;
  descricao: string;
  detalhes: string[];
  imagem: string;
  catalogoId?: string;
  pagina?: number;
};

type ProdutoSemMarca = Omit<Produto, "marca">;

export const categorias = [
  "Femininos",
  "Masculinos",
  "Para compartilhar",
  "Corpo & banho",
  "Presentes",
  "Casa",
  "Outros produtos",
] as const;

const produtosOui: ProdutoSemMarca[] = [
  { id: "madeleine", nome: "Madeleine 862", categoria: "Femininos", descricao: "Floriental gourmand com tuberosa, framboesa e baunilha.", detalhes: ["Eau de parfum · 75 ml", "Código 82061"], imagem: a0.url },
  { id: "pistacherie", nome: "Madeleine 862 La Pistacherie", categoria: "Femininos", descricao: "Pistache, tuberosa e baunilha em uma fragrância floriental gourmand.", detalhes: ["Eau de parfum · 75 ml", "Código 57965"], imagem: a1.url },
  { id: "chocolatine", nome: "Madeleine 862 La Chocolatine", categoria: "Femininos", descricao: "A cremosidade das flores brancas encontra o calor do chocolate.", detalhes: ["Eau de parfum · 75 ml", "Edição limitada · Código 95830"], imagem: a2.url },
  { id: "scapin", nome: "Scapin 245", categoria: "Femininos", descricao: "Um brinde às mulheres empoderadas.", detalhes: ["Eau de parfum · 75 ml", "Código 85826"], imagem: a3.url },
  { id: "scapin-intense", nome: "Scapin 245 Intense", categoria: "Femininos", descricao: "Celebre a vida na melhor companhia: você.", detalhes: ["Eau de parfum · 75 ml", "Código 51783"], imagem: a4.url },
  { id: "amour", nome: "L’Amour-Esse 142", categoria: "Femininos", descricao: "Abra-se para o romance com uma assinatura O.U.i.", detalhes: ["Eau de parfum · 75 ml", "Coleção O.U.i Paris"], imagem: a5.url },
  { id: "villette", nome: "La Villette 470", categoria: "Femininos", descricao: "A fragrância dos momentos especiais.", detalhes: ["Eau de parfum · 75 ml", "Coleção O.U.i Paris"], imagem: a6.url },
  { id: "mon-amie", nome: "Mon Amie 037", categoria: "Femininos", descricao: "A cumplicidade da sua melhor amiga traduzida em fragrância.", detalhes: ["Eau de parfum · 75 ml", "Coleção O.U.i Paris"], imagem: a7.url },
  { id: "paradis", nome: "Paradis Rouge", categoria: "Femininos", descricao: "A grandiosidade está ao seu alcance.", detalhes: ["Eau de parfum · 75 ml", "Coleção O.U.i Paris"], imagem: a8.url },
  { id: "elegance", nome: "Élégance Royale 115", categoria: "Femininos", descricao: "A elegância de celebrar todos os momentos do seu jeito.", detalhes: ["Eau de parfum · 75 ml", "Coleção O.U.i Paris"], imagem: a9.url },
  { id: "desir", nome: "Désir Parisien 750", categoria: "Para compartilhar", descricao: "A intensidade de uma noite em Paris, nas versões Pour Femme e Pour Homme.", detalhes: ["Eau de parfum · 75 ml", "Escolha a versão ao fazer seu pedido"], imagem: a10.url },
  { id: "iconique", nome: "Iconique 001", categoria: "Masculinos", descricao: "Revele sua essência inigualável.", detalhes: ["Eau de parfum · 75 ml", "Código 82064"], imagem: a11.url },
  { id: "iconique-intense", nome: "Iconique 001 Intense", categoria: "Masculinos", descricao: "Deixe a noite revelar sua essência.", detalhes: ["Eau de parfum · 75 ml", "Código 51991"], imagem: a12.url },
  { id: "flaneur", nome: "Le Flâneur 020", categoria: "Masculinos", descricao: "Sinta o frescor e viva cada segundo com liberdade.", detalhes: ["Eau de parfum · 75 ml", "Código 56488"], imagem: a13.url },
  { id: "charmeur", nome: "Le Charmeur 250", categoria: "Masculinos", descricao: "Charme é essência. Descubra a fragrância O.U.i.", detalhes: ["Eau de parfum · 75 ml", "Coleção O.U.i Paris"], imagem: a14.url },
  { id: "hotel", nome: "Hôtel de Ville 193", categoria: "Masculinos", descricao: "Um convite à leveza do dia a dia.", detalhes: ["Eau de parfum · 75 ml", "Código 94704"], imagem: a15.url },
  { id: "experience", nome: "L’Expérience 706", categoria: "Masculinos", descricao: "Saia do automático com novas experiências.", detalhes: ["Eau de parfum · 75 ml", "Coleção O.U.i Paris"], imagem: a16.url },
  { id: "jardin", nome: "Jardin de Grasse", categoria: "Para compartilhar", descricao: "Aproveite um momento só seu.", detalhes: ["Eau de parfum · 100 ml", "Código 51787"], imagem: a17.url },
  { id: "jardin-rose", nome: "Jardin de Grasse Rose", categoria: "Para compartilhar", descricao: "Deixe a irreverência te surpreender.", detalhes: ["Eau de parfum · 100 ml", "Código 51782"], imagem: a18.url },
  { id: "lotion", nome: "Madeleine 862 Loção Corporal", categoria: "Corpo & banho", descricao: "Loção hidratante desodorante corporal de textura leve e rápida absorção.", detalhes: ["400 ml", "Código 83823"], imagem: a19.url },
  { id: "gift", nome: "Presente Iconique 001", categoria: "Presentes", descricao: "Uma seleção O.U.i para presentear com uma experiência de afeto.", detalhes: ["Eau de parfum · 30 ml", "Consulte a composição no catálogo · Código 97988"], imagem: a20.url },
];

export const produtos: Produto[] = [
  ...produtosCatalogo.slice(0, 4),
  ...produtosOui.map((produto) => ({ ...produto, marca: "O.U.i Paris" })),
  ...produtosCatalogo.slice(4),
];

/** Marcas presentes no catálogo, na ordem em que aparecem nos produtos. */
export const marcas: string[] = Array.from(new Set(produtos.map((produto) => produto.marca)));
