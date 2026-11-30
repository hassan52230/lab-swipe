import { initialState, loadState, reducer, saveState } from "../src/lib/store";

describe("store", () => {
  it("records swipes once, and undo reverses the last one", () => {
    let s = reducer(initialState, { type: "decide", id: "a", decision: "like" });
    s = reducer(s, { type: "decide", id: "b", decision: "pass" });
    s = reducer(s, { type: "decide", id: "a", decision: "pass" }); // already decided: ignored
    expect(s.decisions).toEqual({ a: "like", b: "pass" });
    expect(s.outreach).toEqual({ a: "to-contact" });

    s = reducer(s, { type: "undo" });
    s = reducer(s, { type: "undo" });
    expect(s).toEqual(initialState);
    expect(reducer(s, { type: "undo" })).toBe(s);
  });

  it("tracks outreach only for liked supervisors and can remove a like", () => {
    let s = reducer(initialState, { type: "decide", id: "a", decision: "like" });
    s = reducer(s, { type: "set-outreach", id: "a", status: "emailed" });
    s = reducer(s, { type: "set-outreach", id: "zzz", status: "emailed" });
    expect(s.outreach).toEqual({ a: "emailed" });
    s = reducer(s, { type: "remove-like", id: "a" });
    expect(s.decisions.a).toBe("pass");
    expect(s.outreach).toEqual({});
  });

  it("restart brings back passed supervisors but keeps the shortlist", () => {
    let s = reducer(initialState, { type: "decide", id: "a", decision: "like" });
    s = reducer(s, { type: "decide", id: "b", decision: "pass" });
    s = reducer(s, { type: "restart" });
    expect(s.decisions).toEqual({ a: "like" });
    expect(s.history).toEqual(["a"]);
  });

  it("stores deck filters, and old saved state without filters still loads", () => {
    const s = reducer(initialState, { type: "set-filters", filters: { country: "Norway", openOnly: true } });
    expect(s.filters).toEqual({ country: "Norway", openOnly: true });
    const mem = new Map([["lab-swipe:v1", JSON.stringify(initialState)]]);
    expect(loadState({ getItem: (k: string) => mem.get(k) ?? null }).filters).toBeUndefined();
  });

  it("persists and recovers from bad storage", () => {
    const mem = new Map<string, string>();
    const storage = { getItem: (k: string) => mem.get(k) ?? null, setItem: (k: string, v: string) => void mem.set(k, v) };
    const s = reducer(initialState, { type: "decide", id: "a", decision: "like" });
    saveState(s, storage);
    expect(loadState(storage)).toEqual(s);
    mem.set("lab-swipe:v1", "oops");
    expect(loadState(storage)).toEqual(initialState);
  });
});
