interface KanjiRadicalDisplayProps {
  word: {
    form: string;
    radical?: {
      charIndex: number;
      glyph: string;
      icon: string;
      name: string;
      position: "left" | "top" | "whole";
      breakdown: string;
    };
  };
  radical?: {
    charIndex: number;
    glyph: string;
    icon: string;
    name: string;
    position: "left" | "top" | "whole";
    breakdown: string;
  };
  showOverlay: boolean;
  className?: string;
}

export function KanjiRadicalDisplay({
  word,
  radical,
  showOverlay,
  className = "",
}: KanjiRadicalDisplayProps) {
  const r = radical || word.radical;
  const chars = Array.from(word.form);

  const clipForPosition = (pos: "left" | "top" | "whole") => {
    if (pos === "left") return "inset(0 50% 0 0)";
    if (pos === "top") return "inset(0 0 50% 0)";
    return "inset(0 0 0 0)";
  };

  return (
    <div className="flex flex-col items-center gap-2">
      <div
        className={`relative inline-flex items-center justify-center rounded-2xl bg-zinc-900 px-6 py-3 shadow-md ${className}`}
      >
        {chars.map((ch, idx) => {
          const isTarget = showOverlay && r && r.charIndex === idx;
          return (
            <span key={idx} className="relative inline-block leading-none">
              <span className="kanji-display block text-white select-none">
                {ch}
              </span>
              {isTarget && r && (
                <>
                  <span
                    aria-hidden="true"
                    style={{ clipPath: clipForPosition(r.position) }}
                    className="kanji-display block absolute inset-0 z-10 text-red-500 animate-ping [animation-duration:600ms] pointer-events-none select-none"
                  >
                    {ch}
                  </span>
                  <span
                    aria-hidden="true"
                    style={{ clipPath: clipForPosition(r.position) }}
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

      {showOverlay && r && (
        <div
          data-testid="xray-radical-hint"
          className="inline-flex items-center gap-1.5 rounded-full bg-red-500/15 border border-red-500/40 px-3 py-1 text-xs font-semibold text-red-700"
        >
          <span className="text-base leading-none">{r.icon}</span>
          <span>{r.name}</span>
        </div>
      )}
    </div>
  );
}