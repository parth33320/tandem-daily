import { describe, it, expect, vi } from "vitest";
import { act, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import "@testing-library/jest-dom/vitest";
import { TargetLanguagePrompt } from "../components/TargetLanguagePrompt";
import { LifelineBar } from "../components/LifelineBar";
import { KanjiRadicalDisplay } from "../components/KanjiRadicalDisplay";
import { ChoiceButtons } from "../components/ChoiceButtons";
import { CardView } from "../components/CardView";
import { RevealView } from "../components/RevealView";
import { EndScreen } from "../components/EndScreen";
import type { RoundContent, Word } from "@/shared/game/content";

const word: Word = {
  id: 1,
  form: "海",
  zhForm: "海",
  reading: "umi",
  pinyin: "hǎi",
  ja: "sea",
  zh: "sea",
  relation: "true",
  category: "nature",
  example: "",
  facts: [],
  radical: {
    charIndex: 0,
    glyph: "氵",
    icon: "💧",
    name: "Water",
    position: "left",
    breakdown: "water radical",
  },
};

const card: RoundContent = {
  options: ["alpha", "beta", "gamma", "delta"],
  correct: 0,
  drop: [],
  word,
  zh: { options: ["甲", "乙", "丙", "丁"], correct: 1, drop: [] },
};

const lifelineProps = {
  worthFiftyFifty: 80,
  worthXRay: 80,
  worthTwentyQuestions: 85,
  worthAskSubreddit: 80,
};

describe("TargetLanguagePrompt", () => {
  it("renders the label for the active direction mode", () => {
    const { rerender } = render(<TargetLanguagePrompt direction="zh2ja" directionMode="zh2ja" />);
    expect(screen.getByText("Guess the JAPANESE meaning")).toBeInTheDocument();

    rerender(<TargetLanguagePrompt direction="zh2ja" directionMode="ja2zh" />);
    expect(screen.getByText("Guess the CHINESE meaning")).toBeInTheDocument();

    rerender(<TargetLanguagePrompt direction="en" directionMode="en" />);
    expect(screen.getByText("Guess the MEANING from form")).toBeInTheDocument();
  });
});

describe("LifelineBar", () => {
  it("renders three named lifelines and invokes the matching handler", async () => {
    const user = userEvent.setup();
    const handlers = {
      onFiftyFifty: vi.fn(),
      onXRay: vi.fn(),
      onTwentyQuestions: vi.fn(),
      onAskSubreddit: vi.fn(),
    };
    render(
      <LifelineBar
        canFiftyFifty
        canXRay
        canTwentyQuestions
        canAskSubreddit
        {...handlers}
        {...lifelineProps}
      />
    );

    expect(screen.getByRole("button", { name: "50/50" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Observe Writing" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Hint" })).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: "Hint" }));
    expect(handlers.onTwentyQuestions).toHaveBeenCalledTimes(1);
  });

  it("disables lifelines that are unavailable", () => {
    render(
      <LifelineBar
        canFiftyFifty={false}
        canXRay={false}
        canTwentyQuestions={false}
        canAskSubreddit={false}
        onFiftyFifty={vi.fn()}
        onXRay={vi.fn()}
        onTwentyQuestions={vi.fn()}
        onAskSubreddit={vi.fn()}
        {...lifelineProps}
      />
    );
    expect(screen.getByRole("button", { name: "Observe Writing" })).toBeDisabled();
    expect(screen.getByRole("button", { name: "50/50" })).toBeDisabled();
  });
});

