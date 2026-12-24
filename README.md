# Contrasto AA

Confronta due colori, calcola il loro contrasto secondo le WCAG e propone la variante leggibile più vicina.

**Demo:** [contrasto-aa.vercel.app](https://contrasto-aa.vercel.app)

> **In costruzione.** Il progetto cresce un passo alla volta: le tappe e i concetti imparati sono nel [diario di apprendimento](docs/learning-log.md).

## Avvio in locale

Serve [Node.js](https://nodejs.org/) 20.19 o 22.12 e successive.

```bash
npm install
npm run dev
```

## Comandi

| Comando | A cosa serve |
| --- | --- |
| `npm run dev` | avvia il server di sviluppo, che aggiorna la pagina a ogni salvataggio |
| `npm run typecheck` | controlla i tipi TypeScript |
| `npm test` | esegue i test con Vitest e mostra il nome di ogni test |
| `npm run build` | controlla i tipi e crea in `dist/` la versione da pubblicare |
| `npm run preview` | mostra in locale la versione creata da `build` |

## Tecnologie

React 19, TypeScript 7 in modalità strict, Vite 8, test con Vitest. Demo pubblicata su Vercel: ogni push su `main` la aggiorna.
