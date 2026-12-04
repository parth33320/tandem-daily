interface LifelineBarProps {
  canFiftyFifty: boolean;
  canXRay: boolean;
  canTwentyQuestions: boolean;
  canAskSubreddit: boolean;
  onFiftyFifty: () => void;
  onXRay: () => void;
  onTwentyQuestions: () => void;
  onAskSubreddit: () => void;
  worthFiftyFifty: number;
  worthXRay: number;
  worthTwentyQuestions: number;
  worthAskSubreddit: number;
}

export function LifelineBar({
  canFiftyFifty,
  canXRay,
  canTwentyQuestions,
  canAskSubreddit,
  onFiftyFifty,
  onXRay,
  onTwentyQuestions,
  onAskSubreddit,
}: LifelineBarProps) {
  const items = [
    {
      id: "lifeline-5050",
      icon: "✂️",
      name: "50/50",
      cost: "-20",
      enabled: canFiftyFifty,
      onClick: onFiftyFifty,
    },
    {
      id: "lifeline-xray",
      icon: "🔬",
      name: "Observe Writing",
      cost: "-20",
      enabled: canXRay,
      onClick: onXRay,
    },
    {
      id: "lifeline-20q",
      icon: "💡",
      name: "Hint",
      cost: "-15",
      enabled: canTwentyQuestions,
      onClick: onTwentyQuestions,
    },
    {
      id: "lifeline-poll",
      icon: "📊",
      name: "Poll",
      cost: "-20",
      enabled: canAskSubreddit,
      onClick: onAskSubreddit,
    },
  ];

  return (
    <div className="mt-2 pt-2 border-t border-paper-ink/15 flex flex-col items-center gap-1.5 relative z-20">
      <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-paper-ink/55">
        Lifelines
      </span>
      <div className="flex items-center justify-center gap-2">
        {items.map((item) => (
          <div key={item.id} className="relative group">
            <button
              type="button"
              onClick={item.onClick}
              disabled={!item.enabled}
              aria-label={item.name}
              data-testid={item.id}
              className="inline-flex items-center gap-1 rounded-full border border-paper-ink/20 bg-white/80 px-2.5 py-1 text-xs font-semibold text-paper-ink shadow-xs transition hover:bg-primary/20 cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
            >
              <span className="text-base leading-none">{item.icon}</span>
              <span className="text-[11px] font-bold text-rose-700">{item.cost}</span>
            </button>

            <div
              role="tooltip"
              className="pointer-events-none opacity-0 group-hover:opacity-100 group-focus-within:opacity-100 transition-opacity duration-150 absolute left-1/2 -translate-x-1/2 bottom-full mb-1.5 z-50 whitespace-nowrap rounded-md bg-zinc-900 text-white text-[11px] font-medium px-2 py-0.5 shadow-md"
            >
              {item.name} ({item.cost})
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}