describe("KanjiRadicalDisplay", () => {
  it("shows the radical badge only when the overlay is enabled", () => {
    const { rerender } = render(<KanjiRadicalDisplay word={word} showOverlay={false} />);
    expect(screen.queryByTestId("xray-radical-hint")).not.toBeInTheDocument();

    rerender(<KanjiRadicalDisplay word={word} showOverlay />);
    const badge = screen.getByTestId("xray-radical-hint");
    expect(badge).toBeInTheDocument();
    // Without `parts`, the single radical falls back to glyph + breakdown.
    expect(badge).toHaveTextContent("氵");
    expect(badge).toHaveTextContent("water radical");
  });

  it("alternates the highlighted pill between multi-part components", () => {
    vi.useFakeTimers();
    try {
      const radical = word.radical;
      if (!radical) throw new Error("fixture word must have a radical");
      const multi: Word = {
        ...word,
        radical: {
          ...radical,
          parts: [
            { charIndex: 0, glyph: "氵", icon: "💧", name: "Water", meaning: "water", position: "left" },
            { charIndex: 0, glyph: "毎", icon: "🌊", name: "Every", meaning: "vast / every", position: "right" },
          ],
        },
      };
      render(<KanjiRadicalDisplay word={multi} showOverlay />);
      const pills = () => Array.from(screen.getByTestId("xray-radical-hint").children);
      expect(pills()).toHaveLength(2);
      expect(pills().map((p) => p.getAttribute("data-active"))).toEqual(["true", "false"]);
      act(() => {
        vi.advanceTimersByTime(950);
      });
      expect(pills().map((p) => p.getAttribute("data-active"))).toEqual(["false", "true"]);
      act(() => {
        vi.advanceTimersByTime(950);
      });
      expect(pills().map((p) => p.getAttribute("data-active"))).toEqual(["true", "false"]);
    } finally {
      vi.useRealTimers();
    }
  });
});

describe("ChoiceButtons", () => {
  it("renders a vertical panel with four answer options and reports selection", async () => {
    const user = userEvent.setup();
    const onSelect = vi.fn();
    render(
      <ChoiceButtons card={card} direction="zh2ja" eliminatedIndices={[]} onSelect={onSelect} disabled={false} />
    );

    expect(screen.getByTestId("choices-panel")).toBeInTheDocument();
    for (let i = 0; i < 4; i++) {
      expect(screen.getByTestId(`answer-option-${i}`)).toBeInTheDocument();
    }

    await user.click(screen.getByTestId("answer-option-2"));
    expect(onSelect).toHaveBeenCalledWith(2);
  });

  it("disables eliminated options", () => {
    render(
      <ChoiceButtons card={card} direction="zh2ja" eliminatedIndices={[1, 3]} onSelect={vi.fn()} disabled={false} />
    );
    expect(screen.getByTestId("answer-option-1")).toBeDisabled();
    expect(screen.getByTestId("answer-option-3")).toBeDisabled();
    expect(screen.getByTestId("answer-option-0")).toBeEnabled();
  });
});

const baseCardProps = {
  card,
  direction: "zh2ja" as const,
  timer: 15,
  timerEnabled: true,
  onToggleTimer: vi.fn(),
  onFiftyFifty: vi.fn(),
  onXRay: vi.fn(),
  onTwentyQuestions: vi.fn(),
  onAskSubreddit: vi.fn(),
  canFiftyFifty: true,
  canXRay: true,
  canTwentyQuestions: true,
  canAskSubreddit: true,
  showRadicalOverlay: false,
  showClues: [],
  showCommunityStats: false,
  communityStats: undefined,
  directionMode: "zh2ja" as const,
  score: 0,
};

describe("ChoiceButtons community poll", () => {
  const renderChoices = (
    stats: { [choice: string]: number } | undefined,
    direction: "zh2ja" | "ja2zh" = "zh2ja"
  ) =>
    render(
      <ChoiceButtons
        card={card}
        direction={direction}
        eliminatedIndices={[]}
        onSelect={vi.fn()}
        disabled={false}
        stats={stats}
      />
    );

  it("shows a deterministic fallback distribution when there are no votes yet", () => {
    renderChoices({});
    // card.correct === 0 → fallback 54/26/12/8 on options A/B/C/D
    expect(screen.getByTestId("answer-option-0")).toHaveTextContent("54%");
    expect(screen.getByTestId("answer-option-1")).toHaveTextContent("26%");
    expect(screen.getByTestId("answer-option-2")).toHaveTextContent("12%");
    expect(screen.getByTestId("answer-option-3")).toHaveTextContent("8%");
  });

  it("anchors the fallback on the Chinese correct index in ja2zh mode", () => {
    renderChoices({}, "ja2zh");
    // card.zh.correct === 1
    expect(screen.getByTestId("answer-option-1")).toHaveTextContent("54%");
    expect(screen.getByTestId("answer-option-0")).toHaveTextContent("8%");
  });

  it("hides the % pills until the Poll lifeline is used", () => {
    renderChoices(undefined);
    for (let i = 0; i < 4; i++) {
      expect(screen.getByTestId(`answer-option-${i}`).textContent).not.toMatch(/\d+%/);
    }
  });

  it("prefers real votes over the fallback when present", () => {
    renderChoices({ "0": 1, "1": 1, "2": 1, "3": 1 });
    // 1/4 each → 25%
    for (let i = 0; i < 4; i++) {
      expect(screen.getByTestId(`answer-option-${i}`)).toHaveTextContent("25%");
    }
    expect(screen.queryByText("54%")).not.toBeInTheDocument();
  });
});

