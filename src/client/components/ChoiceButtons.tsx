import { motion } from "framer-motion";
import type { RoundContent } from "../../shared/game/content";

interface ChoiceButtonsProps {
  card: RoundContent;
  direction: "zh2ja" | "ja2zh" | "en";
  eliminatedIndices: number[];
  onSelect: (idx: number) => void;
  disabled: boolean;
  stats?: { [choice: string]: number } | undefined;
}

function fallbackPollStats(correct: number): { [choice: string]: number } {
  return {
    [String(correct)]: 54,
    [String((correct + 1) % 4)]: 26,
    [String((correct + 2) % 4)]: 12,
    [String((correct + 3) % 4)]: 8,
  };
}

export function ChoiceButtons({
  card,
  direction,
  eliminatedIndices,
  onSelect,
  disabled,
  stats,
}: ChoiceButtonsProps) {
  const displayDir = direction === "en" ? "zh2ja" : direction;
  const optionSet =
    displayDir === "ja2zh"
      ? card.zh
      : { options: card.options, correct: card.correct, drop: card.drop };
  const voteTotal = stats ? Object.values(stats).reduce((a, b) => a + b, 0) : 0;
  // Poll used but nobody has voted yet: show a fixed distribution that favours the answer.
  const effectiveStats =
    stats && voteTotal === 0 ? fallbackPollStats(optionSet.correct) : stats;
  const total = voteTotal > 0 ? voteTotal : effectiveStats ? 100 : 0;

  return (
    <motion.div
      data-testid="choices-panel"
      className="w-full max-w-md mx-auto paper-card rounded-2xl p-2.5 flex flex-col gap-1.5"
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.2 }}
    >
      {optionSet.options.map((option, idx) => {
        const isEliminated = eliminatedIndices.includes(idx);
        const pct =
          effectiveStats && total > 0
            ? Math.round(((effectiveStats[idx.toString()] || 0) / total) * 100)
            : null;

        return (
          <button
            key={idx}
            type="button"
            onClick={() => !isEliminated && !disabled && onSelect(idx)}
            disabled={isEliminated || disabled}
            data-testid={`answer-option-${idx}`}
            className={`w-full flex items-start gap-2.5 rounded-xl border px-3 py-2 text-left transition-all cursor-pointer ${
              isEliminated
                ? "opacity-30 line-through border-paper-ink/15 bg-paper-ink/5 cursor-not-allowed"
                : "border-paper-ink/20 bg-white/75 hover:bg-primary/15 hover:border-primary active:scale-[0.99]"
            }`}
          >
            <span className="shrink-0 w-5 h-5 rounded-full bg-paper-ink text-paper text-[11px] font-bold flex items-center justify-center mt-0.5">
              {String.fromCharCode(65 + idx)}
            </span>
            <span className="flex-1 font-sans text-xs sm:text-sm leading-snug text-paper-ink whitespace-normal break-words">
              {option}
            </span>
            {pct !== null && (
              <span className="shrink-0 text-[11px] font-mono font-bold text-amber-800 bg-amber-500/20 px-1.5 py-0.5 rounded-full">
                📊 {pct}%
              </span>
            )}
          </button>
        );
      })}
    </motion.div>
  );
}