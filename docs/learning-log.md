# Diario di apprendimento

Questo file raccoglie i concetti affrontati costruendo Contrasto AA. A ogni milestone si aggiungono spiegazioni brevi e un esercizio pratico; non è una trascrizione della chat.

## Percorso

Le tappe dalla creazione alla pubblicazione. Una tappa si spunta quando è verificata.

- [x] 1. Il progetto nasce con Vite, React e TypeScript
- [ ] 2. Prima pubblicazione: repo su GitHub e demo su Vercel
- [ ] 3. Font del portfolio: il primo aggiornamento che Vercel ripubblica da solo (tre pacchetti, da approvare)
- [ ] 4. Funzioni tipizzate: dal codice esadecimale al rapporto di contrasto
- [ ] 5. Primi test con Vitest (nuova dipendenza, da approvare)
- [ ] 6. Input controllati: i due colori e l'esito AA
- [ ] 7. La variante leggibile più vicina, con i suoi test
- [ ] 8. Rifinitura e README: accessibilità, metadati, screenshot, link alla demo
- [ ] 9. Nel portfolio: la scheda del progetto nella sezione Progetti

## Milestone 1 — Il progetto nasce con Vite

- **Template ufficiale:** il progetto è nato con `npm create vite@latest contrasto-aa -- --template react-ts` (create-vite 9.4.2: React 19, TypeScript 7, Vite 8). Poi è stato ripulito: via la pagina demo, le immagini di esempio e il linter Oxlint, per restare essenziale come il portfolio.
- **Il percorso di avvio:** il browser apre `index.html`, che carica `src/main.tsx` con `<script type="module">`. `main.tsx` cerca l'elemento `#root` e ci disegna dentro il componente `App` di `src/App.tsx`. Durante lo sviluppo Vite traduce al volo TypeScript e JSX in JavaScript; con `npm run build` lo fa una volta sola e scrive il risultato in `dist/`.
- **Script di `package.json`:** `npm run <nome>` esegue il comando scritto in `"scripts"`. `build` è `tsc -b && vite build`: `&&` lancia il secondo comando solo se il primo riesce, quindi con un errore di tipo la build si ferma. Vale anche su Vercel: una versione con errori di tipo non viene pubblicata.
- **Due ambienti, tre tsconfig:** il codice in `src/` gira nel browser (`tsconfig.app.json`, con i tipi del DOM); `vite.config.ts` gira in Node (`tsconfig.node.json`, con i tipi di Node). `tsconfig.json` li collega e `tsc -b` li controlla entrambi, con `"strict": true` scritto in modo esplicito.
- **Controllo di `null` al posto di `!`:** `document.getElementById("root")` restituisce l'elemento oppure `null`. Il template scriveva `!` ("fidati, c'è"); qui un `if` lancia un errore chiaro se l'elemento manca. Dopo il controllo TypeScript sa che `rootElement` non è più `null`: si chiama *narrowing*, restringimento del tipo.
- **Token del portfolio:** `src/index.css` riparte dai token `:root` del portfolio (carta, inchiostro, colori pop, bordi, ombre). I font per ora sono quelli di sistema: Bricolage Grotesque, DM Sans e Space Mono richiedono tre pacchetti, previsti nella tappa 3. La favicon `AA` segue lo stile di quella del portfolio.
- **Cosa resta fuori da git:** `.gitignore` esclude `node_modules/` (si ricrea con `npm install`), `dist/` (si ricrea con `npm run build`) e i file locali di graphify.

### Da consolidare

Con `npm run dev` attivo, cambia in `src/App.tsx` il testo del paragrafo `lead` e salva: la pagina si aggiorna da sola, senza ricaricare. Poi in `src/main.tsx` cambia `"root"` in `"radice"`: la pagina resta bianca e nella console del browser compare l'errore scritto nell'`if`. Rimetti `"root"`.
