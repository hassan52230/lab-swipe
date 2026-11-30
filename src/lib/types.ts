export type Opening = "PhD" | "Master's thesis" | "Research assistant" | "Internship";

export interface Supervisor {
  id: string;
  name: string;
  title: string;
  university: string;
  department: string;
  city: string;
  country: string;
  email: string;
  /** Topic ids from topics.ts, most central first. */
  topics: string[];
  bio: string;
  recentWork: { title: string; year: number };
  openings: Opening[];
}

export interface Profile {
  name: string;
  currentRole: string;
  goal: Opening;
  cvText: string;
  interests: string;
  highlights: string;
}

export type Decision = "like" | "pass";
export type OutreachStatus = "to-contact" | "emailed" | "replied";

export interface DeckFilters {
  /** Empty = every country. */
  country: string;
  /** Only show supervisors advertising the position the student is looking for. */
  openOnly: boolean;
}

export interface AppState {
  version: number;
  profile: Profile | null;
  decisions: Record<string, Decision>;
  /** Supervisor ids in the order they were swiped, for undo. */
  history: string[];
  outreach: Record<string, OutreachStatus>;
  /** Optional so state saved before filters existed still loads. */
  filters?: DeckFilters;
}
