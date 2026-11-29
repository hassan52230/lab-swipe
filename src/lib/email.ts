import { topicLabels } from "./match";
import type { Match } from "./match";
import type { Profile } from "./types";

export interface EmailDraft {
  to: string;
  subject: string;
  body: string;
}

/** "Dr. Amara Okafor" → "Dr. Okafor", "Prof. Mateo Álvarez" → "Prof. Álvarez". */
export function salutationName(fullName: string): string {
  const parts = fullName.trim().split(/\s+/);
  const honorific = /^(dr|prof|professor)\.?$/i.test(parts[0]) ? parts.shift()! : "";
  const surname = parts[parts.length - 1] ?? fullName;
  const title = honorific ? (honorific.toLowerCase().startsWith("prof") ? "Prof." : "Dr.") : "Dr.";
  return `${title} ${surname}`;
}

/** "Deep learning" → "deep learning", but acronyms such as "AI agents" or "FinTech" stay as they are. */
function lowerFirst(label: string): string {
  return /^[A-Z][a-z]/.test(label) && !/^[A-Z][a-z]+[A-Z]/.test(label) ? label[0].toLowerCase() + label.slice(1) : label;
}

function joinList(items: string[]): string {
  if (items.length <= 1) return items.join("");
  return `${items.slice(0, -1).join(", ")} and ${items[items.length - 1]}`;
}

/** A short, specific first email. The student is expected to edit it before sending. */
export function draftEmail(profile: Profile, match: Match): EmailDraft {
  const s = match.supervisor;
  const shared = topicLabels(match.shared).map(lowerFirst);
  const area = shared.length ? joinList(shared.slice(0, 3)) : topicLabels(s.topics.slice(0, 2)).map(lowerFirst).join(" and ");
  const goal = profile.goal === "Master's thesis" ? "a master's thesis" : profile.goal === "PhD" ? "a PhD position" : `a ${profile.goal.toLowerCase()} position`;
  const highlights = profile.highlights
    .split("\n")
    .map((l) => l.replace(/^[-•*\s]+/, "").trim())
    .filter(Boolean)
    .slice(0, 3);

  const lines = [
    `Dear ${salutationName(s.name)},`,
    "",
    `My name is ${profile.name.trim() || "[your name]"}${profile.currentRole.trim() ? `, ${profile.currentRole.trim()}` : ""}. I'm writing to ask whether you might have room for ${goal} in your group at ${s.university}.`,
    "",
    `I read your recent work, "${s.recentWork.title}" (${s.recentWork.year}), and it connects directly to what I want to work on: ${area}.`,
  ];
  if (highlights.length) {
    lines.push("", "A few things I've done that are relevant:", ...highlights.map((h) => `- ${h}`));
  }
  if (!match.hasOpening) {
    lines.push("", "I understand you may not be advertising this kind of position right now, so I'd also be grateful for any pointers to colleagues who are.");
  }
  lines.push(
    "",
    "I've attached my CV. Would you be open to a short call in the coming weeks?",
    "",
    "Thank you for your time.",
    "",
    "Best regards,",
    profile.name.trim() || "[your name]",
  );

  const subjectTopic = topicLabels((match.shared.length ? match.shared : s.topics).slice(0, 2)).join(" & ");
  return {
    to: s.email,
    subject: `Prospective ${profile.goal === "PhD" ? "PhD" : profile.goal.toLowerCase()} student: ${subjectTopic}`,
    body: lines.join("\n"),
  };
}

export function mailtoLink(draft: EmailDraft): string {
  return `mailto:${draft.to}?subject=${encodeURIComponent(draft.subject)}&body=${encodeURIComponent(draft.body)}`;
}
