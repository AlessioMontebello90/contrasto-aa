// Calcoli secondo le definizioni delle WCAG 2.2:
// https://www.w3.org/TR/WCAG22/#dfn-relative-luminance
// https://www.w3.org/TR/WCAG22/#dfn-contrast-ratio

/** Un colore come quantità di rosso, verde e blu, ognuna da 0 a 255. */
export type Rgb = {
  r: number;
  g: number;
  b: number;
};

const HEX_COLOR = /^#?([0-9a-f]{3}|[0-9a-f]{6})$/i;

/** Legge un codice come "#10122c", "10122C" o "#fff". Se il codice non è valido restituisce null. */
export function parseHex(value: string): Rgb | null {
  const match = HEX_COLOR.exec(value.trim());

  if (!match) {
    return null;
  }

  const digits = match[1];
  const hex =
    digits.length === 3
      ? digits
          .split("")
          .map((digit) => digit + digit)
          .join("")
      : digits;

  return {
    r: Number.parseInt(hex.slice(0, 2), 16),
    g: Number.parseInt(hex.slice(2, 4), 16),
    b: Number.parseInt(hex.slice(4, 6), 16),
  };
}

// I valori da 0 a 255 non sono proporzionali alla luce emessa: prima si riportano su una scala lineare.
function toLinear(channel: number): number {
  const value = channel / 255;
  return value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4;
}

/** Quanta luce emette il colore, pesata come la percepisce l'occhio: 0 per il nero, 1 per il bianco. */
export function relativeLuminance(color: Rgb): number {
  return (
    0.2126 * toLinear(color.r) +
    0.7152 * toLinear(color.g) +
    0.0722 * toLinear(color.b)
  );
}

/** Rapporto di contrasto tra due colori: da 1 (uguali) a 21 (nero e bianco). L'ordine non conta. */
export function contrastRatio(first: Rgb, second: Rgb): number {
  const lighter = Math.max(relativeLuminance(first), relativeLuminance(second));
  const darker = Math.min(relativeLuminance(first), relativeLuminance(second));
  return (lighter + 0.05) / (darker + 0.05);
}

/** Per le WCAG il testo è "grande" da 24px, oppure da circa 19px in grassetto. */
export type TextSize = "normal" | "large";

/** Contrasto minimo del livello AA (criterio 1.4.3): 4,5 per il testo normale, 3 per quello grande. */
export function aaThreshold(size: TextSize): number {
  return size === "large" ? 3 : 4.5;
}

/** Confronta il valore esatto, mai arrotondato: 4,4999 non supera 4,5. */
export function passesAA(ratio: number, size: TextSize): boolean {
  return ratio >= aaThreshold(size);
}

/** Il rapporto come si scrive di solito, per esempio "18,04:1". Tronca invece di arrotondare, come passesAA. */
export function formatRatio(ratio: number): string {
  const truncated = Math.floor(ratio * 100) / 100;
  return `${truncated.toLocaleString("it-IT")}:1`;
}

/** Il colore come codice "#rrggbb", il percorso inverso di parseHex. */
export function toHex(color: Rgb): string {
  const channel = (value: number) => value.toString(16).padStart(2, "0");
  return `#${channel(color.r)}${channel(color.g)}${channel(color.b)}`;
}

const BLACK: Rgb = { r: 0, g: 0, b: 0 };
const WHITE: Rgb = { r: 255, g: 255, b: 255 };

/** Mescola due colori: con amount 0 resta `from`, con 1 diventa `to`, con 0,5 è a metà strada. */
export function mix(from: Rgb, to: Rgb, amount: number): Rgb {
  const channel = (start: number, end: number) => Math.round(start + (end - start) * amount);
  return { r: channel(from.r, to.r), g: channel(from.g, to.g), b: channel(from.b, to.b) };
}

// Ricerca binaria: il passo più piccolo da `text` verso `target` che supera la soglia.
// A ogni giro si prova il punto a metà e si tiene la metà che contiene la risposta.
function towardsReadable(text: Rgb, target: Rgb, background: Rgb, size: TextSize): Rgb {
  let low = 0; // qui il testo non supera ancora la soglia
  let high = 1; // qui il testo è diventato `target`

  for (let step = 0; step < 20; step++) {
    const middle = (low + high) / 2;

    if (passesAA(contrastRatio(mix(text, target, middle), background), size)) {
      high = middle;
    } else {
      low = middle;
    }
  }

  return mix(text, target, high);
}

// Quanto due colori sono lontani: le differenze dei tre canali, al quadrato perché non si annullino tra loro.
function distance(a: Rgb, b: Rgb): number {
  return (a.r - b.r) ** 2 + (a.g - b.g) ** 2 + (a.b - b.b) ** 2;
}

/**
 * Il colore più vicino a `text` che supera AA su `background`: lo stesso colore scurito verso il nero
 * o schiarito verso il bianco. Se `text` supera già la soglia, resta com'è.
 */
export function closestReadable(text: Rgb, background: Rgb, size: TextSize): Rgb {
  if (passesAA(contrastRatio(text, background), size)) {
    return text;
  }

  const darker = towardsReadable(text, BLACK, background, size);
  const lighter = towardsReadable(text, WHITE, background, size);
  const darkerPasses = passesAA(contrastRatio(darker, background), size);
  const lighterPasses = passesAA(contrastRatio(lighter, background), size);

  if (darkerPasses && lighterPasses) {
    return distance(darker, text) <= distance(lighter, text) ? darker : lighter;
  }

  // Per AA almeno una delle due strade funziona sempre: con lo sfondo peggiore, nero o bianco arrivano a 4,58:1.
  return darkerPasses ? darker : lighter;
}
