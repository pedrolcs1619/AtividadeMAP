import { InvoiceGen } from '../Code/InvoiceGenerator.js';

describe('Exercício Avaliativo - InvoiceGenerator', () => {
    
    const clienteNormal = { 
        nome: 'Ana', 
        email: 'anaemail.com', 
        vip: false, 
        endereco: 'Rua 2' 
    };

    const clienteVip = { 
        nome: 'Pedro', 
        email: 'pedro@email.com', 
        vip: true, 
        endereco: 'Rua 1' 
    };


    test('Caminho feliz: deve gerar fatura com cálculos e formatação via Main()', () => {
        const ig = new InvoiceGen(clienteNormal);
        
        
        
        ig.add({ nome: 'Teclado', quantidade: 1, preco: 100, taxa: true }); 
        ig.add({ nome: 'Mouse', quantidade: 1, preco: 50, taxa: false });   
        
        const res = ig.Main();

        const nome_na_saida = 'Ana'
        const valor_total_esperado = '162.00' 
        
        expect(res).toContain(nome_na_saida); 
        expect(res).toContain(valor_total_esperado); 
    });


    test('Desconto VIP: deve verificar se o método aplica 10% de redução', () => {
        const ig = new InvoiceGen(clienteVip);
        
        const valor_d_entrada = 100;
        const valor_de_saida = 90; // 10% de desconto

        const valorComDesconto = ig.verifica_cliente_vip(valor_d_entrada);
        expect(valorComDesconto).toBe(valor_de_saida);
    });

    test('Erro: deve lançar erro se tentar gerar sem itens', () => {
        const ig = new InvoiceGen(clienteNormal);
        expect(() => ig.Main()).toThrow('sem itens');
    });

    test('Erro: deve lançar erro com email inválido (sem @)', () => {
        const ig = new InvoiceGen({ ...clienteNormal, email: 'emailinvalido' });
        ig.add({ nome: 'Item', quantidade: 1, preco: 10, taxa: false });
        expect(() => ig.Main()).toThrow('email inv');
    });

    test('Estrutura: deve conter as seções principais da fatura', () => {
        const ig = new InvoiceGen(clienteNormal);
        ig.add({ nome: 'Item', quantidade: 1, preco: 10, taxa: false });
        const res = ig.Main();
        
        expect(res).toContain('FATURA');
        expect(res).toContain('ITENS:');
        expect(res).toContain('Subtotal:');
    });
});