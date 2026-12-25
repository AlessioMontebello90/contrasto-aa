# Diario di apprendimento

Questo file raccoglie i concetti affrontati costruendo Contrasto AA. A ogni milestone si aggiungono spiegazioni brevi e un esercizio pratico; non è una trascrizione della chat.

## Percorso

Le tappe dalla creazione alla pubblicazione. Una tappa si spunta quando è verificata. Si sviluppa in locale con un commit a fine tappa; il push si fa una sola volta, alla tappa 8.

- [x] 1. Il progetto nasce con Vite, React e TypeScript
- [x] 2. Prima pubblicazione: repo su GitHub e demo su Vercel
- [x] 3. Font del portfolio, ospitati insieme al sito
- [x] 4. Funzioni tipizzate: dal codice esadecimale al rapporto di contrasto
- [x] 5. Primi test con Vitest
- [x] 6. Input controllati: i due colori e l'esito AA
- [x] 7. La variante leggibile più vicina, con i suoi test
- [x] 8. Rifinitura e pubblicazione: accessibilità, metadati, README con screenshot e cosa si è imparato, poi il push finale
- [x] 9. Nel portfolio: la scheda del progetto nella sezione Progetti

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

## Milestone 3 — I font del portfolio

- **Una dipendenza con un motivo:** i tre font danno a Contrasto AA l'identità del portfolio: Bricolage Grotesque per i titoli, DM Sans per i testi, Space Mono per le etichette. Sono pacchetti di Fontsource con licenza libera (OFL): contengono solo i file dei font e un CSS con le regole `@font-face`, senza altre dipendenze.
- **`dependencies` e `devDependencies`:** i font finiscono nel sito pubblicato, quindi stanno in `dependencies`, insieme a React. In `devDependencies` ci sono gli strumenti che servono solo a costruirlo, come TypeScript e Vite.
- **Importare un CSS da JavaScript:** in `src/main.tsx` una riga come `import "@fontsource-variable/dm-sans";` non porta variabili: dice a Vite di includere quel CSS. Nella build Vite copia i file `.woff2` in `dist/assets/` con un nome con hash, e il browser li scarica dallo stesso indirizzo del sito, senza servizi esterni come Google Fonts.
- **Font variabili:** un solo file contiene tutti gli spessori, su un asse chiamato `wght`. Bricolage ha anche l'asse `opsz`, la dimensione ottica: importando `opsz.css` i titoli grandi prendono un disegno più deciso. Space Mono non è variabile, quindi importiamo solo lo spessore 700, l'unico usato.
- **Gruppi di caratteri (`unicode-range`):** ogni font è diviso in gruppi (latino, latino esteso, vietnamita). La build contiene 11 file, ma il browser ne scarica solo 3, quelli latini (circa 129 kB), perché la pagina usa solo quei caratteri.
- **Nomi che coincidono e font di riserva:** il CSS di Fontsource dichiara per esempio `font-family: "DM Sans Variable"`, lo stesso nome del token `--font-body`. Con un nome diverso il browser userebbe in silenzio il font di riserva scritto dopo nel token, come `system-ui`. Lo usa anche per un istante mentre il font si scarica (`font-display: swap`), così il testo non resta mai invisibile.

### Da consolidare

Con `npm run dev` attivo apri gli strumenti per sviluppatori del browser. In Network, con il filtro "Font", ricarica la pagina: compaiono solo i tre file `latin`. Poi in Elements seleziona il titolo e, nella scheda Computed, scorri fino a "Rendered Fonts": c'è Bricolage Grotesque. Infine in `src/index.css` cambia `"DM Sans Variable"` in `"DM Sans Variabile"` dentro `--font-body`: il testo passa al font di sistema senza nessun errore. Rimetti il nome giusto.

## Milestone 4 — Funzioni tipizzate per il contrasto

