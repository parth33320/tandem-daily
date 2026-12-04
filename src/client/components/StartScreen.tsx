import { useState } from "react";
import type { Direction } from "@/shared/api";

interface StartScreenProps {
  puzzleNumber: number;
  onStart: (direction: Direction, practiceMode?: boolean) => void;
  alreadyPlayed?: boolean;
}

export function StartScreen({ onStart, alreadyPlayed }: StartScreenProps) {
  const [direction, setDirection] = useState<Direction>("zh2ja");

  return (
    <div
      className="h-full w-full flex flex-col items-center justify-center px-4 py-6 overflow-y-auto"
      style={{ background: "var(--scene)" }}
    >
      <div className="glass rounded-3xl p-6 sm:p-10 max-w-md w-full text-center space-y-6">
        <p className="font-sans uppercase tracking-[0.3em] text-xs text-gold/70">
          CHINESE × JAPANESE
        </p>

        <h1 className="font-display text-4xl sm:text-5xl font-bold gold-text leading-tight">
          Tandem Daily
        </h1>

        {alreadyPlayed && (
          <div className="flex items-center justify-center gap-2 text-xs text-emerald-400">
            <span>✓</span>
            <span>Today's streak saved</span>
          </div>
        )}

        {/* Direction Chips */}
        <div className="flex flex-col items-stretch gap-2.5" role="radiogroup">
          {(["zh2ja", "ja2zh", "en"] as const).map((dir) => (
            <label
              key={dir}
              className={`font-sans text-sm font-semibold px-5 py-2.5 rounded-full transition-all duration-200 cursor-pointer text-center ${
                direction === dir
                  ? "bg-primary text-primary-foreground shadow-[0_4px_16px_-4px_oklch(0.78_0.13_80/0.5)]"
                  : "border border-primary/50 text-primary hover:bg-primary/10"
              }`}
              data-testid={`direction-${dir}`}
            >
              <input
                type="radio"
                className="sr-only"
                name="direction"
                value={dir}
                checked={direction === dir}
                onChange={() => setDirection(dir)}
              />
              {dir === "zh2ja" && "Chinese to Japanese"}
              {dir === "ja2zh" && "Japanese to Chinese"}
              {dir === "en" && "I speak neither"}
            </label>
          ))}
        </div>

        {/* Compact How to Play & Scoring Rules */}
        <div
          className="rounded-2xl bg-black/25 border border-white/10 px-4 py-3 text-left text-xs text-white/85 space-y-1"
          data-testid="how-to-play"
        >
          <p className="font-bold uppercase tracking-wider text-gold text-[10px]">
            How to Play · 100 pts / card (500 max)
          </p>
          <p>• 5 cards per round · 15s timer (can be toggled off)</p>
          <p>• Lifelines deduct from card points (−20 or −15)</p>
          <p>• <strong>I speak neither:</strong> free radical emojis &amp; pulses; X-Ray unlocks English meanings</p>
        </div>

        {/* Single Gold Start / Play Again CTA */}
        <button
          type="button"
          onClick={() => onStart(direction, alreadyPlayed)}
          className="w-full cursor-pointer bg-primary text-primary-foreground font-sans font-semibold py-3.5 rounded-full text-base shadow-[0_4px_20px_-4px_oklch(0.78_0.13_80/0.5)] hover:brightness-110 transition-all duration-200 focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background"
          data-testid="start-button"
        >
          {alreadyPlayed ? "Play Again" : "Start Game"}
        </button>
      </div>
    </div>
  );
}
