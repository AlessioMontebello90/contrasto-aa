# Contrasto AA

Confronta due colori, calcola il loro contrasto secondo le WCAG 2.2 e propone la variante leggibile più vicina.

**Demo:** [contrasto-aa.vercel.app](https://contrasto-aa.vercel.app)

![Contrasto AA con testo #d65a8a su sfondo #fffdf8: il rapporto è 3,63:1, il testo normale non supera AA e quello grande sì. Sotto, la variante più scura #bd4f7a arriva a 4,52:1, con il pulsante «Usa questa variante».](docs/screenshot.webp)

## Cosa fa

- Accetta i codici esadecimali nelle forme `#10122c`, `10122C` e `#fff`, e segnala subito quelli non validi.
- Mostra un'anteprima con testo grande e normale e il rapporto di contrasto, da 1:1 a 21:1.
- Dice se la coppia supera il livello AA per il testo normale (almeno 4,5:1) e per il testo grande (almeno 3:1). Il rapporto è troncato, mai arrotondato: 4,499 non supera 4,5.
- Se il testo normale non basta, propone lo stesso colore più scuro o più chiaro che supera la soglia e lo applica con un clic.

## Accessibilità

- Ogni campo ha la sua etichetta. Un codice non valido è segnalato da un messaggio collegato al campo (`aria-invalid`, `aria-describedby`) e dal bordo tratteggiato.
- Il risultato sta in una regione `role="status"`: gli screen reader lo leggono quando cambia.
- Gli esiti sono scritti a parole, non affidati solo al colore.
- Tutto si usa da tastiera, con il focus visibile. Dopo «Usa questa variante» il focus torna sul campo modificato.
- Il layout regge da 320px e con la spaziatura del testo aumentata (WCAG 1.4.12). Con «riduci movimento» i pulsanti non si spostano.
- Controllato con axe-core 4.14: nessun problema, a parte il testo dell'anteprima quando i colori scelti non bastano, che è proprio ciò che l'anteprima deve mostrare.

## Schermate

**Su sfondo scuro** la variante proposta è più chiara:

![Testo #6a6a6a su sfondo #10122c: il rapporto è 3,39:1, il testo normale non supera AA e quello grande sì. La variante proposta è più chiara, #7e7e7e, e arriva a 4,51:1.](docs/screenshots/sfondo-scuro.webp)

**Un codice non valido** viene segnalato accanto al campo:

![Il codice #12 non è valido: il campo ha il bordo tratteggiato e sotto compare il messaggio d'errore. Campione e anteprima sono a righe e il risultato chiede due codici validi.](docs/screenshots/codice-non-valido.webp)

**Da telefono**, a 390px di larghezza:

<img src="docs/screenshots/telefono.webp" width="320" alt="La pagina intera su un telefono: titolo, i due campi con #d65a8a su #fffdf8, l'anteprima, il rapporto 3,63:1 con gli esiti e la variante #bd4f7a con il pulsante «Usa questa variante».">

## Cosa ho imparato

- **Funzioni pure e tipizzate:** in [`src/contrast.ts`](src/contrast.ts) la formula delle WCAG è separata dall'interfaccia, e il tipo `Rgb | null` obbliga a gestire i codici non validi.
- **Test con Vitest:** [`src/contrast.test.ts`](src/contrast.test.ts) contiene 25 test, verificati anche rompendo il codice apposta per controllare che fallissero.
- **Stato e input controllati:** in [`src/App.tsx`](src/App.tsx) e [`src/ColorField.tsx`](src/ColorField.tsx) ci sono `useState`, gli eventi `onChange` e valori derivati al posto di stati duplicati.
- **Ricerca binaria:** `closestReadable` trova in 20 dimezzamenti il passo più piccolo verso il nero o verso il bianco che supera la soglia.
- **Accessibilità:** etichette, messaggi d'errore collegati, una regione `role="status"` e il focus gestito con un ref.
- **Pubblicazione:** repo su GitHub e deploy automatico su Vercel; prima di andare online ogni versione passa dal controllo dei tipi e dalla build.

Il percorso completo, tappa per tappa, è nel [diario di apprendimento](docs/learning-log.md).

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

React 19, TypeScript 7 in modalità strict, Vite 8, Vitest 5. Font Bricolage Grotesque, DM Sans e Space Mono, ospitati con Fontsource. Demo pubblicata su Vercel: ogni push su `main` la aggiorna.
