import { useEffect, useRef, useState } from "react";
import type { RoomChatMessage } from "@/shared/room";

type RoomChatProps = {
  /** Already limited to the viewer's channel by the server. */
  messages: RoomChatMessage[];
  isSpectator: boolean;
  onSend: (text: string) => void;
};

/**
 * Collapsible table chat: one compact line while collapsed so all four answers stay
 * in view on a 375×667 phone, with an unread badge for messages since last opened.
 */
export function RoomChat({ messages, isSpectator, onSend }: RoomChatProps) {
  const [open, setOpen] = useState(false);
  const [seen, setSeen] = useState(0);
  const [draft, setDraft] = useState("");
  const listRef = useRef<HTMLDivElement>(null);
  const unread = open ? 0 : Math.max(0, messages.length - seen);
  const title = isSpectator ? "Spectator Lounge" : "Table Chat";

  // While open, everything is read and the newest message stays in view.
  useEffect(() => {
    if (!open) return;
    const el = listRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [open, messages.length]);

  // Opening or closing both mark everything currently in the list as read.
  const toggle = () => {
    setSeen(messages.length);
    setOpen(!open);
  };

  return (
    <div className="glass rounded-xl max-w-md w-full mx-auto text-white text-xs overflow-hidden shrink-0">
      <button
        type="button"
        data-testid="room-chat-toggle"
        aria-expanded={open}
        onClick={toggle}
        className="w-full flex items-center justify-between px-3 py-2 text-left font-semibold hover:bg-white/5 transition-colors cursor-pointer"
      >
        <span className="flex items-center gap-1.5">
          <span>💬 {title}</span>
          {unread > 0 && (
            <span data-testid="room-chat-unread" className="px-1.5 rounded-full bg-rose-600 text-white text-[10px] font-bold">
              +{unread}
            </span>
          )}
        </span>
        <span className="text-[11px] text-white/70">{open ? "Hide ▼" : `Show (${messages.length}) ▲`}</span>
      </button>

      {open && (
        <div className="px-2.5 pb-2.5 pt-1 border-t border-white/10">
          <div ref={listRef} className="max-h-24 overflow-y-auto space-y-1 mb-1.5" data-testid="room-chat-list">
            {messages.length === 0 ? (
              <p className="text-white/50">
                {isSpectator ? "Spectator chat (hidden from players)" : "Table chat (players only)"}
              </p>
            ) : (
              messages.map((m) => (
                <p key={m.id} className="break-words">
                  <strong className="text-gold">{m.name}:</strong> {m.text}
                </p>
              ))
            )}
          </div>
          <form
            className="flex gap-1.5"
            onSubmit={(e) => {
              e.preventDefault();
              const text = draft.trim();
              if (!text) return;
              onSend(text);
              setDraft("");
            }}
          >
            <input
              data-testid="room-chat-input"
              value={draft}
              maxLength={240}
              aria-label={isSpectator ? "Message spectators" : "Message players"}
              onChange={(e) => setDraft(e.target.value)}
              placeholder={isSpectator ? "Chat with spectators..." : "Chat with players..."}
              className="flex-1 min-w-0 rounded-lg bg-black/35 border border-white/15 px-2.5 py-1 text-white outline-none"
            />
            <button
              type="submit"
              data-testid="room-chat-send"
              className="px-3 py-1 rounded-lg bg-primary text-primary-foreground font-bold cursor-pointer"
            >
              Send
            </button>
          </form>
        </div>
      )}
    </div>
  );
}