describe("CardView", () => {
  it("no longer renders the separate Community Picks box", () => {
    render(<CardView {...baseCardProps} showCommunityStats communityStats={{ "0": 3 }} />);
    expect(screen.queryByText("Community Picks")).not.toBeInTheDocument();
    expect(screen.getByTestId("question-card")).toBeInTheDocument();
  });

  it("shows the Chinese form in ja2zh and the Japanese form in en mode", () => {
    const falseCard: RoundContent = { ...card, word: { ...word, form: "手紙", zhForm: "手纸", relation: "false" } };
    const { rerender } = render(<CardView {...baseCardProps} card={falseCard} direction="ja2zh" directionMode="ja2zh" />);
    expect(screen.getByText("纸")).toBeInTheDocument();
    rerender(<CardView {...baseCardProps} card={falseCard} direction="en" directionMode="en" />);
    expect(screen.getByText("紙")).toBeInTheDocument();
  });

  it("renders the timer readout and the 20-Q clue pill", () => {
    const { rerender } = render(<CardView {...baseCardProps} timer={4} showClues={["海は_____"]} />);
    expect(screen.getByText(/\b4s$/)).toHaveClass("animate-pulse");
    expect(screen.getByText(/海は_____/)).toBeInTheDocument();
    rerender(<CardView {...baseCardProps} timerEnabled={false} />);
    expect(screen.getByText(/OFF$/)).toBeInTheDocument();
    expect(screen.getByRole("switch", { name: "Enable timer" })).toBeInTheDocument();
  });

  it("shows the card's remaining worth and the running score in the HUD", () => {
    const { rerender } = render(<CardView {...baseCardProps} score={240} />);
    expect(screen.getByTestId("card-worth-pill")).toHaveTextContent("+100 pts");
    expect(screen.getByTestId("cumulative-score-pill")).toHaveTextContent("Score: 240/500");

    // 50/50 (-20) + Hint (-15) used.
    rerender(
      <CardView {...baseCardProps} canFiftyFifty={false} canTwentyQuestions={false} score={240} />
    );
    expect(screen.getByTestId("card-worth-pill")).toHaveTextContent("+65 pts");
  });

  it("only charges X-Ray in the worth pill once the overlay is actually shown", () => {
    // canXRay is also false when the word has no radical; that must not cost points.
    const { rerender } = render(<CardView {...baseCardProps} canXRay={false} showRadicalOverlay={false} />);
    expect(screen.getByTestId("card-worth-pill")).toHaveTextContent("+100 pts");
    rerender(<CardView {...baseCardProps} canXRay={false} showRadicalOverlay />);
    expect(screen.getByTestId("card-worth-pill")).toHaveTextContent("+80 pts");
  });

  it("in I-speak-neither mode prompts in the resolved language and previews radicals for free", () => {
    const { rerender } = render(<CardView {...baseCardProps} direction="ja2zh" directionMode="en" />);
    expect(screen.getByText("Guess the CHINESE meaning")).toBeInTheDocument();
    const hint = screen.getByTestId("xray-radical-hint");
    expect(hint).toHaveTextContent("💧");
    expect(hint).not.toHaveTextContent("water radical");

    rerender(<CardView {...baseCardProps} direction="ja2zh" directionMode="en" showRadicalOverlay />);
    expect(screen.getByTestId("xray-radical-hint")).toHaveTextContent("water radical");
  });

  it("keeps radicals hidden until X-Ray in the language modes", () => {
    render(<CardView {...baseCardProps} direction="zh2ja" directionMode="zh2ja" />);
    expect(screen.getByText("Guess the JAPANESE meaning")).toBeInTheDocument();
    expect(screen.queryByTestId("xray-radical-hint")).not.toBeInTheDocument();
  });
});

