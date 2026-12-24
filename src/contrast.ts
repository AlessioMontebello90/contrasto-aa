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