- **Logica separata dalla pagina:** `src/contrast.ts` non sa niente di React né della pagina: riceve valori e restituisce valori. Sono *funzioni pure*: con gli stessi dati in ingresso danno sempre lo stesso risultato e non cambiano niente fuori da sé. Per questo si possono provare da sole (tappa 5) e usare nella pagina (tappa 6). Finché nessun file le importa, Vite non le mette nella build.
- **Tipo oggetto:** `type Rgb = { r: number; g: number; b: number }` descrive la forma di un colore. Un oggetto senza `b`, o con `b: "44"`, viene segnalato da TypeScript prima ancora di eseguire il codice.
- **`Rgb | null`:** `parseHex` restituisce un colore oppure `null` se il codice non è valido, come `"blu"` o `"#12345"`. TypeScript non accetta il risultato in `contrastRatio` finché un `if` non esclude `null` (errore TS2345): è il *narrowing* della Milestone 1. Così un codice sbagliato non diventa mai un calcolo sbagliato.
- **Espressione regolare:** `/^#?([0-9a-f]{3}|[0-9a-f]{6})$/i` descrive i codici accettati: `#` facoltativo, poi 3 o 6 cifre esadecimali, maiuscole o minuscole (la `i` finale). `^` e `$` significano "dall'inizio alla fine", quindi niente caratteri in più. La forma corta `#fff` diventa `#ffffff` raddoppiando ogni cifra.
- **La formula delle WCAG:** i valori da 0 a 255 non sono proporzionali alla luce. Il grigio `#808080`, a metà scala, emette circa il 22% della luce del bianco, non il 50%: per questo `toLinear` li riporta su una scala lineare. Poi la luminanza pesa i canali come l'occhio, più sensibile al verde: verde 72%, rosso 21%, blu 7%. Il rapporto è `(chiaro + 0,05) / (scuro + 0,05)`: 1 per due colori uguali, 21 per nero e bianco.
- **Verifica su valori noti:** Node sa eseguire direttamente i file `.ts`, e 20 controlli lo confermano: nero e bianco danno 21, inchiostro su carta 18,04 come nel commento di `src/index.css`, `#767676` su bianco 4,54 (supera la soglia AA di 4,5) e `#777777` 4,48 (non la supera). Nella tappa 5 questi controlli diventano test veri.

### Da consolidare

In `src/contrast.ts` passa il mouse sopra `parseHex`: VS Code mostra il commento e il tipo `Rgb | null`. Poi, in fondo al file, scrivi per prova `contrastRatio(parseHex("#fff"), parseHex("#000"));` e guarda la sottolineatura rossa: TypeScript chiede di gestire il caso `null`. Cancella la riga.

## Milestone 5 — Primi test con Vitest

- **Perché i test:** nella tappa 4 i 20 controlli erano un comando lanciato a mano una volta. Ora stanno in `src/contrast.test.ts` e si ripetono con `npm test` in meno di un secondo: se una modifica futura rompe un calcolo, lo si scopre subito.
- **Una dipendenza solo per lo sviluppo:** `vitest` sta in `devDependencies` perché non finisce nel sito pubblicato. Usa la stessa configurazione di Vite, quindi legge TypeScript senza impostazioni in più, e riusa il Vite già installato invece di scaricarne un'altra copia.
- **Come si legge un test:** `describe("contrastRatio", …)` raggruppa i test di una funzione; `it("vale 21 tra nero e bianco…", …)` descrive un comportamento; `expect(valore).toBe(21)` è il controllo. Con `--reporter=verbose` `npm test` stampa il nome di ogni test, che si legge come la descrizione di cosa fa il codice.
- **Il controllo giusto per ogni valore:** `toBe` per un valore esatto (`21`), `toEqual` per confrontare il contenuto di due oggetti (`{ r: 16, g: 18, b: 44 }`), `toBeNull` per i codici non validi. Per i numeri con la virgola si usa `toBeCloseTo(18.04, 2)`, uguale fino alla seconda cifra decimale, perché il risultato vero è 18,0427. Per la soglia AA conta il significato: `toBeGreaterThanOrEqual(4.5)`.
- **Un aiuto nel test:** la funzione `hex` trasforma un codice in `Rgb` e lancia un errore se il codice è sbagliato. Così TypeScript sa che il risultato non è mai `null` (*narrowing* con `throw`), e un errore di battitura nel test non passa inosservato.
- **Un test deve poter fallire:** per prova il peso del verde è stato cambiato da 0,7152 a 0,7. Sono falliti 4 test su 10, con messaggi chiari ("expected 0.9848 to be 1"); i test di `parseHex` sono rimasti verdi, indicando proprio la funzione rotta. Il test della soglia AA, da solo, non se ne sarebbe accorto: per questo servono test da più punti di vista. Poi il file è stato ripristinato.

### Da consolidare

Lancia `npm test` e leggi i nomi dei test. Poi in `src/contrast.ts` cambia il primo `0.05` in `0.06` nella riga `return` di `contrastRatio`, salva e lancia di nuovo `npm test`: guarda quali test falliscono e cosa dicono i messaggi. Rimetti `0.05` e controlla che tornino tutti verdi.

## Milestone 6 — Input controllati: la pagina diventa uno strumento

