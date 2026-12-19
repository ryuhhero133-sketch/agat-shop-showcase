/** Dados de contato da Eduardo e Borges; preencher somente com dados fornecidos pela loja. */
export const agatConfig = {
  nome: "Eduardo e Borges",
  slogan: "Perfumaria",
  descricao: "Fragrâncias que revelam a sua essência.",
  telefones: [] as string[],
  whatsapp: "5581988541712",
  endereco: "",
  instagram: "",
  horarios: [] as { dias: string; horario: string }[],
};
export function whatsappLink(mensagem: string): string | null {
  const numero = agatConfig.whatsapp.replace(/\D/g, "");
  if (!numero) return null;
  return `https://wa.me/${numero}?text=${encodeURIComponent(mensagem)}`;
}
