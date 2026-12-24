# Diario di apprendimento

Questo file raccoglie i concetti affrontati costruendo Contrasto AA. A ogni milestone si aggiungono spiegazioni brevi e un esercizio pratico; non è una trascrizione della chat.

## Percorso

Le tappe dalla creazione alla pubblicazione. Una tappa si spunta quando è verificata.

- [x] 1. Il progetto nasce con Vite, React e TypeScript
- [x] 2. Prima pubblicazione: repo su GitHub e demo su Vercel
- [ ] 3. Font del portfolio: il primo aggiornamento che Vercel ripubblica da solo (tre pacchetti, da approvare)
- [ ] 4. Funzioni tipizzate: dal codice esadecimale al rapporto di contrasto
- [ ] 5. Primi test con Vitest (nuova dipendenza, da approvare)
- [ ] 6. Input controllati: i due colori e l'esito AA
- [ ] 7. La variante leggibile più vicina, con i suoi test
- [ ] 8. Rifinitura e README: accessibilità, metadati, screenshot, cosa si è imparato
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

## Milestone 2 — Prima pubblicazione su GitHub e Vercel

- **"Pubblica su GitHub" di VS Code:** con un clic crea la repo con l'account collegato a VS Code, poi esegue `git init`, un primo commit, `git remote add origin` e il push. È comodo, ma fa alcune scelte da solo: la repo era nata privata e il commit si chiamava "first commit". Il push è fallito, quindi non è uscito niente; la repo, ancora vuota, è diventata pubblica con `gh repo edit --visibility public`.
- **Autore e credenziali sono due cose separate:** l'autore è un nome e un'email scritti dentro il commit (`user.name`, `user.email`); le credenziali decidono chi può caricare i file. Il primo commit aveva preso l'identità globale del Mac, non quella personale. `git config` senza `--global` scrive in `.git/config`: vale solo per questa repo e vince sulle impostazioni globali.
- **"Repository not found":** il push usava le credenziali salvate sul Mac, di un account che non vede la repo privata. A chi non ha accesso GitHub risponde "non trovata", non "accesso negato", per non rivelare che la repo esiste. Ora un *credential helper* locale chiede a `gh` il token dell'account personale al momento del push, senza salvarlo in un file.
- **`git commit --amend --reset-author`:** sostituisce l'ultimo commit con uno nuovo, qui con l'identità personale e un messaggio chiaro. Si usa solo prima del push: dopo, bisognerebbe riscrivere una cronologia già pubblica.
- **Pubblicazione automatica con Vercel:** a ogni push su `main` Vercel scarica il codice, esegue `npm install` e la build su computer Linux e mette online `dist/`. Per questo `package-lock.json` deve contenere anche le versioni Linux dei programmi. Con il preset Vite, se `package.json` ha uno script `build`, Vercel esegue quello, compreso `tsc -b`: con un errore di tipo la build fallisce e resta online la versione precedente. L'esito compare su GitHub, come spunta accanto al commit.
- **Stessa build in locale e online:** i file in `dist/assets/` hanno nel nome un'impronta del contenuto (*hash*), per esempio `index-Cf3LWsAr.js`. Nome uguale in locale e online significa contenuto uguale: online c'è esattamente la versione provata sul Mac.

### Da consolidare

Su GitHub apri la lista dei commit e clicca la spunta verde accanto a `f057106`, poi "Details". Nel log della build su Vercel cerca le righe di `tsc -b` e `vite build`: sono le stesse di `npm run build` sul Mac, con gli stessi nomi di file.
