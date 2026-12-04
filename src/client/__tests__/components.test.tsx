import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import "@testing-library/jest-dom/vitest";
import { TargetLanguagePrompt } from "../components/TargetLanguagePrompt";
import { LifelineBar } from "../components/LifelineBar";
import { KanjiRadicalDisplay } from "../components/KanjiRadicalDisplay";
import { ChoiceButtons } from "../components/ChoiceButtons";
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
  it("renders four named lifelines and invokes the matching handler", async () => {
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
    expect(screen.getByRole("button", { name: "X-Ray" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Hint" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Poll" })).toBeInTheDocument();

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
    expect(screen.getByRole("button", { name: "X-Ray" })).toBeDisabled();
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
    expect(badge).toHaveTextContent("Water");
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