- **Stato con `useState`:** `const [text, setText] = useState("#10122c")` crea un valore che React ricorda tra un disegno della pagina e l'altro, insieme alla funzione per cambiarlo. TypeScript deduce da solo il tipo `string` dal valore iniziale. Quando si chiama `setText`, React ridisegna il componente con il valore nuovo.
- **Input controllato:** il campo mostra sempre lo stato (`value={value}`) e a ogni tasto l'evento `onChange` lo aggiorna (`onChange(event.target.value)`). La fonte della verità è lo stato, non il campo: per questo campione, anteprima e risultato cambiano insieme mentre si scrive.
- **Una funzione come prop:** `ColorField` riceve `onChange: (value: string) => void`, un tipo che descrive una funzione. `App` le passa direttamente `setText` o `setBackground`: il campo non sa dove finisce il valore, lo comunica e basta. Così lo stesso componente serve due volte, con props diverse.
- **Valori derivati:** il colore letto con `parseHex`, il rapporto e gli esiti non sono stati a parte: si ricalcolano dallo stato a ogni disegno. Tenerli in un secondo `useState` rischierebbe di farli disallineare.
- **Esito accessibile:** rapporto ed esiti stanno in un contenitore `role="status"`, che gli screen reader leggono quando cambia. "Supera AA" e "Non supera AA" sono scritti a parole: azzurro e rosa, e i simboli ✓ ✗ nascosti agli screen reader, aiutano ma non sono l'unico segnale. Un codice sbagliato ha `aria-invalid`, un messaggio collegato con `aria-describedby` e il bordo tratteggiato.
- **Troncare, non arrotondare:** `formatRatio` mostra 4,4999 come "4,49:1" e non "4,5:1", e `passesAA` confronta il valore esatto. Così il numero mostrato non sembra mai superare una soglia che non supera.
- **`minmax(0, 1fr)`:** a 320px i campi uscivano di 36px dalla pagina. Una colonna di griglia "automatica" non scende sotto la larghezza minima del contenuto, e un `<input>` ne ha una sua, circa 20 caratteri. `minmax(0, 1fr)` permette alla colonna di restringersi. L'ha mostrato lo screenshot, non la misura: in modalità telefono Chrome allarga la finestra per farci stare la pagina, quindi va confrontata con la larghezza dello schermo.

### Da consolidare

Con `npm run dev` attivo scrivi `#767676` su `#ffffff`: il testo normale supera AA per poco (4,54:1). Poi prova `#777777`: non lo supera più (4,47:1). Infine in `src/App.tsx` cambia il valore iniziale `useState("#10122c")` in `useState("#ea7b9c")` e salva: con il rosa del portfolio come testo il risultato è 2,64:1, che non basta nemmeno per il testo grande. È il motivo per cui nel portfolio il rosa si usa solo come sfondo. Rimetti `#10122c`.

## Milestone 7 — La variante leggibile più vicina

- **Mescolare due colori:** `mix(from, to, amount)` sposta ogni canale verso l'altro colore: con 0 resta uguale, con 1 diventa l'altro, con 0,5 è a metà strada. Mescolato con il nero, un colore resta della stessa tinta ma più scuro: il rosa `#ea7b9c` diventa `#ae5c74`, con quasi lo stesso rapporto tra rosso e verde. Con il bianco diventa più chiaro.
- **Ricerca binaria:** per trovare il passo più piccolo che supera la soglia non si provano tutti i valori. Si prova a metà strada, si tiene la metà che contiene la risposta e si ricomincia: dopo 20 dimezzamenti l'incertezza è meno di un milionesimo. Funziona perché, andando verso il nero o verso il bianco, una volta superata la soglia non si torna indietro.
- **La strada più corta:** se funzionano sia scurire sia schiarire, vince la variante più vicina all'originale, misurata sommando le differenze dei tre canali al quadrato. Per AA una delle due strade funziona sempre: con lo sfondo peggiore il migliore tra nero e bianco arriva comunque a 4,58:1 (su 20.000 colori a caso il minimo trovato è 4,59).
- **Test che possono fallire:** con la ricerca che restituiva l'ultimo punto sotto la soglia (`low` invece di `high`) sono falliti 5 test; con la scelta tra scurire e schiarire invertita, solo quello scritto per quella scelta.
- **Un pulsante e il suo evento:** `<button type="button" onClick={() => onUse(variantHex)}>` chiama la funzione ricevuta come prop. `type="button"` dice che il pulsante non invia un modulo. Con la tastiera si attiva con Invio o Spazio senza codice in più: è il vantaggio di usare un vero `<button>`.
- **`useRef` e focus:** dopo il clic il testo supera AA e il pulsante sparisce; senza accorgimenti il focus finirebbe sulla pagina e chi usa la tastiera perderebbe il segno. Il ref del campo del testo, passato come prop (si può da React 19), permette di chiamare `focus()`: il focus va sul campo che è cambiato e gli screen reader leggono il risultato nuovo.
- **Il pulsante del portfolio:** fondo oro, bordo e ombra piena; con il mouse si solleva, al clic entra nell'ombra. Con "riduci movimento" niente spostamenti né transizioni: cambia solo l'ombra.

