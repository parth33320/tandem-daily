import { describe, it, expect, vi } from "vitest";
import { act, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import "@testing-library/jest-dom/vitest";
import { StartScreen } from "../components/StartScreen";
import { EndScreen } from "../components/EndScreen";
import { ErrorBoundary } from "../components/ErrorBoundary";
import { CluesDisplay } from "../components/CluesDisplay";
import { TrapBadge } from "../components/TrapBadge";

describe("StartScreen", () => {
  it("keeps the three direction radios and starts in the chosen direction", async () => {
    const user = userEvent.setup();
    const onStart = vi.fn();
    render(<StartScreen puzzleNumber={1} onStart={onStart} />);

    for (const dir of ["zh2ja", "ja2zh", "en"]) {
      const label = screen.getByTestId(`direction-${dir}`);
      const radio = label.querySelector('input[type="radio"]');
      expect(radio).not.toBeNull();
      expect(radio).toHaveAttribute("name", "direction");
    }
    expect(screen.getAllByRole("radio")).toHaveLength(3);
    expect(screen.getByRole("radio", { name: /Chinese to Japanese/ })).toBeChecked();

    await user.click(screen.getByTestId("direction-ja2zh"));
    expect(screen.getByRole("radio", { name: /Japanese to Chinese/ })).toBeChecked();

    await user.click(screen.getByTestId("start-button"));
    expect(onStart).toHaveBeenCalledWith("ja2zh", undefined);
  });

  it("shows a single start button and starts 'I speak neither' mode", async () => {
    const user = userEvent.setup();
    const onStart = vi.fn();
    render(<StartScreen puzzleNumber={1} onStart={onStart} />);
    expect(screen.getByRole("radio", { name: "I speak neither" })).toBeInTheDocument();
    expect(screen.getAllByRole("button")).toHaveLength(1);
    expect(screen.queryByText(/Practice Mode/)).not.toBeInTheDocument();
    await user.click(screen.getByTestId("direction-en"));
    await user.click(screen.getByTestId("start-button"));
    expect(onStart).toHaveBeenCalledWith("en", undefined);
  });

  it("switches to practice when today's puzzle was already played", async () => {
    const user = userEvent.setup();
    const onStart = vi.fn();
    render(<StartScreen puzzleNumber={1} onStart={onStart} alreadyPlayed />);
    expect(screen.getByText("Today's streak saved")).toBeInTheDocument();
    expect(screen.getByTestId("how-to-play")).toHaveTextContent("100 pts / card (500 max)");
    expect(screen.getByTestId("how-to-play")).toHaveTextContent("X-Ray unlocks English meanings");
    expect(screen.getByTestId("start-button")).toHaveTextContent("Play Again");
    await user.click(screen.getByTestId("start-button"));
    expect(onStart).toHaveBeenCalledWith("zh2ja", true);
  });
});

describe("EndScreen", () => {
  const daily = {
    puzzleNumber: 3,
    cards: [{ word: { relation: "true" } }, { word: { relation: "false" } }],
  };
  const answers = [
    { cardIdx: 0, choiceIdx: 0, correct: true },
    { cardIdx: 1, choiceIdx: 2, correct: false },
  ];

  it.each([
    [500, "Perfect!"],
    [300, "Good Job!"],
    [100, "Keep Learning!"],
  ])("titles a %i score as %s", (score, title) => {
    render(<EndScreen score={score} streak={1} answers={answers} daily={daily} onShare={vi.fn()} onPlayAgain={vi.fn()} />);
    expect(screen.getByRole("heading", { name: title })).toBeInTheDocument();
  });

  it("shows score, singular streak, emoji results and similarity", () => {
    render(<EndScreen score={100} streak={1} answers={answers} daily={daily} onShare={vi.fn()} onPlayAgain={vi.fn()} />);
    expect(screen.getByText("100/500")).toBeInTheDocument();
    expect(screen.getByText("1 day")).toBeInTheDocument();
    expect(screen.getByText("🟩🟥")).toBeInTheDocument();
    expect(screen.getByText("50%")).toBeInTheDocument();
  });

  it("walks the share button through loading and success", async () => {
    const user = userEvent.setup();
    let report: ((s: "loading" | "success" | "error", e?: string) => void) | undefined;
    render(
      <EndScreen
        score={0}
        streak={0}
        answers={[]}
        daily={daily}
        onShare={(cb) => {
          report = cb;
        }}
        onPlayAgain={vi.fn()}
      />
    );
    const share = screen.getByRole("button", { name: "Share Score to Comments" });
    await user.click(share);
    expect(share).toHaveTextContent("Posting...");
    expect(share).toBeDisabled();
    act(() => report?.("success"));
    expect(share).toHaveTextContent("Shared to Comments!");
  });

  it("shows the error message when sharing fails", async () => {
    const user = userEvent.setup();
    render(
      <EndScreen
        score={0}
        streak={0}
        answers={[]}
        daily={daily}
        onShare={(cb) => cb("error", "Share failed: 403")}
        onPlayAgain={vi.fn()}
      />
    );
    await user.click(screen.getByRole("button", { name: "Share Score to Comments" }));
    expect(screen.getByText(/Failed — Tap to Retry/)).toBeInTheDocument();
    expect(screen.getByText("Share failed: 403")).toBeInTheDocument();
  });
});

describe("small presentational pieces", () => {
  it("ErrorBoundary renders its children", () => {
    render(
      <ErrorBoundary>
        <p>child content</p>
      </ErrorBoundary>
    );
    expect(screen.getByText("child content")).toBeInTheDocument();
  });

  it("CluesDisplay renders nothing without clues and one pill per clue", () => {
    const { container, rerender } = render(<CluesDisplay clues={[]} />);
    expect(container).toBeEmptyDOMElement();
    rerender(<CluesDisplay clues={["私は_____を書いた。"]} />);
    expect(container.querySelectorAll(".clue-pill")).toHaveLength(1);
  });

  it("TrapBadge only appears for false friends in Visual Detective mode", () => {
    const { rerender } = render(<TrapBadge isEnMode isFalseFriend={false} />);
    expect(screen.queryByText(/False Friend Trap/)).not.toBeInTheDocument();
    rerender(<TrapBadge isEnMode={false} isFalseFriend />);
    expect(screen.queryByText(/False Friend Trap/)).not.toBeInTheDocument();
    rerender(<TrapBadge isEnMode isFalseFriend />);
    expect(screen.getByText(/False Friend Trap/)).toBeInTheDocument();
  });
});
