import { useState } from "react";
import { ColorField } from "./ColorField";
import {
  aaThreshold,
  contrastRatio,
  formatRatio,
  parseHex,
  passesAA,
  toHex,
  type TextSize,
} from "./contrast";

type VerdictProps = {
  label: string;
  hint: string;
  size: TextSize;
  ratio: number;
};

function Verdict({ label, hint, size, ratio }: VerdictProps) {
  const passes = passesAA(ratio, size);

  return (
    <li className="verdict">
      <span className="verdict-text">
        {label}
        <small>
          {hint}: serve almeno {formatRatio(aaThreshold(size))}
        </small>
      </span>
      <span className="verdict-chip" data-passes={passes}>
        <span aria-hidden="true">{passes ? "✓" : "✗"}</span>{" "}
        {passes ? "Supera AA" : "Non supera AA"}
      </span>
    </li>
  );
}

export function App() {
  const [text, setText] = useState("#10122c");
  const [background, setBackground] = useState("#fffdf8");

  // Valori derivati: si ricalcolano dallo stato a ogni render, non serve salvarli a parte.
  const textColor = parseHex(text);
  const backgroundColor = parseHex(background);
  const ratio =
    textColor && backgroundColor ? contrastRatio(textColor, backgroundColor) : null;

  return (
    <main className="page">
      <p className="eyebrow">WCAG 2.2 · livello AA</p>
      <h1>Contrasto AA</h1>
      <p className="lead">
        Confronta due colori, calcola il loro contrasto secondo le WCAG e
        propone la variante leggibile più vicina.
      </p>
      <p className="status">In costruzione</p>

      <section className="tool-section" aria-labelledby="colori-titolo">
        <h2 id="colori-titolo" className="section-title">
          I colori
        </h2>
        <div className="fields">
          <ColorField
            label="Colore del testo"
            value={text}
            color={textColor}
            onChange={setText}
          />
          <ColorField
            label="Colore dello sfondo"
            value={background}
            color={backgroundColor}
            onChange={setBackground}
          />
        </div>
      </section>

      <section className="tool-section" aria-labelledby="risultato-titolo">
        <h2 id="risultato-titolo" className="section-title">
          Il risultato
        </h2>
        <div className="result">
          {textColor && backgroundColor ? (
            <div
              className="preview"
              style={{ color: toHex(textColor), background: toHex(backgroundColor) }}
            >
              <p className="preview-large">Testo grande</p>
              <p className="preview-normal">
                Testo normale: così si legge un paragrafo con questi due colori.
              </p>
            </div>
          ) : (
            <div className="preview preview-empty" aria-hidden="true" />
          )}
          <div className="summary" role="status">
            {ratio === null ? (
              <p>Scrivi due codici validi per vedere il contrasto.</p>
            ) : (
              <>
                <p className="ratio-label">Rapporto di contrasto</p>
                <p className="ratio">{formatRatio(ratio)}</p>
                <ul className="verdicts">
                  <Verdict
                    label="Testo normale"
                    hint="sotto i 24px"
                    size="normal"
                    ratio={ratio}
                  />
                  <Verdict
                    label="Testo grande"
                    hint="da 24px, o da 19px in grassetto"
                    size="large"
                    ratio={ratio}
                  />
                </ul>
              </>
            )}
          </div>
        </div>
      </section>
    </main>
  );
}
