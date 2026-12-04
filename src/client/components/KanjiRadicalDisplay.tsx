import { useEffect, useState } from "react";
import type { RadicalInfo, RadicalPart, RadicalPosition } from "@/shared/game/content";

export type { RadicalInfo, RadicalPart, RadicalPosition };

type KanjiRadicalDisplayProps = {
  word: { form: string; radical?: RadicalInfo };
  radical?: RadicalInfo;
  showOverlay: boolean;
  /** Show the red pulses and emoji pills for free; English meanings still wait for X-Ray. */
  visualOnlyPreview?: boolean;
  direction?: "zh2ja" | "ja2zh" | "en";
  className?: string;
};

const CLIP_PATHS: Record<RadicalPosition, string> = {
  left: "inset(0 50% 0 0)",
  right: "inset(0 0 0 50%)",
  top: "inset(0 0 50% 0)",
  bottom: "inset(50% 0 0 0)",
  whole: "inset(0 0 0 0)",
  "wrap-bl": "polygon(0 0, 32% 0, 32% 72%, 100% 72%, 100% 100%, 0 100%)",
  "inner-tr": "inset(0 0 28% 30%)",
  "wrap-tl": "polygon(0 0, 100% 0, 100% 30%, 30% 30%, 30% 100%, 0 100%)",
  "inner-br": "inset(28% 0 0 28%)",
  surround: "polygon(0 0, 100% 0, 100% 100%, 78% 100%, 78% 26%, 22% 26%, 22% 100%, 0 100%)",
  box: "polygon(0 0, 100% 0, 100% 100%, 0 100%, 0 0, 20% 20%, 20% 80%, 80% 80%, 80% 20%, 20% 20%)",
  center: "inset(24% 20% 12% 20%)",
};

const PULSE_MS = 950;

export function KanjiRadicalDisplay({
  word,
  radical,
  showOverlay,
  visualOnlyPreview = false,
  direction,
  className = "",
}: KanjiRadicalDisplayProps) {
  const showPulsesAndEmojis = showOverlay || visualOnlyPreview;
  const showEnglishText = showOverlay;
  const r = radical || word.radical;
  const chars = Array.from(word.form);
  const parts: RadicalPart[] = r?.parts?.length
    ? r.parts
    : r
      ? [{ charIndex: r.charIndex, glyph: r.glyph, icon: r.icon, name: r.name, meaning: r.breakdown, position: r.position }]
      : [];

  const [step, setStep] = useState(0);

  const cycling = showPulsesAndEmojis && parts.length > 1;

  useEffect(() => {
    if (!cycling) return;
    const id = window.setInterval(() => {
      setStep((s) => (s + 1) % parts.length);
    }, PULSE_MS);
    return () => {
      window.clearInterval(id);
      setStep(0);
    };
  }, [cycling, parts.length, word.form]);

  const activeIdx = cycling ? step % parts.length : 0;
  const activePart = parts[activeIdx];

  return (
    <div className="flex flex-col items-center gap-2">
      <div
        className={`relative inline-flex items-center justify-center rounded-2xl bg-zinc-900 px-6 py-3 shadow-md ${className}`}
      >
        {chars.map((ch, idx) => {
          const isTarget = showPulsesAndEmojis && !!activePart && activePart.charIndex === idx;
          return (
            <span key={idx} className="relative inline-block leading-none">
              <span className="kanji-display block text-white select-none">{ch}</span>
              {isTarget && activePart && (
                <>
                  <span
                    aria-hidden="true"
                    style={{ clipPath: CLIP_PATHS[activePart.position] }}
                    className="kanji-display block absolute inset-0 z-10 text-red-500 animate-ping [animation-duration:550ms] pointer-events-none select-none"
                  >
                    {ch}
                  </span>
                  <span
                    aria-hidden="true"
                    style={{ clipPath: CLIP_PATHS[activePart.position] }}
                    className="kanji-display block absolute inset-0 z-20 text-red-500 animate-pulse [animation-duration:400ms] drop-shadow-[0_0_12px_rgba(239,68,68,0.95)] pointer-events-none select-none"
                  >
                    {ch}
                  </span>
                </>
              )}
            </span>
          );
        })}
      </div>

      {/* Alternating component pills with emoji + meaning */}
      {showPulsesAndEmojis && parts.length > 0 && (
        <div
          data-testid="xray-radical-hint"
          className="flex flex-wrap items-center justify-center gap-1.5 max-w-xs"
        >
          {parts.map((part, i) => {
            const isActive = i === activeIdx;
            const label =
              direction === "ja2zh"
                ? (part.zhMeaning ?? part.meaning)
                : (part.jaMeaning ?? part.meaning);
            return (
              <div
                key={`${part.glyph}-${i}`}
                data-active={isActive ? "true" : "false"}
                className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-[11px] font-semibold transition-all ${
                  isActive
                    ? "bg-red-600 text-white border-red-600 scale-105 shadow-xs"
                    : "bg-white/75 text-paper-ink/75 border-paper-ink/20"
                }`}
              >
                <span>{part.icon}</span>
                <span>{part.glyph}</span>
                {showEnglishText && <span className="opacity-90">({label})</span>}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
