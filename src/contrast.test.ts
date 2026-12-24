import { describe, expect, it } from "vitest";
import {
  contrastRatio,
  formatRatio,
  parseHex,
  passesAA,
  relativeLuminance,
  toHex,
  type Rgb,
} from "./contrast";

// Nei test i colori si scrivono come nella pagina; un codice non valido qui è un errore del test stesso.
function hex(value: string): Rgb {
  const color = parseHex(value);

  if (!color) {
    throw new Error(`Codice non valido nel test: ${value}`);
  }

  return color;
}

describe("parseHex", () => {
  it("legge un codice di 6 cifre", () => {
    expect(parseHex("#10122c")).toEqual({ r: 16, g: 18, b: 44 });
  });

  it("accetta il codice senza # e in maiuscolo", () => {
    expect(parseHex("10122C")).toEqual({ r: 16, g: 18, b: 44 });
  });

  it("espande la forma corta e ignora gli spazi intorno", () => {
    expect(parseHex(" #fff ")).toEqual({ r: 255, g: 255, b: 255 });
  });

  it("restituisce null per un codice non valido", () => {
    expect(parseHex("")).toBeNull();
    expect(parseHex("blu")).toBeNull();
    expect(parseHex("#12345")).toBeNull();
    expect(parseHex("#1234567")).toBeNull();
    expect(parseHex("#ggg")).toBeNull();
  });
});

describe("relativeLuminance", () => {
  it("vale 1 per il bianco e 0 per il nero", () => {
    expect(relativeLuminance(hex("#ffffff"))).toBe(1);
    expect(relativeLuminance(hex("#000000"))).toBe(0);
  });

  it("non cresce come i valori: il grigio a metà scala emette circa il 22% della luce", () => {
    expect(relativeLuminance(hex("#808080"))).toBeCloseTo(0.216, 3);
  });
});

describe("contrastRatio", () => {
  it("vale 21 tra nero e bianco, in qualunque ordine", () => {
    expect(contrastRatio(hex("#000"), hex("#fff"))).toBe(21);
    expect(contrastRatio(hex("#fff"), hex("#000"))).toBe(21);
  });

  it("vale 1 tra due colori uguali", () => {
    expect(contrastRatio(hex("#ea7b9c"), hex("#ea7b9c"))).toBe(1);
  });

  it("coincide con i contrasti dei token scritti in index.css", () => {
    const ink = hex("#10122c");

    expect(contrastRatio(ink, hex("#fffdf8"))).toBeCloseTo(18.04, 2);
    expect(contrastRatio(ink, hex("#edb753"))).toBeCloseTo(10.04, 2);
    expect(contrastRatio(ink, hex("#6db6d0"))).toBeCloseTo(8.08, 2);
    expect(contrastRatio(ink, hex("#ea7b9c"))).toBeCloseTo(6.82, 2);
    expect(contrastRatio(hex("#44465f"), hex("#fffdf8"))).toBeCloseTo(9.03, 2);
  });

  it("separa il grigio che supera la soglia AA (4,5) da quello che non la supera", () => {
    const white = hex("#ffffff");

    expect(contrastRatio(hex("#767676"), white)).toBeGreaterThanOrEqual(4.5);
    expect(contrastRatio(hex("#777777"), white)).toBeLessThan(4.5);
  });
});

describe("passesAA", () => {
  it("per il testo normale chiede almeno 4,5", () => {
    expect(passesAA(4.5, "normal")).toBe(true);
    expect(passesAA(4.49, "normal")).toBe(false);
  });

  it("per il testo grande chiede almeno 3", () => {
    expect(passesAA(3, "large")).toBe(true);
    expect(passesAA(2.99, "large")).toBe(false);
  });

  it("usa il valore esatto: 4,4999 non supera 4,5", () => {
    expect(passesAA(4.4999, "normal")).toBe(false);
  });
});

describe("formatRatio", () => {
  it("scrive il rapporto con la virgola e al massimo due decimali", () => {
    expect(formatRatio(18.0427)).toBe("18,04:1");
    expect(formatRatio(4.5)).toBe("4,5:1");
    expect(formatRatio(21)).toBe("21:1");
  });

  it("tronca invece di arrotondare, così il numero mostrato non sembra superare la soglia", () => {
    expect(formatRatio(4.4999)).toBe("4,49:1");
  });
});

describe("toHex", () => {
  it("scrive ogni canale con due cifre", () => {
    expect(toHex({ r: 16, g: 18, b: 44 })).toBe("#10122c");
    expect(toHex({ r: 0, g: 0, b: 0 })).toBe("#000000");
  });

  it("fa il percorso inverso di parseHex", () => {
    expect(toHex(hex("#ABC"))).toBe("#aabbcc");
  });
});
