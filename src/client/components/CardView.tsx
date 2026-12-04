import type { RoundContent } from "@/lib/content";
import { KanjiRadicalDisplay } from "./KanjiRadicalDisplay";
import { TargetLanguagePrompt } from "./TargetLanguagePrompt";
import { TrapBadge } from "./TrapBadge";
import { CluesDisplay } from "./CluesDisplay";
import { CommunityStatsDisplay } from "./CommunityStatsDisplay";
import { LifelineBar } from "./LifelineBar";

interface CardViewProps {
  card: RoundContent;
  direction: "zh2ja" | "ja2zh" | "en";
  timer: number;
  timerEnabled: boolean;
  onToggleTimer: () => void;
  onFiftyFifty: () => void;
  onXRay: () => void;
  onTwentyQuestions: () => void;
  onAskSubreddit: () => void;
  canFiftyFifty: boolean;
  canXRay: boolean;
  canTwentyQuestions: boolean;
  canAskSubreddit: boolean;
  showRadicalOverlay: boolean;
  showClues: string[];
  communityStats: { [choice: string]: number } | undefined;
  directionMode: "zh2ja" | "ja2zh" | "en";
}

export function CardView({
  card,
  direction,
  timer,
  timerEnabled,
  onToggleTimer,
  onFiftyFifty,
  onXRay,
  onTwentyQuestions,
  onAskSubreddit,
  canFiftyFifty,
  canXRay,
  canTwentyQuestions,
  canAskSubreddit,
  showRadicalOverlay,
  showClues,
  communityStats,
  directionMode,
}: CardViewProps) {
  const displayDir = direction === "en" ? "zh2ja" : direction;
  const targetWord = displayDir === "zh2ja" ? card.word.form : card.word.zhForm;
  const totalVotes = communityStats ? Object.values(communityStats).reduce((a, b) => a + b, 0) : 0;

  const isEnMode = directionMode === "en";
  const isFalseFriend = card.word.relation === "false";
  const radical = card.word.radical;

  return (
    <div className="flex flex-col items-center gap-2 w-full max-w-md">
      {/* Timer readout + Android toggle switch with hover tooltip */}
      <div className="flex items-center justify-center gap-2.5 mb-1">
        <span
          className={`text-xs sm:text-sm font-bold px-3 py-1 rounded-full bg-black/45 border border-white/15 ${
            timerEnabled && timer <= 5 && timer > 0 ? "text-red-400 animate-pulse" : "text-white"
          }`}
        >
          {timerEnabled ? `⏱️ ${timer}s` : "⏱️ OFF"}
        </span>

        <div className="relative group">
          <button
            type="button"
            role="switch"
            aria-checked={timerEnabled}
            aria-label={timerEnabled ? "Disable timer" : "Enable timer"}
            onClick={onToggleTimer}
            className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-primary ${
              timerEnabled ? "bg-emerald-500" : "bg-zinc-600"
            }`}
          >
            <span
              className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow-md transition duration-200 ${
                timerEnabled ? "translate-x-5" : "translate-x-0"
              }`}
            />
          </button>

          <div
            role="tooltip"
            className="pointer-events-none opacity-0 group-hover:opacity-100 group-focus-within:opacity-100 transition-opacity duration-150 absolute left-1/2 -translate-x-1/2 top-full mt-1.5 z-50 whitespace-nowrap rounded-lg bg-zinc-900 text-white text-[11px] font-medium px-2.5 py-1 shadow-lg border border-white/15"
          >
            {timerEnabled ? "Timer enabled — click to turn off" : "Timer disabled — click to turn on"}
          </div>
        </div>
      </div>

      <div className="w-full paper-card rounded-2xl p-3.5 sm:p-5 relative" data-testid="question-card">
        <TargetLanguagePrompt direction={direction} directionMode={directionMode} />

        <div className="flex items-center justify-center mb-3 relative">
          <KanjiRadicalDisplay
            word={radical ? { form: targetWord, radical } : { form: targetWord }}
            {...(radical ? { radical } : {})}
            showOverlay={showRadicalOverlay}
            className="font-[Noto_Serif_JP] text-4xl sm:text-5xl"
          />
        </div>

        <TrapBadge isEnMode={isEnMode} isFalseFriend={isFalseFriend} />

        <CluesDisplay clues={showClues} />

        <CommunityStatsDisplay
          options={card.options}
          stats={communityStats}
          totalVotes={totalVotes}
        />

        <LifelineBar
          canFiftyFifty={canFiftyFifty}
          canXRay={canXRay}
          canTwentyQuestions={canTwentyQuestions}
          canAskSubreddit={canAskSubreddit}
          onFiftyFifty={onFiftyFifty}
          onXRay={onXRay}
          onTwentyQuestions={onTwentyQuestions}
          onAskSubreddit={onAskSubreddit}
          worthFiftyFifty={80}
          worthXRay={80}
          worthTwentyQuestions={85}
          worthAskSubreddit={80}
        />
      </div>
    </div>
  );
}