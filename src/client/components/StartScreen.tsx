import { useState } from "react";
import type { Direction } from "@/shared/api";

interface StartScreenProps {
  puzzleNumber: number;
  onStart: (direction: Direction, practiceMode?: boolean) => void;
  alreadyPlayed?: boolean;
  onCreateRoom?: (direction: Direction) => void;
  onJoinRoom?: (code: string, direction: Direction) => void;
}

export function StartScreen({
  onStart,
  alreadyPlayed,
  onCreateRoom,
  onJoinRoom,
}: StartScreenProps) {
  const [direction, setDirection] = useState<Direction>("zh2ja");
  const [menuOpen, setMenuOpen] = useState(false);
  const [rulesOpen, setRulesOpen] = useState(false);
  const [roomCode, setRoomCode] = useState("");

  return (
    <div
      className="h-full w-full flex flex-col items-center justify-center px-4 py-4 overflow-y-auto relative"
      style={{ background: "var(--scene)" }}
    >
      {/* Top Bar with Hamburger Menu Dropdown (matching web103 SiteNav) */}
      <div className="w-full max-w-md flex items-center justify-end mb-2 relative z-30">
        <button
          type="button"
          data-testid="menu-button"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((o) => !o)}
          className="glass rounded-full px-3.5 py-1.5 text-xs font-semibold text-gold hover:bg-white/10 transition cursor-pointer"
        >
          {menuOpen ? "✕ Close" : "☰ Menu"}
        </button>

        {menuOpen && (
          <div
            role="menu"
            className="absolute right-0 top-full mt-1.5 w-44 rounded-2xl bg-zinc-900/95 border border-gold/30 shadow-xl py-1.5 text-left z-40"
          >
            <button
              type="button"
              role="menuitem"
              data-testid="menu-how-to-play"
              onClick={() => {
                setMenuOpen(false);
                setRulesOpen(true);
              }}
              className="w-full px-4 py-2 text-xs font-semibold text-white hover:bg-primary/20 flex items-center gap-2 cursor-pointer"
            >
              <span>❔</span>
              <span>How to Play</span>
            </button>
          </div>
        )}
      </div>

      {/* Clean Uncluttered Main Card */}
      <div className="glass rounded-3xl p-6 sm:p-9 max-w-md w-full text-center space-y-5">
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

        {/* Direction Radios */}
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

        {/* Single Gold Start / Play Again CTA */}
        <button
          type="button"
          onClick={() => onStart(direction, alreadyPlayed)}
          className="w-full cursor-pointer bg-primary text-primary-foreground font-sans font-semibold py-3.5 rounded-full text-base shadow-[0_4px_20px_-4px_oklch(0.78_0.13_80/0.5)] hover:brightness-110 transition-all duration-200 focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background"
          data-testid="start-button"
        >
          {alreadyPlayed ? "Play Again" : "Start Game"}
        </button>

        {/* Live Multiplayer Room Controls */}
        {onCreateRoom && onJoinRoom && (
          <div className="pt-3 border-t border-white/15 space-y-2">
            <button
              type="button"
              data-testid="create-room-button"
              onClick={() => onCreateRoom(direction)}
              className="w-full cursor-pointer border border-primary/60 text-gold font-sans font-semibold py-2 rounded-full text-xs hover:bg-primary/15 transition"
            >
              🎴 Create Live Multiplayer Room
            </button>
            <div className="flex gap-1.5">
              <input
                data-testid="join-room-input"
                value={roomCode}
                onChange={(e) => setRoomCode(e.target.value.toUpperCase())}
                maxLength={6}
                placeholder="Room code"
                className="flex-1 rounded-full bg-black/35 border border-white/20 px-3.5 py-1.5 text-xs text-white uppercase tracking-widest outline-none"
              />
              <button
                type="button"
                data-testid="join-room-button"
                disabled={roomCode.trim().length < 3}
                onClick={() => onJoinRoom(roomCode, direction)}
                className="px-4 py-1.5 rounded-full bg-white/15 text-white text-xs font-semibold hover:bg-white/25 disabled:opacity-40 cursor-pointer"
              >
                Join
              </button>
            </div>
          </div>
        )}
      </div>

      {/* How to Play Modal (opened from ☰ Menu -> How to Play) */}
      {rulesOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="how-to-play-title"
          data-testid="how-to-play"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4"
        >
          <div className="glass rounded-3xl p-5 sm:p-6 max-w-md w-full text-center text-white space-y-3 border border-gold/40 shadow-2xl max-h-[85vh] overflow-y-auto relative">
            <button
              type="button"
              data-testid="close-how-to-play"
              onClick={() => setRulesOpen(false)}
              className="absolute right-4 top-4 rounded-full px-2.5 py-1 text-xs bg-white/10 hover:bg-white/20 cursor-pointer"
            >
              ✕
            </button>

            <h2 id="how-to-play-title" className="font-display text-2xl font-bold gold-text text-center">
              How to Play
            </h2>

            <div className="space-y-2.5 text-xs text-white/90 leading-relaxed text-center">
              <p>
                <strong className="text-gold">1. Scoring &amp; Top HUD (500 max):</strong> Each of the 5 cards starts at <strong className="text-amber-200">+100 pts</strong> (shown at the top of the screen) and drops as you use lifelines. Your cumulative total (<strong className="text-white">Score: X/500</strong>) updates live at the top throughout gameplay.
              </p>
              <p>
                <strong className="text-gold">2. 15s Timer (Toggle ON / OFF):</strong> Each card has a 15-second countdown at the top that pauses briefly when you use a lifeline. Use the switch next to the timer anytime to toggle it <strong className="text-emerald-300">ON</strong> or <strong className="text-zinc-300">OFF</strong>.
              </p>
              <p>
                <strong className="text-gold">3. Lifelines &amp; Point Deductions:</strong> Using <strong className="text-white">✂️ 50/50 (−20 pts)</strong> eliminates 2 wrong options, <strong className="text-white">🔬 Observe Writing (−20 pts)</strong> pulses the character’s radicals and reveals their English meanings, and <strong className="text-white">💡 Hint (−15 pts)</strong> reveals a fill-in-the-blank context sentence.
              </p>
              <p>
                <strong className="text-gold">4. True, False &amp; Half Friends:</strong> Chinese and Japanese share characters, but meanings can match (<em>True Friend</em>), partially overlap (<em>Half Friend</em>), or mean something completely different (<em>False Friend</em>).
              </p>
              <p>
                <strong className="text-gold">5. I Speak Neither Mode:</strong> Radical emojis and red pulses show for free on every card; clicking <strong className="text-white">🔬 Observe Writing</strong> unlocks the English radical meanings.
              </p>
            </div>

            <button
              type="button"
              onClick={() => setRulesOpen(false)}
              className="w-full bg-primary text-primary-foreground font-semibold py-2.5 rounded-full text-sm cursor-pointer mt-2"
            >
              Got it
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