describe("RevealView", () => {
  it("shows a compact Correct pill without repeating the answer text", () => {
    render(
      <RevealView
        card={card}
        selectedIdx={0}
        correct
        stats={undefined}
        directionMode="zh2ja"
        onNext={vi.fn()}
        isLastCard={false}
      />
    );
    expect(screen.getByText("Correct!")).toBeInTheDocument();
    expect(screen.getByText("Japanese")).toBeInTheDocument();
    expect(screen.getByText("Chinese")).toBeInTheDocument();
    // The chosen option label must not be echoed in the reveal.
    expect(screen.queryByText("alpha")).not.toBeInTheDocument();
    expect(screen.getByTestId("next-card-button")).toBeInTheDocument();
  });

  it("shows Wrong in red for an incorrect pick", () => {
    render(
      <RevealView
        card={card}
        selectedIdx={1}
        correct={false}
        stats={undefined}
        directionMode="zh2ja"
        onNext={vi.fn()}
        isLastCard
      />
    );
    expect(screen.getByText("Wrong")).toBeInTheDocument();
    expect(screen.getByTestId("next-card-button")).toHaveTextContent("See Final Score");
  });

  it("does not echo the chosen answer in ja2zh mode either", () => {
    render(
      <RevealView card={card} selectedIdx={1} correct directionMode="ja2zh" onNext={vi.fn()} isLastCard={false} />
    );
    expect(screen.queryByText("乙")).not.toBeInTheDocument();
    expect(screen.queryByText(/Your (pick|answer)/)).not.toBeInTheDocument();
  });

  it("shows the shared word once with both readings and meanings", () => {
    const w: Word = { ...word, form: "手紙", reading: "tegami", pinyin: "shǒuzhǐ", ja: "letter", zh: "toilet paper" };
    render(
      <RevealView card={{ ...card, word: w }} selectedIdx={0} correct directionMode="zh2ja" onNext={vi.fn()} isLastCard={false} />
    );
    expect(screen.getByTestId("reveal-word")).toHaveTextContent("手紙");
    expect(screen.getAllByText("手紙")).toHaveLength(1);
    for (const t of ["tegami", "shǒuzhǐ", "letter", "toilet paper"]) {
      expect(screen.getByText(t)).toBeInTheDocument();
    }
  });

  it("lists every radical part and the fun fact in the combined box", () => {
    const radical = word.radical;
    if (!radical) throw new Error("fixture word must have a radical");
    const w: Word = {
      ...word,
      facts: ["海 is the same in both languages."],
      radical: {
        ...radical,
        parts: [
          { charIndex: 0, glyph: "氵", icon: "💧", name: "Water", meaning: "water", position: "left" },
          { charIndex: 0, glyph: "毎", icon: "🌊", name: "Every", meaning: "vast / every", position: "right" },
        ],
      },
    };
    render(
      <RevealView card={{ ...card, word: w }} selectedIdx={0} correct directionMode="zh2ja" onNext={vi.fn()} isLastCard={false} />
    );
    const radicals = screen.getByTestId("reveal-radicals");
    expect(radicals).toHaveTextContent("Radicals in 海");
    expect(radicals).toHaveTextContent("(water)");
    expect(radicals).toHaveTextContent("(vast / every)");
    expect(screen.getByTestId("reveal-fun-fact")).toHaveTextContent("海 is the same in both languages.");
  });

  it("falls back to the radical breakdown and hides an empty fun fact", () => {
    render(
      <RevealView card={card} selectedIdx={0} correct={false} directionMode="zh2ja" onNext={vi.fn()} isLastCard={false} />
    );
    expect(screen.getByTestId("reveal-radicals")).toHaveTextContent("Water — water radical");
    expect(screen.queryByTestId("reveal-fun-fact")).not.toBeInTheDocument();
  });

  it("centers the relation and result pills and uses white section headers", () => {
    render(
      <RevealView card={{ ...card, word: { ...word, facts: ["fact"] } }} selectedIdx={0} correct={false} directionMode="zh2ja" onNext={vi.fn()} isLastCard={false} />
    );
    const status = screen.getByTestId("reveal-status");
    expect(status).toHaveClass("justify-center");
    expect(status).toHaveTextContent("True Friend");
    expect(status).toHaveTextContent("Wrong");
    expect(screen.getByText("Radicals in 海")).toHaveClass("text-white");
    expect(screen.getByText(/Fun Fact/)).toHaveClass("text-white");
  });

  it("labels the relation and calls onNext", async () => {
    const user = userEvent.setup();
    const onNext = vi.fn();
    const w: Word = { ...word, relation: "partial" };
    render(
      <RevealView card={{ ...card, word: w }} selectedIdx={0} correct directionMode="zh2ja" onNext={onNext} isLastCard={false} />
    );
    expect(screen.getByText("Half Friend")).toBeInTheDocument();
    await user.click(screen.getByTestId("next-card-button"));
    expect(onNext).toHaveBeenCalledTimes(1);
  });
});

