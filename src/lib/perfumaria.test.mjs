import { test, expect } from 'bun:test';
import { agatConfig, whatsappLink } from './agat-config.ts';
import { produtos, categorias } from './products.ts';
import { montarMensagemPedido } from './whatsapp-order.ts';
test('a loja é Eduardo e Borges', () => { expect(agatConfig.nome).toBe('Eduardo e Borges'); });
test('não usa os telefones antigos nem inventa o novo contato', () => { expect(agatConfig.telefones).toEqual([]); expect(agatConfig.whatsapp).toBe(''); expect(whatsappLink('Olá')).toBeNull(); });
test('o catálogo é de perfumaria e não possui preços', () => { expect(categorias).toEqual(['Femininos','Masculinos','Para compartilhar','Corpo & banho','Presentes']); expect(produtos.length).toBe(21); expect(produtos.every(p => !('preco' in p) && !('price' in p) && !JSON.stringify(p).includes('R$'))).toBe(true); });
test('pedido usa a marca e perfumes com quantidades, sem preços', () => { const mensagem=montarMensagemPedido([{id:'madeleine',qtd:2}]); expect(mensagem).toContain('Olá, Eduardo e Borges!'); expect(mensagem).toContain('Madeleine 862 (Femininos) — Quantidade: 2'); expect(mensagem).not.toContain('R$'); expect(mensagem).not.toContain('ÁGAT'); });
