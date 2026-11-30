import { extractTopics, TOPIC_BY_ID } from "./topics";
import type { DeckFilters, Profile, Supervisor } from "./types";

/** How much each of a supervisor's topics counts: their main topic matters most. */
const POSITION_WEIGHT = [1, 0.75, 0.5, 0.35];
/** Interests the student typed on purpose count as much as several CV mentions. */
const INTEREST_BOOST = 3;
/** Score multiplier when the supervisor isn't advertising the kind of position the student wants. */
const NO_OPENING_PENALTY = 0.6;

export type TopicProfile = Map<string, number>;

export function profileTopics(profile: Pick<Profile, "cvText" | "interests">): TopicProfile {
  const counts = extractTopics(profile.cvText);
  for (const [id, n] of extractTopics(profile.interests)) {
    counts.set(id, (counts.get(id) ?? 0) + n * INTEREST_BOOST);
  }
  return counts;
}

export interface Match {
  supervisor: Supervisor;
  /** 0 to 100. */
  score: number;
  shared: string[];
  hasOpening: boolean;
}

/** Strength of one topic for the student: 1 mention = 0.5, 2 = 0.75, 3+ = 1. */
function strength(mentions: number): number {
  if (mentions <= 0) return 0;
  return Math.min(1, 0.25 + mentions * 0.25);
}

export function scoreSupervisor(topics: TopicProfile, supervisor: Supervisor, goal: Profile["goal"]): Match {
  let raw = 0;
  let max = 0;
  const shared: string[] = [];
  supervisor.topics.forEach((id, i) => {
    const weight = POSITION_WEIGHT[i] ?? POSITION_WEIGHT[POSITION_WEIGHT.length - 1];
    max += weight;
    const s = strength(topics.get(id) ?? 0);
    if (s > 0) shared.push(id);
    raw += weight * s;
  });
  const hasOpening = supervisor.openings.includes(goal);
  const score = Math.round((100 * raw * (hasOpening ? 1 : NO_OPENING_PENALTY)) / (max || 1));
  return { supervisor, score, shared, hasOpening };
}

/** Best match first; ties keep the directory order so the deck is stable. */
export function rankSupervisors(profile: Profile, supervisors: Supervisor[]): Match[] {
  const topics = profileTopics(profile);
  return supervisors
    .map((s, index) => ({ match: scoreSupervisor(topics, s, profile.goal), index }))
    .sort((a, b) => b.match.score - a.match.score || a.index - b.index)
    .map(({ match }) => match);
}

export function topicLabels(ids: string[]): string[] {
  return ids.map((id) => TOPIC_BY_ID.get(id)?.label ?? id);
}

/** Top topics found in the student's text, strongest first, for the profile summary. */
export function topTopics(topics: TopicProfile, limit = 8): string[] {
  return [...topics.entries()]
    .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
    .slice(0, limit)
    .map(([id]) => id);
}

export function matchLabel(score: number): string {
  if (score >= 70) return "Strong match";
  if (score >= 40) return "Good match";
  if (score > 0) return "Some overlap";
  return "Different field";
}

export const NO_FILTERS: DeckFilters = { country: "", openOnly: false };

/** Keeps the ranking order; only removes supervisors that don't pass the filters. */
export function filterMatches(matches: Match[], filters: DeckFilters = NO_FILTERS): Match[] {
  return matches.filter(
    (m) => (!filters.country || m.supervisor.country === filters.country) && (!filters.openOnly || m.hasOpening),
  );
}

export function countries(supervisors: Supervisor[]): string[] {
  return [...new Set(supervisors.map((s) => s.country))].sort((a, b) => a.localeCompare(b));
}
