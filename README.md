# VaporOS — Portfólio de Cláudio Ramos

Portfólio profissional com interface de sistema operacional retrô (estética vaporwave), publicado em
**https://cjramos-shift.github.io/**.

> 🚧 Em construção. A especificação completa está em [`docs/ESPECIFICACAO-PORTFOLIO.md`](docs/ESPECIFICACAO-PORTFOLIO.md).

## Stack

React 19 · Vite 8 · JavaScript · CSS Modules · Vitest + Testing Library · ESLint · GitHub Actions + GitHub Pages

## Rodar localmente

Pré-requisito: **Node.js 24** (recomendado ≥ 24.15, exigido pelo `jsdom` dos testes).

```bash
npm ci          # instala as dependências exatas do package-lock.json
npm run dev     # servidor local em http://localhost:5173
npm run lint    # verificação de código e da regra de dependência entre pastas
npm test        # testes (inclui a verificação de contraste das cores)
npm run build   # gera o site em dist/
npm run preview # serve o build localmente
```

## Publicação

Cada `push` na branch `main` executa lint → testes → build e publica no GitHub Pages
(`.github/workflows/deploy.yml`). Se algum passo falhar, nada é publicado.

## Fontes

VT323 e Atkinson Hyperlegible, auto-hospedadas em `public/fonts/`, sob a SIL Open Font License 1.1
(licenças na mesma pasta).
