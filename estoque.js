function dadosValidos(estoque, pedido) {
    return Number.isInteger(estoque) && estoque >= 0 && Number.isInteger(pedido) && pedido > 0;
}

function podeAtenderPedido(estoque, pedido) {
    if (!dadosValidos(estoque, pedido)) {
        return "Quantidade inválida";
    }
    return pedido <= estoque;
}

function estoqueAposVenda(estoque, pedido) {
    if (!dadosValidos(estoque, pedido)) {
        return "Quantidade inválida";
    }
    if (pedido > estoque) {
        return "Estoque insuficiente";
    }
    const saldo = estoque - pedido;
    if (saldo < 2) {
        return "Estoque mínimo atingido";
    }
    return saldo;
}

// Testes com comparação estrita, adaptados do modelo da atividade.
function testar(nome, funcao, estoque, pedido, esperado) {
    const obtido = funcao(estoque, pedido);
    console.log(`${nome}(${JSON.stringify(estoque)}, ${JSON.stringify(pedido)})`);
    console.log("Esperado:", esperado);
    console.log("Obtido:", obtido);
    if (obtido === esperado) {
        console.log("PASSOU");
    } else {
        console.log("FALHOU");
    }
    console.log("---");
}

// Teste da nova regra, escrito antes de alterar a função.
testar("estoqueAposVenda", estoqueAposVenda, 5, 4, "Estoque mínimo atingido");
testar("estoqueAposVenda", estoqueAposVenda, 5, 3, 2);
testar("estoqueAposVenda", estoqueAposVenda, 3, 4, "Estoque insuficiente");

// Repetição dos casos da primeira versão e testes de limites.
testar("podeAtenderPedido", podeAtenderPedido, 10, 4, true);
testar("podeAtenderPedido", podeAtenderPedido, 3, 4, false);
testar("podeAtenderPedido", podeAtenderPedido, "10", 4, "Quantidade inválida");
testar("podeAtenderPedido", podeAtenderPedido, 5, 4, true);
testar("estoqueAposVenda", estoqueAposVenda, 10, 4, 6);
testar("estoqueAposVenda", estoqueAposVenda, 5, 0, "Quantidade inválida");
testar("podeAtenderPedido", podeAtenderPedido, 0, 1, false);
testar("estoqueAposVenda", estoqueAposVenda, 5, 2.5, "Quantidade inválida");
testar("podeAtenderPedido", podeAtenderPedido, -1, 1, "Quantidade inválida");

// Caso adicional sugerido pela IA: venda de todo o estoque (saldo zero).
testar("estoqueAposVenda", estoqueAposVenda, 2, 2, "Estoque mínimo atingido");
