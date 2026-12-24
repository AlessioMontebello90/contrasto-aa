# Istruzioni del progetto Contrasto AA

## Obiettivo

Contrasto AA è un piccolo strumento web: confronta due colori, calcola il loro contrasto secondo le WCAG e propone la variante leggibile più vicina. È anche un progetto di apprendimento: Alessio Montebello lo costruisce un passo alla volta per imparare input controllati, funzioni tipizzate e i primi test. Quando sarà online entrerà nella sezione Progetti del suo portfolio.

## Come insegnare mentre si sviluppa

- Comunica in italiano, con un tono semplice e rispettoso; non dare per scontati i concetti frontend.
- Procedi per passaggi piccoli. Prima di un cambiamento sostanziale, spiega in poche righe cosa si farà e perché.
- Introduci al massimo uno o due concetti nuovi alla volta e collegali ai file concreti del progetto.
- Quando usi React, spiega componenti, JSX, props, stato ed eventi nel punto in cui servono.
- Quando usi TypeScript, spiega i tipi introdotti e il problema che prevengono; preferisci tipi semplici e specifici.
- Quando scrivi un test, spiega cosa verifica, con quale esempio concreto e perché il risultato atteso è proprio quello.
- Dopo ogni milestone, riassumi cosa è cambiato, cosa si è imparato e come verificarlo. Proponi un esercizio breve quando è utile, senza bloccare il lavoro.
- Non sostituire codice funzionante con una soluzione più complessa solo per introdurre una nuova libreria o pattern.

## Stack e architettura

- React, TypeScript in modalità strict e Vite, come il portfolio. È una pagina unica (`index.html` → `src/main.tsx` → `src/App.tsx`) senza backend: i calcoli avvengono nel browser.
- La logica dei colori (lettura del codice esadecimale, luminanza, rapporto di contrasto, variante più vicina) va in funzioni pure e tipizzate, separate dai componenti, così si può testare da sola.
- Stile neo-brutalista del portfolio: riusa i token in `:root` di `src/index.css` (carta, inchiostro, rosa/oro/azzurro, bordi, ombre piene, `--radius`) e gli stessi font, ospitati in locale con Fontsource e importati in `src/main.tsx` (Bricolage Grotesque per i titoli, DM Sans per i testi, Space Mono per le etichette). I colori pop sono solo sfondi con testo `--color-ink` sopra; verifica il contrasto (WCAG AA) quando abbini testo e sfondo.
- Accessibilità WCAG 2.2 AA: ogni campo ha la sua etichetta, l'esito non si capisce solo dal colore, navigazione da tastiera con focus visibile, un solo `h1`, layout leggibile da 320px, `prefers-reduced-motion` rispettato.
- Non aggiungere dipendenze senza una motivazione concreta e senza parlarne prima.
- Non inventare contenuti, risultati o immagini: chiedi ad Alessio ciò che manca. Niente dati o nomi di clienti e datori di lavoro.

## Verifica

- `npm run typecheck` controlla i tipi TypeScript.
- `npm test` esegue i test con Vitest; i file `*.test.ts` stanno accanto al codice che verificano.
- `npm run build` controlla i tipi e crea la build di produzione in `dist/`.
- Per l'anteprima locale usa `npm run dev`; controlla la pagina a 320px e su desktop.
- A fine tappa e prima del push: `npm run typecheck`, `npm test` e `npm run build`.

## Pubblicazione

- Repo pubblica `AlessioMontebello90/contrasto-aa` sull'account GitHub personale. Demo su Vercel (piano Hobby, gratuito): ogni push su `main` ripubblica il sito.
- Ritmo scelto da Alessio: si sviluppa in locale, con un commit a fine tappa e nessun push. Il push si fa una sola volta, alla tappa 8, a progetto finito e verificato; poi la scheda nel portfolio e si passa al progetto successivo. Fino ad allora online resta la pagina "In costruzione".
- Nel terminale l'account `gh` attivo non è quello personale: identità e credenziali dell'account personale sono impostate nella configurazione locale di questa repo.
- Modifiche alla configurazione di git, commit e push li fa Alessio, oppure si fanno solo su sua richiesta esplicita.

## Memoria del progetto

Leggi `docs/learning-log.md` quando riprendi il lavoro. Aggiornalo dopo una milestone con concetti spiegati, decisioni e il prossimo piccolo argomento da affrontare. È una memoria scritta del progetto, non un addestramento automatico del modello.
