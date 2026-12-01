(function () {
    "use strict";

    const controle = window.ControleEstoque;

    if (!controle) {
        throw new Error("As funções de controle de estoque não foram carregadas.");
    }

    const elementos = {
        formulario: document.querySelector("#pedido-form"),
        estoque: document.querySelector("#estoque"),
        pedido: document.querySelector("#pedido"),
        limpar: document.querySelector("#limpar"),
        resultadoCard: document.querySelector("#resultado-card"),
        resultadoTitulo: document.querySelector("#resultado-titulo"),
        resultadoDescricao: document.querySelector("#resultado-descricao"),
        resultadoAtendimento: document.querySelector("#resultado-atendimento"),
        resultadoSaldo: document.querySelector("#resultado-saldo"),
        executarTestes: document.querySelector("#executar-testes"),
        tabelaTestes: document.querySelector("#tabela-testes"),
        totalTestes: document.querySelector("#total-testes"),
        testesAprovados: document.querySelector("#testes-aprovados"),
        testesReprovados: document.querySelector("#testes-reprovados")
    };

    function obterNumero(campo) {
        return campo.value.trim() === "" ? Number.NaN : campo.valueAsNumber;
    }

    function formatarValor(valor) {
        if (Number.isNaN(valor)) {
            return "campo vazio";
        }
        return String(valor);
    }

    function atualizarResultado(status, titulo, descricao, atendimento, saldo) {
        elementos.resultadoCard.dataset.status = status;
        elementos.resultadoTitulo.textContent = titulo;
        elementos.resultadoDescricao.textContent = descricao;
        elementos.resultadoAtendimento.textContent = formatarValor(atendimento);
        elementos.resultadoSaldo.textContent = formatarValor(saldo);
    }

    function verificarPedido(evento) {
        evento.preventDefault();

        const estoque = obterNumero(elementos.estoque);
        const pedido = obterNumero(elementos.pedido);
        const atendimento = controle.podeAtenderPedido(estoque, pedido);
        const saldo = controle.estoqueAposVenda(estoque, pedido);
        const dadosInvalidos = atendimento === "Quantidade inválida";

        elementos.estoque.setAttribute("aria-invalid", String(!Number.isInteger(estoque) || estoque < 0));
        elementos.pedido.setAttribute("aria-invalid", String(!Number.isInteger(pedido) || pedido <= 0));

        if (dadosInvalidos) {
            atualizarResultado(
                "error",
                "Dados inválidos",
                "Revise os valores informados conforme as regras indicadas nos campos.",
                atendimento,
                saldo
            );
            return;
        }

        if (saldo === "Estoque insuficiente") {
            atualizarResultado(
                "error",
                "Pedido não atendido",
                "A quantidade solicitada é maior que o estoque disponível.",
                atendimento,
                saldo
            );
            return;
        }

        if (saldo === "Estoque mínimo atingido") {
            atualizarResultado(
                "warning",
                "Atenção ao estoque mínimo",
                "O pedido pode ser atendido, mas o saldo ficará abaixo de duas unidades.",
                atendimento,
                saldo
            );
            return;
        }

        atualizarResultado(
            "success",
            "Pedido aprovado",
            `A venda pode ser realizada e restarão ${saldo} unidade${saldo === 1 ? "" : "s"} em estoque.`,
            atendimento,
            saldo
        );
    }

    function limparCampos() {
        elementos.formulario.reset();
        elementos.estoque.removeAttribute("aria-invalid");
        elementos.pedido.removeAttribute("aria-invalid");
        atualizarResultado(
            "idle",
            "Aguardando verificação",
            "Preencha os dois campos para analisar o pedido.",
            "—",
            "—"
        );
        elementos.estoque.focus();
    }

    function criarCelula(rotulo, conteudo, classe) {
        const celula = document.createElement("td");
        celula.dataset.label = rotulo;
        if (classe) {
            celula.className = classe;
        }
        celula.textContent = conteudo;
        return celula;
    }

    function renderizarTestes() {
        const resultados = controle.executarTestes(false);
        const aprovados = resultados.filter((resultado) => resultado.passou).length;
        const reprovados = resultados.length - aprovados;
        const fragmento = document.createDocumentFragment();

        resultados.forEach((resultado) => {
            const linha = document.createElement("tr");
            const entrada = `${resultado.nome}(${JSON.stringify(resultado.estoque)}, ${JSON.stringify(resultado.pedido)})`;
            const status = document.createElement("span");
            const celulaStatus = document.createElement("td");

            linha.appendChild(criarCelula("Entrada", entrada, "test-input"));
            linha.appendChild(criarCelula("Esperado", formatarValor(resultado.esperado)));
            linha.appendChild(criarCelula("Obtido", formatarValor(resultado.obtido)));

            status.className = `status-pill ${resultado.passou ? "success" : "error"}`;
            status.textContent = resultado.passou ? "PASSOU" : "FALHOU";
            celulaStatus.dataset.label = "Status";
            celulaStatus.appendChild(status);
            linha.appendChild(celulaStatus);
            fragmento.appendChild(linha);
        });

        elementos.tabelaTestes.replaceChildren(fragmento);
        elementos.totalTestes.textContent = String(resultados.length);
        elementos.testesAprovados.textContent = String(aprovados);
        elementos.testesReprovados.textContent = String(reprovados);
    }

    elementos.formulario.addEventListener("submit", verificarPedido);
    elementos.limpar.addEventListener("click", limparCampos);
    elementos.executarTestes.addEventListener("click", renderizarTestes);
    elementos.estoque.addEventListener("input", () => elementos.estoque.removeAttribute("aria-invalid"));
    elementos.pedido.addEventListener("input", () => elementos.pedido.removeAttribute("aria-invalid"));
    elementos.totalTestes.textContent = String(controle.casosDeTeste.length);
}());
