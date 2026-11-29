import { matchLabel, topicLabels } from "../lib/match";
import type { Match } from "../lib/match";
import type { Opening } from "../lib/types";

export function ScoreRing({ score }: { score: number }) {
  const r = 22;
  const c = 2 * Math.PI * r;
  return (
    <div className="score" title={matchLabel(score)}>
      <svg viewBox="0 0 52 52" width="56" height="56" aria-hidden>
        <circle cx="26" cy="26" r={r} className="ring-bg" />
        <circle cx="26" cy="26" r={r} className="ring-fg" strokeDasharray={`${(c * score) / 100} ${c}`} transform="rotate(-90 26 26)" />
      </svg>
      <span>{score}%</span>
    </div>
  );
}

export default function SupervisorCard({ match, goal }: { match: Match; goal: Opening }) {
  const s = match.supervisor;
  const shared = new Set(match.shared);
  return (
    <article className="sup-card">
      <div className="sup-head">
        <div>
          <h2>{s.name}</h2>
          <div className="muted">{s.title} · {s.department}</div>
          <div className="muted">{s.university} · {s.city}, {s.country}</div>
        </div>
        <ScoreRing score={match.score} />
      </div>

      <div className="match-label">{matchLabel(match.score)}</div>

      <div className="chips">
        {s.topics.map((id, i) => (
          <span key={id} className={`chip${shared.has(id) ? " shared" : ""}`}>
            {shared.has(id) ? "✓ " : ""}
            {topicLabels([id])[0]}
            {i === 0 ? " · main" : ""}
          </span>
        ))}
      </div>

      <p>{s.bio}</p>

      <div className="recent">
        <span className="muted">Recent work</span>
        <div>“{s.recentWork.title}” ({s.recentWork.year})</div>
      </div>

      <div className="chips">
        {s.openings.map((o) => (
          <span key={o} className={`chip opening${o === goal ? " shared" : ""}`}>{o}</span>
        ))}
        {!match.hasOpening && <span className="hint">Not advertising a {goal.toLowerCase()} right now</span>}
      </div>
    </article>
  );
}
