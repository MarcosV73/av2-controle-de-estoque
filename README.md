# AV2 — Controle de Estoque

Projeto em JavaScript desenvolvido para praticar diagnóstico de erros, validação de dados e regras de controle de estoque. A interface permite verificar se um pedido pode ser atendido, calcular o saldo após uma venda e executar os 13 testes originais diretamente no navegador.

## Funcionalidades

- Verificação da disponibilidade de estoque para um pedido.
- Cálculo do saldo após a venda.
- Alertas para quantidade inválida, estoque insuficiente e estoque mínimo.
- Execução e exibição dos 13 testes das regras de negócio.
- Layout responsivo para computadores, tablets e celulares.

## Como visualizar a interface

É necessário ter o [Node.js](https://nodejs.org/) instalado. No terminal, dentro da pasta do projeto, execute:

```bash
node servidor-local.js
```

Depois, acesse [http://127.0.0.1:4173](http://127.0.0.1:4173) no navegador. O servidor usa apenas módulos nativos do Node.js e não instala dependências.

## Como executar os arquivos da atividade

```bash
node diagnostico.js
node estoque.js
```

`diagnostico.js` demonstra um erro de tipo de forma controlada. `estoque.js` executa os 13 testes das regras de estoque e mostra os resultados no terminal.

## Compatibilidade com o navegador

As funções originais `dadosValidos`, `podeAtenderPedido` e `estoqueAposVenda` mantêm a mesma lógica. A adaptação em `estoque.js` apenas:

- centraliza os 13 casos originais em uma lista reutilizável;
- retorna os dados de cada teste para preencher a tabela da interface;
- disponibiliza a mesma API para o navegador;
- mantém a execução automática dos testes quando o arquivo é chamado pelo Node.js.

Assim, as regras e os resultados esperados continuam definidos em um único arquivo, sem duplicação de lógica.

## Hospedagem estática

O projeto não possui etapa de build nem dependências externas. Para publicar no Vercel, basta utilizar a raiz do repositório como diretório do projeto; o arquivo `index.html` é o ponto de entrada estático.

## Repositório

[github.com/MarcosV73/av2-controle-de-estoque](https://github.com/MarcosV73/av2-controle-de-estoque)
