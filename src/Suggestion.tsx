import {
  closestReadable,
  contrastRatio,
  formatRatio,
  relativeLuminance,
  toHex,
  type Rgb,
} from "./contrast";

type SuggestionProps = {
  text: Rgb;
  background: Rgb;
  onUse: (hex: string) => void;
};

export function Suggestion({ text, background, onUse }: SuggestionProps) {
  const variant = closestReadable(text, background, "normal");
  const variantHex = toHex(variant);
  const direction =
    relativeLuminance(variant) < relativeLuminance(text) ? "più scuro" : "più chiaro";

  return (
    <div className="suggestion">
      <p className="suggestion-title">Variante leggibile più vicina</p>
      <div className="suggestion-body">
        <span
          className="suggestion-sample"
          style={{ color: variantHex, background: toHex(background) }}
          aria-hidden="true"
        >
          Aa
        </span>
        <p>
          Lo stesso colore, {direction}: <code>{variantHex}</code> arriva a{" "}
          {formatRatio(contrastRatio(variant, background))}.
        </p>
      </div>
      <button type="button" className="button" onClick={() => onUse(variantHex)}>
        Usa questa variante
      </button>
    </div>
  );
}