### Da consolidare

Con `npm run dev` attivo scrivi `#999999` su `#ffffff`, premi Tab fino al pulsante e poi Invio: il campo diventa `#767676` e il focus ci torna sopra. Poi in `src/contrast.ts` cambia `step < 20` in `step < 3` e salva: la variante proposta diventa `#737373`, più scura del necessario, e `npm test` lo segnala con 2 test falliti. Rimetti `20`.

## Milestone 8 — Rifinitura e pubblicazione

- **Fine dei lavori in corso:** l'etichetta "In costruzione" è sparita dalla pagina e dal README, insieme alle regole CSS rimaste senza uso.
- **Metadati con l'indirizzo definitivo:** `canonical` dice ai motori di ricerca qual è l'indirizzo ufficiale della pagina; i tag `og:*` (Open Graph) decidono titolo e descrizione dell'anteprima quando il link viene condiviso.
- **Uno screenshot vero:** catturato da Chrome sulla build di produzione, con un esempio che mostra tutte le parti dello strumento (`#d65a8a` su carta: 3,63:1 e la variante `#bd4f7a`). È un WebP di 1200×750 da 25 kB, con un testo alternativo che descrive cosa si vede.
- **Controllo automatico con axe-core:** nessun problema sulla pagina. L'unica segnalazione è il testo normale dell'anteprima quando i colori scelti non bastano: è voluto, ed è anche una conferma dei calcoli, perché axe boccia il testo normale e promuove quello grande, come lo strumento.
- **Spaziatura del testo (WCAG 1.4.12):** con righe, lettere e parole più distanziate niente si taglia e niente esce dalla pagina, nemmeno a 320px.
- **Un solo push:** tipi, test e build si controllano in locale; dopo il push Vercel ripete la build e pubblica. Online ci sono gli stessi file della build provata in locale (stesso nome con hash), e da telefono lo strumento funziona: font caricati, 3,63:1, variante `#bd4f7a` applicata con un tocco e focus sul campo del testo.

### Da consolidare

Sul sito online apri gli strumenti per sviluppatori e, in Elements, trova `<link rel="canonical">` dentro `<head>`. Poi incolla l'indirizzo della demo nel [LinkedIn Post Inspector](https://www.linkedin.com/post-inspector/): l'anteprima usa il titolo e la descrizione dei tag `og:`.

## Milestone 9 — Nel portfolio e su GitHub

- **La scheda nel portfolio:** la sezione Progetti mostra Contrasto AA come una cartuccia arcade, con screenshot, descrizione, tecnologie e i link "Demo" e "Codice". Il lavoro è nella repo del portfolio, con i dati separati dalla grafica (`src/data/projects.ts`) come per le esperienze.
- **Schermate per il README:** in `docs/screenshots/` ci sono la pagina da telefono, il caso con sfondo scuro e il codice non valido, catturati dalla build vera e descritti nel README con un testo alternativo. L'area da fotografare si calcola dalle misure degli elementi, così l'inquadratura resta giusta anche se la pagina cambia.
- **Anteprima per la condivisione:** `docs/social-preview.png` (1280×640, 100 kB) è composta in una pagina HTML con gli stessi font e fotografata da Chrome. Su GitHub si carica a mano, in Settings → General → Social preview: è l'immagine che compare quando qualcuno condivide il link della repo.
- **Progetto chiuso:** tutte le tappe sono spuntate. Le lezioni utili per i prossimi progetti (git configurato prima del primo commit, ritmo di lavoro, nome libero su Vercel) sono nel piano dei progetti del portfolio.

### Da consolidare

Dopo il push apri la repo su GitHub e scorri il README fino a "Schermate". Poi carica `docs/social-preview.png` come anteprima della repo e incolla il link della repo nel [LinkedIn Post Inspector](https://www.linkedin.com/post-inspector/): ora l'anteprima ha anche l'immagine.
