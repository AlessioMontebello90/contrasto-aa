import { useId, type Ref } from "react";
import { toHex, type Rgb } from "./contrast";

type ColorFieldProps = {
  label: string;
  value: string;
  color: Rgb | null;
  onChange: (value: string) => void;
  ref?: Ref<HTMLInputElement>;
};

export function ColorField({ label, value, color, onChange, ref }: ColorFieldProps) {
  const inputId = useId();
  const errorId = useId();
  const isInvalid = color === null;

  return (
    <div className="color-field">
      <label htmlFor={inputId}>{label}</label>
      <div className="color-field-row">
        <span
          className="color-swatch"
          style={color ? { background: toHex(color) } : undefined}
          aria-hidden="true"
        />
        <input
          ref={ref}
          id={inputId}
          type="text"
          value={value}
          onChange={(event) => onChange(event.target.value)}
          aria-invalid={isInvalid}
          aria-describedby={isInvalid ? errorId : undefined}
          autoComplete="off"
          autoCapitalize="off"
          spellCheck={false}
        />
      </div>
      {isInvalid && (
        <p id={errorId} className="field-error">
          Codice non valido: scrivi 3 o 6 cifre esadecimali, per esempio #10122c.
        </p>
      )}
    </div>
  );
}
