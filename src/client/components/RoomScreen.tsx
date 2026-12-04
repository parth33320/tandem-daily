import { useEffect, useRef, useState } from "react";
import { LOCKED_CHOICE, type RoomPlayer, type RoomState } from "@/shared/room";
import { ChoiceButtons } from "./ChoiceButtons";
import { RevealView } from "./RevealView";
import { TargetLanguagePrompt } from "./TargetLanguagePrompt";
import { RoomChat } from "./RoomChat";

type RoomScreenProps = {
  room: RoomState;
  /** The viewer's Reddit user id, as reported by the server. */
  me: string;
  busy?: boolean;
  onStart: () => void;
  onAnswer: (idx: number) => void;
  onNext: () => void;
  onSendChat: (text: string) => void;
  onLeave: () => void;
};

/** Seconds left until `deadline`, ticking twice a second while a question is open. */
function useSecondsLeft(deadline: number): number {
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    if (!deadline) return;
    const id = window.setInterval(() => setNow(Date.now()), 500);
    return () => window.clearInterval(id);
  }, [deadline]);
  return deadline ? Math.max(0, Math.ceil((deadline - now) / 1000)) : 0;
}

const playerDir = (p?: RoomPlayer) => (p?.dir === "ja2zh" ? "ja2zh" : "zh2ja");

