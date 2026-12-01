# AV2 — Controle de estoque

**Aluno:** Marcos Vinícius Damasceno Gonçalves

Registro da investigação, implementação, refatoração e testes da atividade, realizados com apoio do ChatGPT. As execuções iniciais foram realizadas em um ambiente com Node.js v22.16.0. Posteriormente, os arquivos finais foram executados e conferidos no meu computador, utilizando o terminal do VS Code, confirmando os resultados esperados.

## 1. Diagnóstico do erro inicial

O código inicial fornecido na atividade foi executado com `node diagnostico.js`:

```js
function exibirNumero(valor) {
    return valor.toFixed(0);
}

try {
    console.log(exibirNumero("5"));
} catch (erro) {
    // Execute o arquivo com o catch vazio.
}
```

A primeira execução não apresentou nenhuma saída (0 bytes) e terminou com código de saída 0. O `catch` vazio capturou a exceção sem exibir a mensagem nem lançar novamente o erro. O `console.log` externo não chegou a imprimir o resultado porque a função falhou antes de retornar.

Após inserir `console.error(erro)` no `catch`, o terminal apresentou o seguinte trecho da pilha de erro (caminho do ambiente omitido):

```text
TypeError: valor.toFixed is not a function
    at exibirNumero (.../diagnostico.js:2:18)
    at Object.<anonymous> (.../diagnostico.js:6:17)
```

A hipótese apresentada pelo ChatGPT foi que `"5"` é uma string e `toFixed()` é um método de números. Para conferir, foi inserido `console.log(typeof valor)` antes do `return` e executadas as chamadas com `"5"` e `5`, separadamente, protegidas por `try/catch`.

Resultado observado (trecho da saída, com a pilha completa omitida):

```text
string
TypeError: valor.toFixed is not a function
number
5
```

A comparação confirmou a hipótese: a entrada do tipo `string` gera a exceção, enquanto a entrada do tipo `number` funciona. O arquivo `diagnostico.js` entregue conserva a comparação e exibe a exceção intencionalmente.

## 2. Implementação da primeira versão

O estoque precisa ser um número inteiro maior ou igual a zero. O pedido precisa ser um número inteiro maior que zero. As duas funções inicialmente usavam a mesma condição dentro de um `if`:

```js
!Number.isInteger(estoque) || estoque < 0 || !Number.isInteger(pedido) || pedido <= 0
```

Se essa condição fosse verdadeira, a função retornava `"Quantidade inválida"`.

- `podeAtenderPedido`: retorna `pedido <= estoque` para entradas válidas.
- `estoqueAposVenda`: retorna `"Estoque insuficiente"` se o pedido superar o estoque; na primeira versão, retornava `estoque - pedido` nos demais casos.

Resultados reais dos seis testes iniciais, executados com `node estoque.js`:

| Entrada | Saída |
|---|---|
| `podeAtenderPedido(10, 4)` | true |
| `podeAtenderPedido(3, 4)` | false |
| `podeAtenderPedido("10", 4)` | Quantidade inválida |
| `estoqueAposVenda(10, 4)` | 6 |
| `estoqueAposVenda(3, 4)` | Estoque insuficiente |
| `estoqueAposVenda(5, 4)` | 1 |

## 3. Refatoração da validação

Para evitar repetir a condição de validação nas duas funções, ela foi extraída para a função auxiliar:

```js
function dadosValidos(estoque, pedido) {
    return Number.isInteger(estoque) && estoque >= 0 && Number.isInteger(pedido) && pedido > 0;
}
```

As duas funções passaram a usar `if (!dadosValidos(estoque, pedido))` para retornar `"Quantidade inválida"` quando necessário.

O mesmo conjunto de seis testes foi executado novamente. A comparação das duas saídas reais confirmou que elas eram idênticas:

```text
true
false
Quantidade inválida
6
Estoque insuficiente
1
```

A refatoração eliminou a repetição sem modificar o comportamento da primeira versão.

## 4. Nova regra: estoque mínimo

O teste da nova regra foi escrito e executado antes de modificar `estoqueAposVenda`. O resultado esperado para a venda de quatro unidades de um estoque de cinco já era `"Estoque mínimo atingido"`, mas a função ainda retornava `1`.

