import catalogOui from "@/assets/catalogo-oui.pdf.asset.json";
import coverOui from "@/assets/chocolatine.jpg.asset.json";

export type Catalogo = {
  id: string;
  marca: string;
  titulo: string;
  ciclo: string;
  paginas?: number;
  capa: string;
  arquivo: string;
  download: string;
  descricao: string;
};

/** Catálogos originais disponibilizados pela loja. */
export const catalogos: Catalogo[] = [
  {
    id: "oui",
    marca: "O.U.i Paris",
    titulo: "O.U.i Paris",
    ciclo: "Coleção",
    capa: coverOui.url,
    arquivo: catalogOui.url,
    download: "catalogo-oui.pdf",
    descricao:
      "Explore as fragrâncias, os rituais de cuidado e as opções de presentes no catálogo completo O.U.i.",
  },
  {
    id: "avon",
    marca: "Avon",
    titulo: "Avon",
    ciclo: "Ciclo 19/2026",
    paginas: 174,
    capa: "/catalogos/capas/avon.jpg",
    arquivo: "/catalogos/avon-ciclo-19.pdf",
    download: "avon-ciclo-19.pdf",
    descricao: "Revista Avon com presentes, perfumaria, maquiagem e cuidados pessoais.",
  },
  {
    id: "natura",
    marca: "Natura",
    titulo: "Natura",
    ciclo: "Ciclo 19/2026",
    paginas: 183,
    capa: "/catalogos/capas/natura.jpg",
    arquivo: "/catalogos/natura-ciclo-19.pdf",
    download: "natura-ciclo-19.pdf",
    descricao: "Espaço Natura com presentes de Natal, perfumaria e cuidados para o corpo.",
  },
  {
    id: "boticario",
    marca: "O Boticário",
    titulo: "O Boticário",
    ciclo: "Ciclo 17",
    paginas: 199,
    capa: "/catalogos/capas/boticario.jpg",
    arquivo: "/catalogos/boticario-ciclo-17.pdf",
    download: "boticario-ciclo-17.pdf",
    descricao:
      "Catálogo O Boticário com presentes, perfumaria feminina e masculina e cuidados.",
  },
  {
    id: "eudora",
    marca: "Eudora",
    titulo: "Eudora",
    ciclo: "Ciclo 17",
    paginas: 112,
    capa: "/catalogos/capas/eudora.jpg",
    arquivo: "/catalogos/eudora-ciclo-17.pdf",
    download: "eudora-ciclo-17.pdf",
    descricao: "Catálogo Eudora com presentes de Natal, perfumaria, maquiagem e cuidados.",
  },
];