describe("EndScreen", () => {
  const daily = { puzzleNumber: 1, cards: [{ word: { relation: "true" } }] };

  it("renders the score, share, and play-again controls", async () => {
    const user = userEvent.setup();
    const onShare = vi.fn();
    const onPlayAgain = vi.fn();
    render(
      <EndScreen
        score={500}
        streak={3}
        answers={[{ cardIdx: 0, choiceIdx: 0, correct: true }]}
        daily={daily}
        onShare={onShare}
        onPlayAgain={onPlayAgain}
      />
    );

    expect(screen.getByText("Perfect!")).toBeInTheDocument();
    expect(screen.getByText("500/500")).toBeInTheDocument();

    await user.click(screen.getByText("Share Score to Comments"));
    expect(onShare).toHaveBeenCalledTimes(1);

    await user.click(screen.getByTestId("play-again-button"));
    expect(onPlayAgain).toHaveBeenCalledTimes(1);
  });
});

describe("direction-aware radical meanings", () => {
  const divergentPart = {
    charIndex: 0,
    glyph: "氵",
    icon: "💧",
    name: "Water",
    meaning: "water",
    jaMeaning: "water",
    zhMeaning: "soda",
    position: "left" as const,
  };
  const divergentRadical = {
    charIndex: 0,
    glyph: "氵",
    icon: "💧",
    name: "Water",
    meaning: "water",
    jaMeaning: "water",
    zhMeaning: "soda",
    position: "left" as const,
    breakdown: "water",
    parts: [divergentPart],
  };

  it("KanjiRadicalDisplay shows the target-language meaning on each pill", () => {
    const { rerender } = render(
      <KanjiRadicalDisplay
        word={{ form: "汽", radical: divergentRadical }}
        radical={divergentRadical}
        showOverlay
        direction="ja2zh"
      />
    );
    expect(screen.getByTestId("xray-radical-hint")).toHaveTextContent("(soda)");

    rerender(
      <KanjiRadicalDisplay
        word={{ form: "汽", radical: divergentRadical }}
        radical={divergentRadical}
        showOverlay
        direction="zh2ja"
      />
    );
    expect(screen.getByTestId("xray-radical-hint")).toHaveTextContent("(water)");
  });

  it("RevealView shows both JP and CN meanings when they diverge", () => {
    const divergentCard: RoundContent = { ...card, word: { ...word, radical: divergentRadical } };
    render(
      <RevealView
        card={divergentCard}
        selectedIdx={0}
        correct
        stats={undefined}
        directionMode="zh2ja"
        onNext={vi.fn()}
        isLastCard={false}
      />
    );
    expect(screen.getByText(/JP: water · CN: soda/)).toBeInTheDocument();
  });
});