| Entrada | Esperado na nova regra | Obtido antes | Antes | Obtido depois | Depois |
|---|---|---|---|---|---|
| `estoqueAposVenda(5, 4)` | Estoque mínimo atingido | 1 | FALHOU | Estoque mínimo atingido | PASSOU |
| `estoqueAposVenda(5, 3)` | 2 | 2 | PASSOU | 2 | PASSOU |
| `estoqueAposVenda(3, 4)` | Estoque insuficiente | Estoque insuficiente | PASSOU | Estoque insuficiente | PASSOU |

Trecho real do terminal antes da alteração:

```text
estoqueAposVenda(5, 4)
Esperado: Estoque mínimo atingido
Obtido: 1
FALHOU
```

Depois de validar as entradas e verificar se havia estoque suficiente, foi acrescentada a condição `saldo < 2`:

```js
const saldo = estoque - pedido;
if (saldo < 2) {
    return "Estoque mínimo atingido";
}
return saldo;
```

Trecho real do terminal depois da alteração:

```text
estoqueAposVenda(5, 4)
Esperado: Estoque mínimo atingido
Obtido: Estoque mínimo atingido
PASSOU
```

A função `podeAtenderPedido` não foi alterada nesta etapa, pois ela verifica apenas a disponibilidade de unidades para o pedido. Assim, `podeAtenderPedido(5, 4)` continua retornando `true`.

## 5. Testes finais

Os testes utilizam comparação estrita (`===`) e mostram a chamada, o esperado, o obtido e o resultado. As saídas abaixo foram obtidas executando a versão final de `estoque.js`:

| Entrada | Esperado | Obtido | Resultado |
|---|---|---|---|
| `estoqueAposVenda(5, 4)` | Estoque mínimo atingido | Estoque mínimo atingido | PASSOU |
| `estoqueAposVenda(5, 3)` | 2 | 2 | PASSOU |
| `estoqueAposVenda(3, 4)` | Estoque insuficiente | Estoque insuficiente | PASSOU |
| `podeAtenderPedido(10, 4)` | true | true | PASSOU |
| `podeAtenderPedido(3, 4)` | false | false | PASSOU |
| `podeAtenderPedido("10", 4)` | Quantidade inválida | Quantidade inválida | PASSOU |
| `podeAtenderPedido(5, 4)` | true | true | PASSOU |
| `estoqueAposVenda(10, 4)` | 6 | 6 | PASSOU |
| `estoqueAposVenda(5, 0)` | Quantidade inválida | Quantidade inválida | PASSOU |
| `podeAtenderPedido(0, 1)` | false | false | PASSOU |
| `estoqueAposVenda(5, 2.5)` | Quantidade inválida | Quantidade inválida | PASSOU |
| `podeAtenderPedido(-1, 1)` | Quantidade inválida | Quantidade inválida | PASSOU |
| `estoqueAposVenda(2, 2)` | Estoque mínimo atingido | Estoque mínimo atingido | PASSOU |

Total: 13 testes passaram e nenhum falhou na versão final.

## 6. Sugestão da IA e evidência

Além da hipótese sobre o erro de tipo, o ChatGPT sugeriu testar a venda de todas as unidades disponíveis: `estoqueAposVenda(2, 2)`.

Cálculo do resultado esperado: as duas entradas são válidas e o pedido não supera o estoque. O saldo é `2 - 2 = 0`. Como zero é menor que dois, o retorno deve ser `"Estoque mínimo atingido"`, e não `"Estoque insuficiente"`.

Evidência real da execução:

```text
estoqueAposVenda(2, 2)
Esperado: Estoque mínimo atingido
Obtido: Estoque mínimo atingido
PASSOU
```

Esse caso confirmou a regra no limite de estoque zerado.

## 7. Validação final no computador do aluno

Em 01/12/2026, executei os arquivos diagnostico.js e estoque.js no terminal do VS Code.

A execução confirmou:

- A identificação do erro proposital relacionado ao método toFixed().
- A diferença de comportamento entre string e number.
- A validação correta das quantidades.
- O funcionamento da regra de estoque mínimo.
- A aprovação dos 13 testes finais, sem falhas.

Os resultados confirmaram o funcionamento esperado do programa.