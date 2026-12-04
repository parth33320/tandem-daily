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

  it("shows only the menu and start buttons and starts 'I speak neither' mode", async () => {
    const user = userEvent.setup();
    const onStart = vi.fn();
    render(<StartScreen puzzleNumber={1} onStart={onStart} />);
    expect(screen.getByRole("radio", { name: "I speak neither" })).toBeInTheDocument();
    expect(screen.getAllByRole("button").map((b) => b.dataset.testid)).toEqual(["menu-button", "start-button"]);
    expect(screen.queryByTestId("how-to-play")).not.toBeInTheDocument();
    expect(screen.queryByTestId("create-room-button")).not.toBeInTheDocument();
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
    expect(screen.getByTestId("start-button")).toHaveTextContent("Play Again");
    await user.click(screen.getByTestId("start-button"));
    expect(onStart).toHaveBeenCalledWith("zh2ja", true);
  });

  it("opens How to Play from the ☰ menu and closes it", async () => {
    const user = userEvent.setup();
    render(<StartScreen puzzleNumber={1} onStart={vi.fn()} />);
    const menu = screen.getByTestId("menu-button");
    expect(menu).toHaveAttribute("aria-expanded", "false");
    expect(screen.queryByRole("menu")).not.toBeInTheDocument();

    await user.click(menu);
    expect(menu).toHaveAttribute("aria-expanded", "true");
    expect(menu).toHaveTextContent("Close");
    await user.click(screen.getByTestId("menu-how-to-play"));

    // Choosing the item closes the dropdown and opens the modal.
    expect(screen.queryByRole("menu")).not.toBeInTheDocument();
    const dialog = screen.getByRole("dialog", { name: "How to Play" });
    expect(dialog).toHaveAttribute("data-testid", "how-to-play");
    expect(dialog).toHaveTextContent("+100 pts");
    expect(dialog).toHaveTextContent("Score: X/500");
    expect(dialog).toHaveTextContent("clicking 🔬 Observe Writing unlocks the English radical meanings");
    expect(dialog).toHaveTextContent("False Friend");

    await user.click(screen.getByTestId("close-how-to-play"));
    expect(screen.queryByTestId("how-to-play")).not.toBeInTheDocument();

    await user.click(menu);
    await user.click(screen.getByTestId("menu-how-to-play"));
    await user.click(screen.getByRole("button", { name: "Got it" }));
    expect(screen.queryByTestId("how-to-play")).not.toBeInTheDocument();
  });

  it("the menu button toggles the dropdown closed again", async () => {
    const user = userEvent.setup();
    render(<StartScreen puzzleNumber={1} onStart={vi.fn()} />);
    await user.click(screen.getByTestId("menu-button"));
    expect(screen.getByRole("menu")).toBeInTheDocument();
    await user.click(screen.getByTestId("menu-button"));
    expect(screen.queryByRole("menu")).not.toBeInTheDocument();
  });

  it("shows live room controls only when both room handlers are passed", async () => {
    const user = userEvent.setup();
    const onCreateRoom = vi.fn();
    const onJoinRoom = vi.fn();
    const { rerender } = render(<StartScreen puzzleNumber={1} onStart={vi.fn()} onCreateRoom={onCreateRoom} />);
    expect(screen.queryByTestId("create-room-button")).not.toBeInTheDocument();

    rerender(<StartScreen puzzleNumber={1} onStart={vi.fn()} onCreateRoom={onCreateRoom} onJoinRoom={onJoinRoom} />);
    await user.click(screen.getByTestId("direction-ja2zh"));
    await user.click(screen.getByTestId("create-room-button"));
    expect(onCreateRoom).toHaveBeenCalledWith("ja2zh");

    const join = screen.getByTestId("join-room-button");
    const input = screen.getByTestId("join-room-input");
    expect(join).toBeDisabled();
    await user.type(input, "pa");
    expect(join).toBeDisabled();
    await user.type(input, "rty9");
    // Uppercased as typed and capped at 6 characters.
    expect(input).toHaveValue("PARTY9");
    expect(join).toBeEnabled();
    await user.click(join);
    expect(onJoinRoom).toHaveBeenCalledWith("PARTY9", "ja2zh");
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

  it("breaks the similarity meter down by relation and explains it in a tooltip", async () => {
    const user = userEvent.setup();
    const five = {
      puzzleNumber: 3,
      cards: ["true", "true", "partial", "false", "false"].map((relation) => ({ word: { relation } })),
    };
    render(<EndScreen score={0} streak={2} answers={[]} daily={five} onShare={vi.fn()} onPlayAgain={vi.fn()} />);
    expect(screen.getByText("2 True · 1 Half · 2 False Friends")).toBeInTheDocument();
    expect(screen.getByText("40%")).toBeInTheDocument();
    expect(screen.getByText("2 days")).toBeInTheDocument();
    expect(screen.queryByText(/Faint echo|Strong resonance|Perfect harmony/)).not.toBeInTheDocument();

    const help = screen.getByRole("button", { name: "What is Similarity?" });
    const tip = screen.getByRole("tooltip");
    expect(tip).toHaveTextContent("exact same meaning (True Friends)");
    expect(tip).toHaveClass("opacity-0");
    await user.click(help);
    expect(help).toHaveFocus();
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

  it("lets the player actually retry after a failed share", async () => {
    const user = userEvent.setup();
    const results: ("error" | "success")[] = ["error", "success"];
    const onShare = vi.fn((cb: (s: "loading" | "success" | "error", e?: string) => void) => {
      const next = results.shift() ?? "success";
      cb(next, next === "error" ? "Log in to Reddit to share your score" : undefined);
    });
    render(<EndScreen score={0} streak={0} answers={[]} daily={daily} onShare={onShare} onPlayAgain={vi.fn()} />);
    await user.click(screen.getByRole("button", { name: "Share Score to Comments" }));
    const retry = screen.getByRole("button", { name: /Failed — Tap to Retry/ });
    expect(retry).toBeEnabled();
    expect(screen.getByText("Log in to Reddit to share your score")).toBeInTheDocument();
    await user.click(retry);
    expect(onShare).toHaveBeenCalledTimes(2);
    // Once shared, the button locks so the comment isn't posted twice.
    expect(screen.getByRole("button", { name: /Shared to Comments/ })).toBeDisabled();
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
