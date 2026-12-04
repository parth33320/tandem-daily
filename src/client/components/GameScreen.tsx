import { useState, useEffect, useRef } from "react";
import { StartScreen } from "./StartScreen";
import { CardView } from "./CardView";
import { ChoiceButtons } from "./ChoiceButtons";
import { RevealView } from "./RevealView";
import { EndScreen } from "./EndScreen";
import { useDailyGame } from "@/hooks/useDailyGame";
import { useSound } from "@/hooks/useSound";
import { useRoomGame } from "@/hooks/useRoomGame";
import { RoomScreen } from "./RoomScreen";
import type { Direction } from "@/shared/api";

export function GameScreen() {
  const [direction, setDirection] = useState<Direction>("zh2ja");
  const game = useDailyGame(direction);
  const sound = useSound();
  const roomGame = useRoomGame();
  const submittedRef = useRef(false);

  useEffect(() => {
    if (game.revealed) {
      const currentCard = game.daily?.cards[game.currentCard];
      if (currentCard) {
        const selected = game.answers[game.answers.length - 1];
        if (selected?.correct) {
          sound.playCorrectSound();
        } else {
          sound.playWrongSound();
        }
      }
    }
  }, [game.revealed, game.answers, game.daily, game.currentCard, sound]);

  useEffect(() => {
    if (game.phase === "playing") {
      submittedRef.current = false;
    }
    if (game.phase === "ended" && !game.practiceMode && !submittedRef.current) {
      submittedRef.current = true;
      void game.submitScore();
    }
  }, [game.phase, game.practiceMode, game.submitScore]);

  const handleStart = (dir: Direction, practice = false) => {
    setDirection(dir);
    game.startGame(practice);
  };

  const handleSelect = (idx: number) => {
    void game.selectAnswer(idx);
  };

  const handleLifeline = (type: "fiftyFifty" | "xray" | "twentyQuestions" | "askSubreddit") => {
    game.useLifeline(type);
    sound.playTickSound();
  };

  const handlePlayAgain = () => {
    game.startGame(true);
  };

  const handleShare = (onStatus: (status: "loading" | "success" | "error", error?: string) => void) => {
    void game.submitScore();
    void game.shareScore(onStatus);
  };

  // A live room takes over the whole screen until the player exits.
  if (roomGame.room) {
    return (
      <RoomScreen
        room={roomGame.room}
        me={roomGame.me}
        busy={roomGame.busy}
        onStart={() => void roomGame.startRoom()}
        onAnswer={(idx) => void roomGame.answerRoom(idx)}
        onNext={() => void roomGame.nextRoomCard()}
        onSendChat={(text) => void roomGame.sendChat(text)}
        onLeave={roomGame.leaveRoom}
      />
    );
  }

  if (game.loading) {
    return (
      <div className="flex items-center justify-center h-full">
        <div className="animate-spin rounded-full h-8 w-8 border-2 border-gold border-t-transparent"></div>
      </div>
    );
  }

  if (game.error) {
    return (
      <div className="flex items-center justify-center h-full p-4 text-center">
        <p className="text-crimson-light">{game.error}</p>
      </div>
    );
  }

  if (!game.daily) {
    return null;
  }

  const currentCard = game.daily.cards[game.currentCard];
  const cardStats = game.daily.stats?.[`card_${game.currentCard}`];

  return (
    <div className="h-[100dvh] overflow-y-auto flex flex-col">
      {game.phase === "start" && roomGame.error && (
        <p data-testid="room-error" role="alert" className="shrink-0 m-2 rounded-lg bg-rose-600/90 px-3 py-1.5 text-center text-xs font-semibold text-white">
          {roomGame.error}
        </p>
      )}
      {game.phase === "start" && (
        <StartScreen
          puzzleNumber={game.daily.puzzleNumber}
          onStart={handleStart}
          alreadyPlayed={game.daily.alreadyPlayed}
          onCreateRoom={(dir) => void roomGame.createRoom(dir)}
          onJoinRoom={(code, dir) => void roomGame.joinRoom(code, dir)}
        />
      )}
      {game.phase === "playing" && currentCard && !game.revealed && (
        <div className="flex-1 min-h-0 flex flex-col items-center justify-between p-2.5 sm:p-4 gap-2">
          <CardView
            card={currentCard}
            direction={game.effectiveDirection}
            score={game.score}
            timer={game.timer}
            timerEnabled={game.timerEnabled}
            onToggleTimer={game.toggleTimer}
            onFiftyFifty={() => handleLifeline("fiftyFifty")}
            onXRay={() => handleLifeline("xray")}
            onTwentyQuestions={() => handleLifeline("twentyQuestions")}
            onAskSubreddit={() => handleLifeline("askSubreddit")}
            canFiftyFifty={!game.lifelinesUsed.fiftyFifty}
            canXRay={!game.lifelinesUsed.xray && !!currentCard.word.radical}
            canTwentyQuestions={game.lifelinesUsed.twentyQuestions < 1}
            canAskSubreddit={!game.lifelinesUsed.askSubreddit}
            showRadicalOverlay={game.showRadicalOverlay}
            showClues={game.showClues}
            showCommunityStats={game.showCommunityStats}
            communityStats={cardStats}
            directionMode={direction}
          />
          <div className="shrink-0 w-full p-1 sm:p-2">
            <ChoiceButtons
              card={currentCard}
              direction={game.effectiveDirection}
              eliminatedIndices={game.eliminatedIndices}
              onSelect={handleSelect}
              disabled={game.revealed}
              stats={game.showCommunityStats ? (cardStats ?? {}) : undefined}
            />
          </div>
        </div>
      )}
      {game.phase === "playing" && game.revealed && currentCard && (
        <div className="flex-1 flex flex-col items-center justify-center p-2.5 sm:p-4 gap-2">
          <RevealView
            card={currentCard}
            selectedIdx={game.answers[game.answers.length - 1]?.choiceIdx ?? -1}
            correct={game.answers[game.answers.length - 1]?.correct ?? false}
            stats={cardStats}
            directionMode={game.effectiveDirection}
            onNext={game.nextCard}
            isLastCard={game.currentCard === 4}
          />
        </div>
      )}
      {game.phase === "ended" && (
        <EndScreen
          score={game.score}
          streak={game.daily.streak}
          answers={game.answers}
          daily={{
            puzzleNumber: game.daily.puzzleNumber,
            cards: game.daily.cards,
          }}
          onShare={handleShare}
          onPlayAgain={handlePlayAgain}
          onMainMenu={game.resetGame}
        />
      )}
    </div>
  );
}