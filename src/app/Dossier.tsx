import { site } from "../site.config";
import { NT } from "./NoTranslate";

function Rich({ text }: { text: string }) {
  return (
    <>
      {text.split("**").map((part, i) =>
        i % 2 ? (
          <strong key={i} className="text-foreground font-semibold">
            {part}
          </strong>
        ) : (
          <NT key={i} text={part} />
        ),
      )}
    </>
  );
}

export function Dossier() {
  const d = site.dossier;
  return (
    <div>
      <p className="text-muted-foreground text-lg md:text-xl leading-relaxed max-w-3xl mb-12">
        <Rich text={d.text} />
      </p>

      <div className="grid grid-cols-2 md:grid-cols-4 border-t border-primary border-b border-border">
        {d.stats.map((st, i) => (
          <div
            key={st.value}
            className={`py-8 pr-4 md:pr-8 ${i % 2 === 0 ? "pl-0" : "pl-4 border-l border-border"} ${
              i > 0 ? "md:pl-8 md:border-l md:border-border" : "md:pl-0"
            }`}
          >
            <p className="font-display text-primary whitespace-nowrap text-2xl sm:text-3xl lg:text-5xl leading-none mb-3">
              {st.value}
            </p>
            <p className="text-muted-foreground text-sm md:text-base">
              {st.label}
            </p>
          </div>
        ))}
      </div>

      <p className="font-mono text-primary text-xs md:text-sm tracking-[0.3em] uppercase mt-8 mb-6 font-medium">
        {d.hypothesesTitle}
      </p>

      <div className="grid md:grid-cols-3 gap-6">
        {d.hypotheses.map((h) => (
          <div
            key={h.tag}
            className={`p-8 border ${
              h.highlight
                ? "border-primary bg-primary/5"
                : "border-border bg-card"
            }`}
          >
            <p className="font-mono text-primary text-xs md:text-sm tracking-[0.2em] uppercase font-medium mb-3">
              {h.tag}
            </p>
            <h3 className="font-display text-2xl md:text-3xl leading-snug mb-6">
              {h.title}
            </h3>
            <p className="font-display text-primary text-5xl md:text-6xl leading-none mb-3">
              {h.value}
            </p>
            <p className="text-muted-foreground text-sm md:text-base">
              {h.note}
            </p>
          </div>
        ))}
      </div>

      <div className="mt-12 flex justify-center">
        <a
          href={d.linkUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2 whitespace-nowrap text-xs tracking-widest uppercase px-7 py-3.5 border border-primary text-primary hover:bg-primary hover:text-primary-foreground transition-all duration-300"
        >
          {d.linkLabel}
        </a>
      </div>
    </div>
  );
}
