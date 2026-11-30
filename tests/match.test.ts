import { countries, filterMatches, matchLabel, profileTopics, rankSupervisors, scoreSupervisor, topTopics } from "../src/lib/match";
import { SUPERVISORS } from "../src/lib/supervisors";
import type { Profile, Supervisor } from "../src/lib/types";

const base: Profile = { name: "Sam", currentRole: "", goal: "PhD", cvText: "", interests: "", highlights: "" };

const sup: Supervisor = {
  ...SUPERVISORS[0],
  id: "x",
  topics: ["nlp", "dl", "health"],
  openings: ["PhD"],
};

describe("scoreSupervisor", () => {
  it("is 100 when every topic is strong, 0 when none match", () => {
    const strong = new Map([["nlp", 3], ["dl", 5], ["health", 3]]);
    expect(scoreSupervisor(strong, sup, "PhD").score).toBe(100);
    expect(scoreSupervisor(new Map([["robotics", 9]]), sup, "PhD")).toMatchObject({ score: 0, shared: [] });
  });

  it("weights the main topic more than later ones", () => {
    const main = scoreSupervisor(new Map([["nlp", 3]]), sup, "PhD").score;
    const last = scoreSupervisor(new Map([["health", 3]]), sup, "PhD").score;
    expect(main).toBeGreaterThan(last);
  });

  it("penalises supervisors without the wanted opening", () => {
    const topics = new Map([["nlp", 3], ["dl", 3], ["health", 3]]);
    const match = scoreSupervisor(topics, sup, "Internship");
    expect(match.hasOpening).toBe(false);
    expect(match.score).toBe(60);
  });
});

describe("profileTopics", () => {
  it("boosts typed interests over CV mentions", () => {
    const t = profileTopics({ cvText: "Some robotics work.", interests: "healthcare" });
    expect(t.get("robotics")).toBe(1);
    expect(t.get("health")).toBe(3);
    expect(topTopics(t)).toEqual(["health", "robotics"]);
  });
});

describe("rankSupervisors", () => {
  it("puts the closest research fit first", () => {
    const profile = { ...base, cvText: "Invoice processing with LLMs and LangGraph agents. Financial document extraction. NLP.", interests: "fintech, AI agents" };
    const ranked = rankSupervisors(profile, SUPERVISORS);
    expect(ranked[0].supervisor.id).toBe("s10");
    expect(ranked).toHaveLength(SUPERVISORS.length);
    expect(ranked.every((m, i) => i === 0 || ranked[i - 1].score >= m.score)).toBe(true);
  });

  it("keeps directory order for ties", () => {
    const ranked = rankSupervisors({ ...base, interests: "nothing relevant" }, SUPERVISORS);
    expect(ranked.map((m) => m.supervisor.id)).toEqual(SUPERVISORS.map((s) => s.id));
  });
});

it("labels scores", () => {
  expect([80, 50, 10, 0].map(matchLabel)).toEqual(["Strong match", "Good match", "Some overlap", "Different field"]);
});

describe("filterMatches", () => {
  const ranked = rankSupervisors({ ...base, goal: "Internship", interests: "data science, web development" }, SUPERVISORS);

  it("returns everything with no filters, in ranked order", () => {
    expect(filterMatches(ranked)).toEqual(ranked);
  });

  it("filters by country and by open position without changing the order", () => {
    const germany = filterMatches(ranked, { country: "Germany", openOnly: false });
    expect(germany.map((m) => m.supervisor.id).sort()).toEqual(["s02", "s12"]);
    const open = filterMatches(ranked, { country: "", openOnly: true });
    expect(open.length).toBeGreaterThan(0);
    expect(open.every((m) => m.supervisor.openings.includes("Internship"))).toBe(true);
    expect(open).toEqual(ranked.filter((m) => open.includes(m)));
    expect(filterMatches(ranked, { country: "Germany", openOnly: true }).map((m) => m.supervisor.id)).toEqual(["s12"]);
  });

  it("lists each country once, sorted", () => {
    const list = countries(SUPERVISORS);
    expect(list).toEqual([...new Set(list)].sort((a, b) => a.localeCompare(b)));
    expect(list).toContain("Norway");
  });
});