export function RoomScreen({ room, me, busy, onStart, onAnswer, onNext, onSendChat, onLeave }: RoomScreenProps) {
  const self = room.players.find((p) => p.id === me);
  const isHost = room.creatorId === me;
  const isSpectator = self?.role === "spectator";
  const myDir = playerDir(self);
  const card = room.cards[room.round - 1];
  const active = room.players.filter((p) => p.role === "player");
  const secondsLeft = useSecondsLeft(room.phase === "question" ? room.deadline : 0);

  // The host's client reveals once the timer runs out (once per round).
  const autoRevealedRound = useRef(0);
  useEffect(() => {
    if (!isHost || room.phase !== "question" || !room.deadline || secondsLeft > 0) return;
    if (autoRevealedRound.current === room.round) return;
    autoRevealedRound.current = room.round;
    onNext();
  }, [isHost, room.phase, room.deadline, room.round, secondsLeft, onNext]);

  return (
    <div
      className="h-[100dvh] overflow-y-auto flex flex-col justify-between p-3 gap-2"
      style={{ background: "var(--scene)" }}
      data-testid="room-screen"
    >
      {/* Header */}
      <div className="flex items-center justify-between gap-2 max-w-md w-full mx-auto shrink-0">
        <span
          data-testid="room-code-badge"
          className="px-3 py-1 rounded-full bg-black/50 border border-gold/40 text-gold text-xs font-bold tracking-widest"
        >
          ROOM {room.code} · {room.players.length}P
        </span>
        {isSpectator && (
          <span data-testid="spectator-badge" className="px-2.5 py-0.5 rounded-full bg-rose-600 text-white text-[11px] font-bold">
            Spectator (next card)
          </span>
        )}
        <button type="button" data-testid="room-exit-button" onClick={onLeave} className="text-xs text-white/75 hover:text-white underline cursor-pointer">
          Exit
        </button>
      </div>

      {/* Stage */}
      <div className="flex-1 min-h-0 flex flex-col items-center justify-center gap-2.5 max-w-md w-full mx-auto">
        {room.phase === "waiting" && (
          <div className="glass rounded-2xl p-5 w-full text-center space-y-4 text-white">
            <h2 className="font-display text-3xl font-bold gold-text">Live Table</h2>
            <p className="text-xs text-white/80">
              Share code <strong className="text-gold tracking-widest">{room.code}</strong> so others can join!
            </p>
            <div data-testid="room-player-list" className="grid grid-cols-2 gap-2 text-left text-xs">
              {room.players.map((p) => (
                <div key={p.id} className="rounded-xl bg-white/10 px-3 py-2 font-semibold truncate">
                  🎴 {p.name} {p.id === room.creatorId ? "(Host)" : ""}
                </div>
              ))}
            </div>
            {isHost ? (
              <button
                type="button"
                data-testid="room-start-button"
                disabled={busy}
                onClick={onStart}
                className="w-full bg-primary text-primary-foreground font-semibold py-3 rounded-full cursor-pointer disabled:opacity-60"
              >
                Deal Cards ({room.players.length} Player{room.players.length === 1 ? "" : "s"})
              </button>
            ) : (
              <p data-testid="room-waiting-host" className="text-xs text-white/70 animate-pulse">Waiting for host to deal...</p>
            )}
          </div>
        )}

        {room.phase === "question" && card && (
          <>
            <div className="w-full paper-card rounded-2xl p-3.5 text-center" data-testid="question-card">
              <div className="flex items-center justify-between mb-1 text-[11px] font-bold uppercase tracking-widest text-black/60">
                <span data-testid="room-round">Round {room.round} / {room.cards.length}</span>
                <span data-testid="room-timer" className={secondsLeft <= 5 ? "text-red-600" : ""}>⏱ {secondsLeft}s</span>
              </div>
              <TargetLanguagePrompt direction={myDir} directionMode={myDir} />
              <div className="inline-flex rounded-2xl bg-zinc-900 px-6 py-2.5">
                <span className="font-[Noto_Serif_JP] text-4xl text-white">{myDir === "zh2ja" ? card.word.form : card.word.zhForm}</span>
              </div>
              <div data-testid="room-answer-status" className="mt-2.5 flex flex-wrap justify-center gap-1.5">
                {active.map((p) => (
                  <span key={p.id} className="text-[11px] px-2 py-0.5 rounded-full bg-black/10 text-black font-medium">
                    {p.name}: {p.choice !== null ? "✓ locked" : "thinking…"}
                  </span>
                ))}
              </div>
            </div>

            {isSpectator ? (
              <p data-testid="room-spectating" className="text-xs text-white/80 text-center">
                You joined mid-round — watch this card, you'll play from the next one.
              </p>
            ) : (
              <ChoiceButtons
                card={card}
                direction={myDir}
                eliminatedIndices={[]}
                onSelect={onAnswer}
                disabled={busy === true || self?.choice !== null}
              />
            )}
            {isHost && (
              <button type="button" data-testid="room-force-reveal" onClick={onNext} className="text-xs text-amber-300 underline cursor-pointer">
                Force Reveal →
              </button>
            )}
          </>
        )}

        {room.phase === "reveal" && card && (
          <>
            <RevealView
              card={card}
              selectedIdx={self?.choice ?? LOCKED_CHOICE}
              correct={self?.choice === (myDir === "ja2zh" ? card.zh.correct : card.correct)}
              directionMode={myDir}
              onNext={onNext}
              isLastCard={room.round >= room.cards.length}
              {...(isHost ? {} : { waitingLabel: "Waiting for host…" })}
            />
            <div data-testid="room-round-results" className="glass rounded-xl px-3 py-2 w-full text-white text-xs flex flex-wrap gap-x-3 gap-y-1 justify-center">
              {active.map((p) => {
                const right = p.choice === (playerDir(p) === "ja2zh" ? card.zh.correct : card.correct);
                return (
                  <span key={p.id}>
                    {right ? "✅" : "❌"} {p.name} · {p.score}
                  </span>
                );
              })}
            </div>
          </>
        )}

        {room.phase === "final" && (
          <div className="glass rounded-2xl p-5 w-full text-center text-white space-y-3" data-testid="room-final">
            <h2 className="font-display text-3xl font-bold gold-text">Final Standings</h2>
            <div className="space-y-1.5 text-sm">
              {[...room.players]
                .sort((a, b) => b.score - a.score)
                .map((p, i) => (
                  <div key={p.id} className="flex justify-between rounded-xl bg-white/10 px-3.5 py-2">
                    <span>#{i + 1} {p.name}</span>
                    <span className="font-bold text-gold">{p.score} pts</span>
                  </div>
                ))}
            </div>
            {isHost ? (
              <button type="button" data-testid="room-play-again" onClick={onStart} className="w-full bg-primary text-primary-foreground font-semibold py-2.5 rounded-full cursor-pointer">
                Play Again
              </button>
            ) : (
              <p className="text-xs text-white/70">Waiting for host to deal a new game…</p>
            )}
          </div>
        )}
      </div>

      <RoomChat messages={room.chat} isSpectator={isSpectator} onSend={onSendChat} />
    </div>
  );
}
