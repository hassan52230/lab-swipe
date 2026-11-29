import { useCallback, useEffect, useRef, useState, type Dispatch } from "react";
import type { Match } from "../lib/match";
import type { Action } from "../lib/store";
import type { AppState, Decision, Opening } from "../lib/types";
import SupervisorCard from "./SupervisorCard";

const THRESHOLD = 110;

interface Props {
  ranked: Match[];
  state: AppState;
  dispatch: Dispatch<Action>;
  goal: Opening;
  onShortlist: () => void;
}

export default function SwipeDeck({ ranked, state, dispatch, goal, onShortlist }: Props) {
  const remaining = ranked.filter((m) => !state.decisions[m.supervisor.id]);
  const [current, next] = remaining;
  const [drag, setDrag] = useState({ x: 0, active: false });
  const [leaving, setLeaving] = useState<Decision | null>(null);
  const start = useRef<{ x: number; id: number } | null>(null);

  const decide = useCallback(
    (decision: Decision) => {
      if (!current || leaving) return;
      setLeaving(decision);
      // Let the card fly off before it's removed.
      window.setTimeout(() => {
        dispatch({ type: "decide", id: current.supervisor.id, decision });
        setLeaving(null);
        setDrag({ x: 0, active: false });
      }, 220);
    },
    [current, leaving, dispatch],
  );

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      if (e.key === "ArrowRight") decide("like");
      else if (e.key === "ArrowLeft") decide("pass");
      else if (e.key === "Backspace" || e.key.toLowerCase() === "z") dispatch({ type: "undo" });
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [decide, dispatch]);

  const liked = Object.values(state.decisions).filter((d) => d === "like").length;
  const passed = Object.values(state.decisions).filter((d) => d === "pass").length;

  if (!current) {
    return (
      <section className="deck-done">
        <h2>You've seen everyone.</h2>
        <p className="muted">{liked} on your shortlist, {passed} passed.</p>
        <div className="actions">
          <button className="primary" onClick={onShortlist}>Open shortlist</button>
          {passed > 0 && <button onClick={() => dispatch({ type: "restart" })}>Review the ones I passed</button>}
          {state.history.length > 0 && <button onClick={() => dispatch({ type: "undo" })}>Undo last</button>}
        </div>
      </section>
    );
  }

  const x = leaving === "like" ? 600 : leaving === "pass" ? -600 : drag.x;
  const hint = x > 40 ? "like" : x < -40 ? "pass" : null;

  return (
    <section className="deck-wrap">
      <div className="progress muted">
        {ranked.length - remaining.length + 1} of {ranked.length} · best matches first
      </div>
      <div className="deck">
        {next && (
          <div className="card-slot behind" aria-hidden>
            <SupervisorCard match={next} goal={goal} />
          </div>
        )}
        <div
          className={`card-slot top${drag.active ? " dragging" : ""}`}
          style={{ transform: `translateX(${x}px) rotate(${x / 18}deg)` }}
          onPointerDown={(e) => {
            if (leaving) return;
            start.current = { x: e.clientX, id: e.pointerId };
            e.currentTarget.setPointerCapture(e.pointerId);
            setDrag({ x: 0, active: true });
          }}
          onPointerMove={(e) => {
            if (start.current?.id === e.pointerId) setDrag({ x: e.clientX - start.current.x, active: true });
          }}
          onPointerUp={() => {
            if (!start.current) return;
            start.current = null;
            if (drag.x > THRESHOLD) decide("like");
            else if (drag.x < -THRESHOLD) decide("pass");
            else setDrag({ x: 0, active: false });
          }}
          onPointerCancel={() => {
            start.current = null;
            setDrag({ x: 0, active: false });
          }}
        >
          {hint && <div className={`stamp ${hint}`}>{hint === "like" ? "SHORTLIST" : "PASS"}</div>}
          <SupervisorCard match={current} goal={goal} />
        </div>
      </div>

      <div className="deck-buttons">
        <button className="round pass" onClick={() => decide("pass")} aria-label="Pass">✕</button>
        <button className="round undo" onClick={() => dispatch({ type: "undo" })} disabled={!state.history.length} aria-label="Undo">↺</button>
        <button className="round like" onClick={() => decide("like")} aria-label="Shortlist">♥</button>
      </div>
      <p className="hint center">Drag the card, or use ← → and Z to undo.</p>
    </section>
  );
}
