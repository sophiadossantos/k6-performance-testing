# Testes de Performance com k6

[![Testes de Performance](https://github.com/sophiadossantos/k6-performance-testing/actions/workflows/k6.yml/badge.svg)](https://github.com/sophiadossantos/k6-performance-testing/actions/workflows/k6.yml)

Testes de carga da API pública [JSONPlaceholder](https://jsonplaceholder.typicode.com) usando o [Grafana k6](https://k6.io).

## Pré-requisitos

- [Node.js](https://nodejs.org/) 22 ou superior
- [k6](https://grafana.com/docs/k6/latest/set-up/install-k6/)

## Como executar

```bash
npm install
npm run ci
```

O comando `ci` formata o código com Prettier, verifica a formatação e executa os testes de performance.

| Script            | O que faz                              |
| ----------------- | -------------------------------------- |
| `npm run format`  | Formata os arquivos com Prettier       |
| `npm run verify`  | Verifica se a formatação está correta  |
| `npm run test`    | Executa os testes do k6                |

## Relatórios

Depois da execução, os relatórios ficam em `src/output/`:

- `index.html`: resumo dos resultados
- `dashboard.html`: dashboard do k6 (gerado em execuções mais longas)
