interface TargetLanguagePromptProps {
  direction: "zh2ja" | "ja2zh" | "en";
  directionMode: "zh2ja" | "ja2zh" | "en";
}

const labels: Record<"zh2ja" | "ja2zh" | "en", string> = {
  zh2ja: "Guess the JAPANESE meaning",
  ja2zh: "Guess the CHINESE meaning",
  en: "Guess the MEANING from form",
};

export function TargetLanguagePrompt({ direction, directionMode }: TargetLanguagePromptProps) {
  const label = labels[directionMode] || labels[direction];

  return (
    <div className="mb-3 flex justify-center w-full text-center">
      <span className="inline-flex items-center justify-center px-3.5 py-1.5 rounded-full bg-primary/15 border border-primary/30 text-amber-900 text-xs sm:text-sm font-semibold font-sans uppercase tracking-wide">
        {label}
      </span>
    </div>
  );
}