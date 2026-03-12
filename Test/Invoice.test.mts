import assert from 'node:assert';
// O '../' serve para sair da pasta 'Teste' e o 'Code/' para entrar na pasta do código
import { InvoiceGen } from '../Code/InvoiceGenerator';

function executarTestes() {
    console.log("🧪 Iniciando testes dentro da pasta Teste/...");

    // 1. Criar os dados de teste (Mock)
    const clienteMock = { 
        nome: "João Silva", 
        email: "joao@email.com", 
        vip: true, 
        endereco: "Rua das Flores, 123" 
    };

    const fatura = new InvoiceGen(clienteMock);

    // --- TESTE 1: Verificar se o desconto VIP de 10% está correto ---
    // Se o valor é 100 e é VIP, deve retornar 90
    const valorVip = fatura.verifica_cliente_vip(100);
    assert.strictEqual(valorVip, 90, "❌ Erro: O desconto VIP deveria ser de 10% (100 -> 90)");
    console.log("✅ Teste VIP: OK");

    // --- TESTE 2: Verificar validação de e-mail ---
    // Não deve disparar erro com e-mail válido
    assert.doesNotThrow(() => fatura.validaco_email(), "❌ Erro: E-mail válido foi rejeitado");
    console.log("✅ Teste E-mail: OK");

    // --- TESTE 3: Verificar erro de itens vazios ---
    // Deve disparar o erro 'sem itens' pois ainda não demos fatura.add()
    assert.throws(
        () => fatura.verifica_existencia_itens(), 
        /sem itens/, 
        "❌ Erro: Deveria ter avisado que não há itens"
    );
    console.log("✅ Teste Validação de Itens: OK");

    console.log("\n🎉 Parabéns! Todos os testes passaram.");
}

// Rodar a função de teste
try {
    executarTestes();
} catch (error: any) {
    console.error("\nFAIL: Ocorreu um erro durante os testes:");
    console.error(error.message);
    process.exit(1); // Avisa ao terminal que o teste falhou
}