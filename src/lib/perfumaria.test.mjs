import { test, expect } from 'bun:test';
import { agatConfig, whatsappLink } from './agat-config.ts';
import { produtos, categorias, marcas } from './products.ts';
import { montarMensagemPedido } from './whatsapp-order.ts';

test('a loja é Eduardo e Borges', () => {
  expect(agatConfig.nome).toBe('Eduardo e Borges');
});

test('não usa os telefones antigos nem inventa o novo contato', () => {
  expect(agatConfig.telefones).toEqual([]);
  expect(whatsappLink('Olá')).toBe('https://wa.me/5581988541712?text=Ol%C3%A1');
});

test('o catálogo possui perfumes e produtos de todas as marcas, sem preços', () => {
  expect(categorias).toEqual([
    'Femininos',
    'Masculinos',
    'Para compartilhar',
    'Corpo & banho',
    'Presentes',
    'Casa',
    'Outros produtos',
  ]);
  expect(produtos.length).toBeGreaterThanOrEqual(300);
  expect(new Set(marcas)).toEqual(new Set(['O.U.i Paris', 'Avon', 'Natura', 'O Boticário', 'Eudora']));
  expect(produtos.every((p) => !('preco' in p) && !('price' in p) && !JSON.stringify(p).includes('R$'))).toBe(true);
  expect(produtos.every((p) => p.nome && p.marca && p.categoria && p.descricao && p.detalhes.length > 0 && p.imagem)).toBe(true);
  expect(new Set(produtos.map((p) => p.id)).size).toBe(produtos.length);
});

test('pedido usa a marca e os produtos com quantidades, sem preços', () => {
  const mensagem = montarMensagemPedido([{ id: 'madeleine', qtd: 2 }]);
  expect(mensagem).toContain('Olá, Eduardo e Borges!');
  expect(mensagem).toContain('Madeleine 862 (O.U.i Paris • Femininos) — Quantidade: 2');
  expect(mensagem).not.toContain('R$');
  expect(mensagem).not.toContain('AGAT');
});
