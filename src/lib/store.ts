import type { AppState, Decision, DeckFilters, OutreachStatus, Profile } from "./types";

export const STATE_VERSION = 1;

export const initialState: AppState = { version: STATE_VERSION, profile: null, decisions: {}, history: [], outreach: {} };

export type Action =
  | { type: "save-profile"; profile: Profile }
  | { type: "decide"; id: string; decision: Decision }
  | { type: "undo" }
  | { type: "set-outreach"; id: string; status: OutreachStatus }
  | { type: "remove-like"; id: string }
  | { type: "restart" }
  | { type: "set-filters"; filters: DeckFilters }
  | { type: "reset" };

function without<T>(record: Record<string, T>, id: string): Record<string, T> {
  const { [id]: _removed, ...rest } = record;
  return rest;
}

export function reducer(state: AppState, action: Action): AppState {
  switch (action.type) {
    case "save-profile":
      return { ...state, profile: action.profile };
    case "decide": {
      if (state.decisions[action.id]) return state;
      const outreach = action.decision === "like" ? { ...state.outreach, [action.id]: "to-contact" as const } : state.outreach;
      return { ...state, decisions: { ...state.decisions, [action.id]: action.decision }, history: [...state.history, action.id], outreach };
    }
    case "undo": {
      const last = state.history[state.history.length - 1];
      if (!last) return state;
      return { ...state, decisions: without(state.decisions, last), history: state.history.slice(0, -1), outreach: without(state.outreach, last) };
    }
    case "set-outreach":
      return state.decisions[action.id] === "like" ? { ...state, outreach: { ...state.outreach, [action.id]: action.status } } : state;
    case "remove-like":
      return {
        ...state,
        decisions: { ...state.decisions, [action.id]: "pass" },
        outreach: without(state.outreach, action.id),
      };
    case "restart":
      // Bring back everyone who was passed on; keep the shortlist.
      return {
        ...state,
        decisions: Object.fromEntries(Object.entries(state.decisions).filter(([, d]) => d === "like")),
        history: state.history.filter((id) => state.decisions[id] === "like"),
      };
    case "set-filters":
      return { ...state, filters: action.filters };
    case "reset":
      return initialState;
  }
}

const KEY = "lab-swipe:v1";

export function loadState(storage: Pick<Storage, "getItem"> | undefined = globalThis.localStorage): AppState {
  try {
    const raw = storage?.getItem(KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as AppState;
      if (parsed.version === STATE_VERSION && parsed.decisions && Array.isArray(parsed.history)) return parsed;
    }
  } catch {
    // unreadable storage: start fresh
  }
  return initialState;
}

export function saveState(state: AppState, storage: Pick<Storage, "setItem"> | undefined = globalThis.localStorage): void {
  try {
    storage?.setItem(KEY, JSON.stringify(state));
  } catch {
    // storage blocked or full: keep working in memory
  }
}
