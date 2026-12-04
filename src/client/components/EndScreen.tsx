import { useState } from "react";
import { motion } from "framer-motion";
import { similarity } from "../../shared/game/content";

interface EndScreenProps {
  score: number;
  streak: number;
  answers: { cardIdx: number; choiceIdx: number; correct: boolean }[];
  daily: { puzzleNumber: number; cards: { word: { relation: string } }[] };
  onShare: (onStatus: (status: "loading" | "success" | "error", error?: string) => void) => void;
  onPlayAgain: () => void;
  onMainMenu?: () => void;
}

export function EndScreen({ score, streak, answers, daily, onShare, onPlayAgain, onMainMenu }: EndScreenProps) {
  const sim = similarity(daily.cards.map((c) => c.word));
  const emoji = answers.map((a) => (a.correct ? "🟩" : "🟥")).join("");

  const [shareStatus, setShareStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [shareError, setShareError] = useState<string>("");

  const handleShare = () => {
    setShareStatus("loading");
    setShareError("");
    onShare((status, error) => {
      setShareStatus(status);
      if (error) setShareError(error);
    });
  };

  return (
    <div
      className="h-full w-full flex flex-col items-center justify-center px-3 py-3 overflow-y-auto"
      style={{ background: "var(--scene)" }}
    >
      <div className="glass rounded-2xl p-5 sm:p-7 max-w-md w-full text-center space-y-4">
        <h1 className="font-display text-3xl sm:text-4xl font-bold gold-text">
          {score === 500 ? "Perfect!" : score >= 300 ? "Good Job!" : "Keep Learning!"}
        </h1>

        {/* Similarity Meter with ? Tooltip */}
        <motion.div
          className="glass rounded-xl p-4 space-y-2.5 text-white"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
        >
          <div className="flex items-center justify-between text-xs uppercase tracking-wider text-gold font-bold">
            <span className="inline-flex items-center gap-1.5">
              <span>Similarity</span>
              <span className="relative group inline-flex items-center">
                <button
                  type="button"
                  aria-label="What is Similarity?"
                  className="w-4 h-4 rounded-full bg-white/15 text-white text-[10px] font-bold inline-flex items-center justify-center hover:bg-white/25 cursor-help"
                >
                  ?
                </button>
                <span
                  role="tooltip"
                  className="pointer-events-none opacity-0 group-hover:opacity-100 group-focus-within:opacity-100 transition-opacity duration-150 absolute left-0 bottom-full mb-1.5 z-50 w-56 rounded-lg bg-zinc-900 text-white text-[11px] font-normal normal-case tracking-normal text-left px-2.5 py-1.5 shadow-lg border border-white/15"
                >
                  Share of this round’s 5 words that have the exact same meaning (True Friends) in both Chinese and Japanese.
                </span>
              </span>
            </span>
            <span>{sim.pct}%</span>
          </div>

          <div className="relative h-2.5 bg-white/15 rounded-full overflow-hidden">
            <motion.div
              className="h-full rounded-full bg-primary"
              initial={{ width: 0 }}
              animate={{ width: `${sim.pct}%` }}
              transition={{ duration: 0.9, ease: [0.25, 0.1, 0.25, 1] }}
            />
          </div>

          <p className="font-sans text-xs text-white/80">
            {sim.same} True · {sim.partial} Half · {sim.different} False Friends
          </p>
        </motion.div>

        {/* Scorecard Box */}
        <motion.div
          className="glass rounded-xl p-4 space-y-2 text-white"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.1 }}
        >
          <div className="flex justify-between font-sans text-sm">
            <span className="text-white/80">Score</span>
            <span className="font-bold text-gold">{score}/500</span>
          </div>
          <div className="flex justify-between font-sans text-sm">
            <span className="text-white/80">Streak</span>
            <span className="font-bold text-gold">
              {streak} day{streak !== 1 ? "s" : ""}
            </span>
          </div>
          <div className="flex justify-between items-center font-sans text-sm">
            <span className="text-white/80">Results</span>
            <span className="font-mono text-base">{emoji}</span>
          </div>
        </motion.div>

        <div className="flex flex-col gap-2.5 pt-1">
          {/* Share Button */}
          <button
            type="button"
            onClick={handleShare}
            disabled={shareStatus === "loading" || shareStatus === "success"}
            className="w-full cursor-pointer bg-primary text-primary-foreground font-sans font-semibold py-3 rounded-full text-sm sm:text-base shadow-[0_4px_20px_-4px_oklch(0.78_0.13_80/0.5)] hover:brightness-110 transition-all disabled:opacity-60"
          >
            {shareStatus === "loading" && "Posting..."}
            {shareStatus === "success" && "✅ Shared to Comments!"}
            {shareStatus === "error" && "❌ Failed — Tap to Retry"}
            {shareStatus === "idle" && "Share Score to Comments"}
          </button>

          {shareStatus === "error" && <p className="text-xs text-rose-400 text-center">{shareError}</p>}

          {/* Play Again Button */}
          <button
            type="button"
            onClick={onPlayAgain}
            data-testid="play-again-button"
            className="w-full cursor-pointer bg-primary text-primary-foreground font-sans font-semibold py-3 rounded-full text-sm sm:text-base shadow-[0_4px_20px_-4px_oklch(0.78_0.13_80/0.5)] hover:brightness-110 transition-all"
          >
            Play Again
          </button>

          {/* Main Menu Button */}
          {onMainMenu && (
            <button
              type="button"
              onClick={onMainMenu}
              data-testid="main-menu-button"
              className="w-full cursor-pointer bg-primary text-primary-foreground font-sans font-semibold py-3 rounded-full text-sm sm:text-base shadow-[0_4px_20px_-4px_oklch(0.78_0.13_80/0.5)] hover:brightness-110 transition-all"
            >
              ← Change Mode / Main Menu
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

export default EndScreen;
