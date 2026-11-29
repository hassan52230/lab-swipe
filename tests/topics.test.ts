import { extractTopics, TOPICS } from "../src/lib/topics";
import { SUPERVISORS } from "../src/lib/supervisors";

describe("extractTopics", () => {
  it("counts phrases case-insensitively", () => {
    const t = extractTopics("Built a RAG chatbot with LangChain. NLP thesis. Used PyTorch and Deep Learning.");
    expect(t.get("nlp")).toBe(3); // rag, chatbot, nlp
    expect(t.get("dl")).toBe(2);
    expect(t.get("agents")).toBe(1);
  });

  it("does not match inside other words", () => {
    const t = extractTopics("HTML, XML and a bachelor's in mlops-free robotically-adjacent areas");
    expect(t.has("ml")).toBe(false);
    expect(t.has("robotics")).toBe(false);
  });

  it("handles punctuation in phrases like next.js and ci/cd", () => {
    const t = extractTopics("Next.js front end, CI/CD with GitHub Actions");
    expect(t.get("web")).toBe(1);
    expect(t.get("se")).toBe(1);
  });

  it("only uses known topic ids in the directory", () => {
    const known = new Set(TOPICS.map((x) => x.id));
    for (const s of SUPERVISORS) for (const id of s.topics) expect(known.has(id), `${s.id} uses ${id}`).toBe(true);
  });
});
