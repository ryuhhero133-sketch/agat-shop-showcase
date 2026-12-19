import { agatConfig } from "./agat-config";
import { produtos } from "./products";

/** Monta a mensagem do pedido (sem preços) a partir do carrinho. */
export function montarMensagemPedido(itens: { id: string; qtd: number }[]) {
  const linhas = itens.map((item, i) => {
    const p = produtos.find((prod) => prod.id === item.id);
    const nome = p ? `${p.nome} (${p.marca} • ${p.categoria})` : item.id;
    const codigo = p?.detalhes.find((d) => /^Código\s/i.test(d));
    return `${i + 1}. ${nome} — Quantidade: ${item.qtd}${codigo ? ` • ${codigo}` : ""}`;
  });

  return [
    `Olá, ${agatConfig.nome}! Gostaria de fazer um pedido:`,
    "",
    ...linhas,
    "",
    "Aguardo o retorno com as informações. Obrigado!",
  ].join("\n");
}
