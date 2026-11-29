import { draftEmail, mailtoLink, salutationName } from "../src/lib/email";
import { scoreSupervisor } from "../src/lib/match";
import { SUPERVISORS } from "../src/lib/supervisors";
import type { Profile } from "../src/lib/types";

const profile: Profile = {
  name: "Sam Rivera",
  currentRole: "final-year BSc Computer Science student",
  goal: "PhD",
  cvText: "",
  interests: "",
  highlights: "- Built a RAG chatbot\n• Invoice pipeline with LangGraph\n\nThird\nFourth is dropped",
};

describe("salutationName", () => {
  it.each([
    ["Dr. Amara Okafor", "Dr. Okafor"],
    ["Prof. Mateo Álvarez", "Prof. Álvarez"],
    ["Professor Jane Roe", "Prof. Roe"],
    ["Alex Kim", "Dr. Kim"],
  ])("%s → %s", (input, out) => expect(salutationName(input)).toBe(out));
});

describe("draftEmail", () => {
  const okafor = SUPERVISORS.find((s) => s.id === "s01")!;

  it("mentions the supervisor's work, shared topics and up to three highlights", () => {
    const match = scoreSupervisor(new Map([["nlp", 3], ["health", 1]]), okafor, "PhD");
    const d = draftEmail(profile, match);
    expect(d.to).toBe(okafor.email);
    expect(d.subject).toBe("Prospective PhD student: Natural language processing & AI for healthcare");
    expect(d.body).toContain("Dear Dr. Okafor,");
    expect(d.body).toContain("Sam Rivera, final-year BSc Computer Science student");
    expect(d.body).toContain(`"${okafor.recentWork.title}"`);
    expect(d.body).toContain("natural language processing and AI for healthcare");
    expect(d.body).toContain("- Built a RAG chatbot\n- Invoice pipeline with LangGraph\n- Third");
    expect(d.body).not.toContain("Fourth");
    expect(d.body).not.toContain("not be advertising");
  });

  it("acknowledges when no matching position is advertised", () => {
    const match = scoreSupervisor(new Map(), okafor, "Internship");
    const d = draftEmail({ ...profile, goal: "Internship", highlights: "", name: "" }, match);
    expect(d.subject).toBe("Prospective internship student: Natural language processing & Deep learning");
    expect(d.body).toContain("not be advertising");
    expect(d.body).toContain("[your name]");
    expect(d.body).not.toContain("relevant:");
  });

  it("builds an encoded mailto link", () => {
    const link = mailtoLink({ to: "a@b.example", subject: "Hi & bye", body: "Line 1\nLine 2" });
    expect(link).toBe("mailto:a@b.example?subject=Hi%20%26%20bye&body=Line%201%0ALine%202");
  });
});
