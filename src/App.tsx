import { useEffect, useMemo, useReducer, useState } from "react";
import { loadState, reducer, saveState } from "./lib/store";
import { rankSupervisors } from "./lib/match";
import { SUPERVISORS } from "./lib/supervisors";
import ProfileForm from "./components/ProfileForm";
import SwipeDeck from "./components/SwipeDeck";
import Shortlist from "./components/Shortlist";

type Tab = "profile" | "discover" | "shortlist";

export default function App() {
  const [state, dispatch] = useReducer(reducer, undefined, () => loadState());
  const [tab, setTab] = useState<Tab>(() => (state.profile ? "discover" : "profile"));

  useEffect(() => saveState(state), [state]);

  const ranked = useMemo(() => (state.profile ? rankSupervisors(state.profile, SUPERVISORS) : []), [state.profile]);
  const liked = ranked.filter((m) => state.decisions[m.supervisor.id] === "like");

  return (
    <div className="app">
      <header className="topbar">
        <div className="logo">
          <span className="logo-mark">◆</span> Lab Swipe
        </div>
        <nav className="tabs">
          <button className={tab === "profile" ? "active" : ""} onClick={() => setTab("profile")}>Profile</button>
          <button className={tab === "discover" ? "active" : ""} disabled={!state.profile} onClick={() => setTab("discover")}>Discover</button>
          <button className={tab === "shortlist" ? "active" : ""} disabled={!state.profile} onClick={() => setTab("shortlist")}>
            Shortlist{liked.length ? ` (${liked.length})` : ""}
          </button>
        </nav>
      </header>

      <main>
        {tab === "profile" && (
          <ProfileForm
            initial={state.profile}
            onSave={(profile) => {
              dispatch({ type: "save-profile", profile });
              setTab("discover");
            }}
          />
        )}
        {tab === "discover" && state.profile && (
          <SwipeDeck
            ranked={ranked}
            state={state}
            dispatch={dispatch}
            goal={state.profile.goal}
            onShortlist={() => setTab("shortlist")}
          />
        )}
        {tab === "shortlist" && state.profile && (
          <Shortlist liked={liked} profile={state.profile} state={state} dispatch={dispatch} onDiscover={() => setTab("discover")} />
        )}
      </main>

      <footer className="footer">
        Your CV and choices stay in this browser. Supervisors shown are fictional sample data.{" "}
        <button
          className="link"
          onClick={() => {
            if (confirm("Delete your profile, swipes and shortlist?")) {
              dispatch({ type: "reset" });
              setTab("profile");
            }
          }}
        >
          Start over
        </button>
      </footer>
    </div>
  );
}
