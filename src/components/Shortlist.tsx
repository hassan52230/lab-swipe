import { useState, type Dispatch } from "react";
import { draftEmail, mailtoLink, type EmailDraft } from "../lib/email";
import { topicLabels, type Match } from "../lib/match";
import type { Action } from "../lib/store";
import type { AppState, OutreachStatus, Profile } from "../lib/types";
import { ScoreRing } from "./SupervisorCard";

const STATUS_LABEL: Record<OutreachStatus, string> = { "to-contact": "To contact", emailed: "Emailed", replied: "Replied" };

interface Props {
  liked: Match[];
  profile: Profile;
  state: AppState;
  dispatch: Dispatch<Action>;
  onDiscover: () => void;
}

export default function Shortlist({ liked, profile, state, dispatch, onDiscover }: Props) {
  const [open, setOpen] = useState<string | null>(null);
  const [drafts, setDrafts] = useState<Record<string, EmailDraft>>({});
  const [copied, setCopied] = useState<string | null>(null);

  if (liked.length === 0) {
    return (
      <section className="empty-state">
        <h2>Your shortlist is empty.</h2>
        <p className="muted">Swipe right on supervisors you'd like to contact.</p>
        <button className="primary" onClick={onDiscover}>Start swiping</button>
      </section>
    );
  }

  const draftFor = (m: Match) => drafts[m.supervisor.id] ?? draftEmail(profile, m);
  const edit = (m: Match, patch: Partial<EmailDraft>) => setDrafts({ ...drafts, [m.supervisor.id]: { ...draftFor(m), ...patch } });

  const copy = async (id: string, d: EmailDraft) => {
    try {
      await navigator.clipboard.writeText(`Subject: ${d.subject}\n\n${d.body}`);
      setCopied(id);
      window.setTimeout(() => setCopied(null), 1500);
    } catch {
      alert("Copy isn't allowed here. Select the text and copy it manually.");
    }
  };

  const counts = liked.reduce<Record<OutreachStatus, number>>(
    (acc, m) => ({ ...acc, [state.outreach[m.supervisor.id] ?? "to-contact"]: acc[state.outreach[m.supervisor.id] ?? "to-contact"] + 1 }),
    { "to-contact": 0, emailed: 0, replied: 0 },
  );

  return (
    <section>
      <div className="summary">
        {(Object.keys(STATUS_LABEL) as OutreachStatus[]).map((s) => (
          <div key={s}><strong>{counts[s]}</strong><span>{STATUS_LABEL[s]}</span></div>
        ))}
      </div>

      <div className="short-list">
        {liked.map((m) => {
          const s = m.supervisor;
          const status = state.outreach[s.id] ?? "to-contact";
          const d = draftFor(m);
          return (
            <div key={s.id} className="short-item">
              <div className="short-row">
                <ScoreRing score={m.score} />
                <div className="grow">
                  <div className="name">{s.name}</div>
                  <div className="muted">{s.university} · {topicLabels(m.shared.length ? m.shared : s.topics.slice(0, 2)).join(", ")}</div>
                </div>
                <select
                  value={status}
                  onChange={(e) => dispatch({ type: "set-outreach", id: s.id, status: e.target.value as OutreachStatus })}
                  aria-label={`Status for ${s.name}`}
                >
                  {(Object.keys(STATUS_LABEL) as OutreachStatus[]).map((k) => <option key={k} value={k}>{STATUS_LABEL[k]}</option>)}
                </select>
                <button onClick={() => setOpen(open === s.id ? null : s.id)}>{open === s.id ? "Close" : "Draft email"}</button>
                <button className="link danger" onClick={() => dispatch({ type: "remove-like", id: s.id })}>Remove</button>
              </div>

              {open === s.id && (
                <div className="email">
                  <div className="field">
                    <label>To</label>
                    <input value={d.to} readOnly />
                  </div>
                  <div className="field">
                    <label htmlFor={`subj-${s.id}`}>Subject</label>
                    <input id={`subj-${s.id}`} value={d.subject} onChange={(e) => edit(m, { subject: e.target.value })} />
                  </div>
                  <div className="field">
                    <label htmlFor={`body-${s.id}`}>Message</label>
                    <textarea id={`body-${s.id}`} rows={14} value={d.body} onChange={(e) => edit(m, { body: e.target.value })} />
                  </div>
                  <p className="hint">Edit it so it sounds like you, and attach your CV when you send it.</p>
                  <div className="actions">
                    <button onClick={() => copy(s.id, d)}>{copied === s.id ? "Copied ✓" : "Copy"}</button>
                    <a className="button primary" href={mailtoLink(d)} onClick={() => dispatch({ type: "set-outreach", id: s.id, status: status === "replied" ? "replied" : "emailed" })}>
                      Open in mail app
                    </a>
                    <button className="link" onClick={() => setDrafts(({ [s.id]: _, ...rest }) => rest)}>Reset draft</button>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
