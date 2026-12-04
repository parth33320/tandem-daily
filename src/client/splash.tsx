import "./index.css";

import { requestExpandedMode } from "@devvit/web/client";
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";

export const Splash = () => {
  return (
    <div className="h-full w-full flex flex-col items-center justify-center px-3 py-3 overflow-hidden" style={{ background: "var(--scene)" }}>
      <div className="glass rounded-2xl p-5 sm:p-8 max-w-md w-full text-center relative overflow-hidden">
        <p className="font-sans uppercase tracking-[0.25em] text-[10px] sm:text-xs text-gold/70 mb-2 relative z-10">
          CHINESE × JAPANESE
        </p>

        <h1 className="font-display text-3xl sm:text-5xl font-bold gold-text mb-3 leading-tight relative z-10">
          Tandem Daily
        </h1>

        <div className="card-back w-14 h-14 sm:w-16 sm:h-16 mx-auto mb-4 flex items-center justify-center rounded-lg border-2 border-[oklch(0.92_0.04_85)] relative z-10">
          <span className="font-display text-2xl text-paper">縁</span>
        </div>

        <button
          className="cursor-pointer bg-primary text-primary-foreground font-sans font-semibold px-6 py-2.5 rounded-full text-sm sm:text-base shadow-[0_4px_20px_-4px_oklch(0.78_0.13_80/0.5)] hover:brightness-110 transition-all relative z-10"
          onClick={(e) => requestExpandedMode(e.nativeEvent, "game")}
        >
          Play Today's 5 Cards
        </button>

        <p className="mt-2.5 font-sans text-[11px] text-foreground/60 relative z-10">
          5 cards · 15s each · True / False / Half Friends
        </p>
      </div>
    </div>
  );
};

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <Splash />
  </StrictMode>
);