import type { RoundContent } from "../../shared/game/content";

interface RevealViewProps {
  card: RoundContent;
  selectedIdx: number;
  correct: boolean;
  stats?: { [choice: string]: number } | undefined;
  directionMode: "zh2ja" | "ja2zh" | "en";
  onNext: () => void;
  isLastCard: boolean;
  /** When set, the button is disabled and shows this text (e.g. non-hosts in a live room). */
  waitingLabel?: string;
}

const RELATION_LABELS = {
  true: { label: "True Friend", color: "bg-emerald-600/20 text-emerald-900 border border-emerald-600/30" },
  false: { label: "False Friend", color: "bg-rose-600/20 text-rose-900 border border-rose-600/30" },
  partial: { label: "Half Friend", color: "bg-amber-600/20 text-amber-900 border border-amber-600/30" },
} as const;

type RelationKey = keyof typeof RELATION_LABELS;

function getRelation(relation: RelationKey) {
  return RELATION_LABELS[relation] ?? RELATION_LABELS.partial;
}

export function RevealView({ card, correct, onNext, isLastCard, waitingLabel }: RevealViewProps) {
  const relation = getRelation(card.word.relation);
  const parts = card.word.radical?.parts ?? [];

  return (
    <div className="paper-card rounded-2xl p-4 w-full max-w-md flex flex-col gap-2.5" data-testid="reveal-card">
      {/* Centered Relation Badge + Correct/Wrong Pill */}
      <div className="flex items-center justify-center gap-2" data-testid="reveal-status">
        <span className={`font-sans text-xs font-bold px-3 py-1 rounded-full ${relation.color}`}>
          {relation.label}
        </span>
        <span
          className={`inline-flex items-center px-3.5 py-1 rounded-full font-sans text-xs font-bold text-white ${
            correct ? "bg-emerald-600" : "bg-rose-600"
          }`}
        >
          {correct ? "Correct!" : "Wrong"}
        </span>
      </div>

      {/* Shared Written Word Once at Top */}
      <div className="text-center">
        <p
          className="font-[Noto_Serif_JP] text-3xl sm:text-4xl font-bold text-black leading-tight"
          data-testid="reveal-word"
        >
          {card.word.form}
        </p>
      </div>

      {/* Side-by-side JP ↔ CN Readings & Meanings (No Duplicate Kanji) */}
      <div className="grid grid-cols-2 gap-2.5 rounded-xl bg-white/60 border border-paper-ink/15 p-2.5 text-center">
        <div>
          <p className="font-sans text-[10px] font-bold uppercase tracking-wider text-black">Japanese</p>
          <p className="font-sans text-xs font-medium text-black/75">{card.word.reading}</p>
          <p className="font-sans text-xs font-bold text-black mt-1 leading-snug">{card.word.ja}</p>
        </div>
        <div className="border-l border-paper-ink/15 pl-2.5">
          <p className="font-sans text-[10px] font-bold uppercase tracking-wider text-black">Chinese</p>
          <p className="font-sans text-xs font-medium text-black/75">{card.word.pinyin}</p>
          <p className="font-sans text-xs font-bold text-black mt-1 leading-snug">{card.word.zh}</p>
        </div>
      </div>

      {/* Combined Radicals (Priority) + Fun Fact Box */}
      <div className="glass rounded-xl p-3 text-white space-y-2">
        {card.word.radical && (
          <div data-testid="reveal-radicals">
            <p className="font-sans text-[10px] font-bold uppercase tracking-wider text-white mb-1">
              Radicals in {card.word.form}
            </p>
            {parts.length > 0 ? (
              <div className="flex flex-wrap gap-1.5">
                {parts.map((p, idx) => (
                  <span
                    key={`${p.glyph}-${idx}`}
                    className="inline-flex items-center gap-1 rounded-full bg-white/15 px-2.5 py-0.5 text-[11px] font-medium text-white"
                  >
                    <span>{p.icon}</span>
                    <span className="font-bold">{p.glyph}</span>
                    <span className="text-white/90">
                      {p.jaMeaning && p.zhMeaning && p.jaMeaning !== p.zhMeaning
                        ? `(JP: ${p.jaMeaning} · CN: ${p.zhMeaning})`
                        : `(${p.meaning})`}
                    </span>
                  </span>
                ))}
              </div>
            ) : (
              <p className="font-sans text-xs text-white/95">
                {card.word.radical.icon} {card.word.radical.name} — {card.word.radical.breakdown}
              </p>
            )}
          </div>
        )}

        {card.word.facts[0] && (
          <div className="border-t border-white/15 pt-2" data-testid="reveal-fun-fact">
            <p className="font-sans text-[10px] font-bold uppercase tracking-wider text-white mb-0.5">
              ✦ Fun Fact
            </p>
            <p className="font-sans text-xs text-white/95 leading-snug">{card.word.facts[0]}</p>
          </div>
        )}
      </div>

      {/* Next / Final Button */}
      <button
        type="button"
        className="w-full bg-primary text-primary-foreground font-sans font-semibold py-2.5 rounded-full text-sm sm:text-base shadow-[0_4px_20px_-4px_oklch(0.78_0.13_80/0.5)] hover:brightness-110 transition-all cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed"
        onClick={onNext}
        disabled={!!waitingLabel}
        data-testid="next-card-button"
      >
        {waitingLabel ?? (isLastCard ? "See Final Score →" : "Next Card →")}
      </button>
    </div>
  );
}
