import type { ReactNode } from "react";

/** Nomes próprios que o Google Translate não deve traduzir (ex.: "Marés" → "Tides"). */
const NAMES = /((?:Marés(?:, Abrigada)?|Abrigada)(?:,? [|·-]? ?Alenquer\.? ?)?(?: - Portugal)?|Marés|Rua José Malhado)/g;

export function NT({ text }: { text: string }): ReactNode {
  return (
    <>
      {text.split(NAMES).map((part, i) =>
        i % 2 ? (
          <span key={i} translate="no" className="notranslate">
            {part}
          </span>
        ) : (
          part
        )
      )}
    </>
  );
}
