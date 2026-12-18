# saucedemo-playwright

[![Playwright Tests](https://github.com/giduol/saucedemo-playwright/actions/workflows/playwright.yml/badge.svg)](https://github.com/giduol/saucedemo-playwright/actions/workflows/playwright.yml)

Testes end-to-end da [Sauce Demo](https://www.saucedemo.com), uma loja virtual de demonstração para praticar automação, com **Playwright** e **TypeScript**.

Os testes rodam todos os dias no GitHub Actions, em três navegadores. **[Veja o relatório da última execução](https://giduol.github.io/saucedemo-playwright/)**.

## O que é testado

| Área | Cenários |
|---|---|
| Login | usuário válido, usuário bloqueado e senha inválida |
| Compra | adicionar um produto ao carrinho, preencher os dados, conferir o item e o subtotal, finalizar o pedido e ver a confirmação |

Cada cenário roda no Chromium, no Firefox e no WebKit (o motor do Safari).

## Como rodar

Pré-requisito: Node.js 20 ou superior.

```bash
npm ci
npx playwright install
```

| Comando | O que faz |
|---|---|
| `npm test` | Roda todos os testes nos três navegadores |
| `npm run test:chromium` | Roda só no Chromium |
| `npm run test:headed` | Roda com o navegador visível |
| `npm run test:ui` | Abre a interface do Playwright |
| `npm run report` | Abre o relatório da última execução local |

Não é preciso configurar credenciais: os testes usam os usuários públicos que a própria Sauce Demo mostra na tela de login.

## Estrutura

```
pages/                  Page Objects: elementos e ações de cada tela
├── LoginPage.ts
├── InventoryPage.ts    lista de produtos
├── CartPage.ts
└── CheckoutPage.ts
tests/
├── login.spec.ts
└── checkout.spec.ts
playwright.config.ts    navegadores, relatórios e evidências
```

- **Page Objects:** os seletores ficam em `pages/`, e os testes descrevem só o comportamento. Se uma tela mudar, o ajuste é feito em um lugar.
- **Seletores estáveis:** quase todos usam o atributo `data-test`, que não depende de texto nem de estilo.
- **Etapas:** o teste de compra é dividido com `test.step`, então o relatório mostra em qual etapa uma falha aconteceu.

## Integração contínua

O workflow [`playwright.yml`](.github/workflows/playwright.yml) roda a cada push e pull request na `main`, todos os dias às 6h (horário de Brasília) e manualmente pela aba **Actions**.

1. Os testes rodam em paralelo, em um job por navegador.
2. Os resultados são reunidos em um único relatório HTML.
3. O relatório é publicado no GitHub Pages. Nos pull requests, ele fica disponível só como artifact da execução.

No GitHub Actions, um teste que falha é repetido até duas vezes.

## Evidências

- **Print da tela:** em todos os testes.
- **Vídeo:** só quando o teste falha.
- **Trace** (passo a passo navegável): na primeira repetição de um teste que falhou.
