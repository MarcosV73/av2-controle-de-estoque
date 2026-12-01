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
function testar(nome, funcao, estoque, pedido, esperado, registrarNoConsole = true) {
    const obtido = funcao(estoque, pedido);
    const passou = obtido === esperado;

    if (registrarNoConsole) {
        console.log(`${nome}(${JSON.stringify(estoque)}, ${JSON.stringify(pedido)})`);
        console.log("Esperado:", esperado);
        console.log("Obtido:", obtido);
        if (passou) {
            console.log("PASSOU");
        } else {
            console.log("FALHOU");
        }
        console.log("---");
    }

    return { nome, estoque, pedido, esperado, obtido, passou };
}

const casosDeTeste = Object.freeze([
    // Teste da nova regra, escrito antes de alterar a função.
    ["estoqueAposVenda", estoqueAposVenda, 5, 4, "Estoque mínimo atingido"],
    ["estoqueAposVenda", estoqueAposVenda, 5, 3, 2],
    ["estoqueAposVenda", estoqueAposVenda, 3, 4, "Estoque insuficiente"],

    // Repetição dos casos da primeira versão e testes de limites.
    ["podeAtenderPedido", podeAtenderPedido, 10, 4, true],
    ["podeAtenderPedido", podeAtenderPedido, 3, 4, false],
    ["podeAtenderPedido", podeAtenderPedido, "10", 4, "Quantidade inválida"],
    ["podeAtenderPedido", podeAtenderPedido, 5, 4, true],
    ["estoqueAposVenda", estoqueAposVenda, 10, 4, 6],
    ["estoqueAposVenda", estoqueAposVenda, 5, 0, "Quantidade inválida"],
    ["podeAtenderPedido", podeAtenderPedido, 0, 1, false],
    ["estoqueAposVenda", estoqueAposVenda, 5, 2.5, "Quantidade inválida"],
    ["podeAtenderPedido", podeAtenderPedido, -1, 1, "Quantidade inválida"],

    // Caso adicional sugerido pela IA: venda de todo o estoque (saldo zero).
    ["estoqueAposVenda", estoqueAposVenda, 2, 2, "Estoque mínimo atingido"]
]);

function executarTestes(registrarNoConsole = true) {
    return casosDeTeste.map(([nome, funcao, estoque, pedido, esperado]) =>
        testar(nome, funcao, estoque, pedido, esperado, registrarNoConsole)
    );
}

const controleEstoque = Object.freeze({
    dadosValidos,
    podeAtenderPedido,
    estoqueAposVenda,
    casosDeTeste,
    executarTestes
});

if (typeof window !== "undefined") {
    window.ControleEstoque = controleEstoque;
}

if (typeof module !== "undefined" && module.exports) {
    module.exports = controleEstoque;
    executarTestes();
}
