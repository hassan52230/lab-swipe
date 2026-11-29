import { useMemo, useState } from "react";
import { profileTopics, topicLabels, topTopics } from "../lib/match";
import { pdfToText } from "../lib/pdf";
import type { Opening, Profile } from "../lib/types";

const GOALS: Opening[] = ["PhD", "Master's thesis", "Research assistant", "Internship"];

const EMPTY: Profile = { name: "", currentRole: "", goal: "PhD", cvText: "", interests: "", highlights: "" };

export default function ProfileForm({ initial, onSave }: { initial: Profile | null; onSave: (p: Profile) => void }) {
  const [profile, setProfile] = useState<Profile>(initial ?? EMPTY);
  const [fileState, setFileState] = useState<{ busy: boolean; message: string; error: boolean }>({ busy: false, message: "", error: false });
  const detected = useMemo(() => topTopics(profileTopics(profile)), [profile]);

  const set = <K extends keyof Profile>(key: K, value: Profile[K]) => setProfile((p) => ({ ...p, [key]: value }));

  const loadFile = async (file: File | undefined) => {
    if (!file) return;
    setFileState({ busy: true, message: `Reading ${file.name}…`, error: false });
    try {
      const isPdf = file.type === "application/pdf" || /\.pdf$/i.test(file.name);
      const text = isPdf ? await pdfToText(file) : await file.text();
      if (!text.trim()) throw new Error("No text found. If it's a scanned PDF, paste the text instead.");
      set("cvText", text);
      setFileState({ busy: false, message: `Loaded ${file.name} (${text.split(/\s+/).length} words).`, error: false });
    } catch (err) {
      setFileState({ busy: false, message: err instanceof Error ? err.message : "Couldn't read that file.", error: true });
    }
  };

  const canSave = profile.name.trim() && (profile.cvText.trim() || profile.interests.trim());

  return (
    <form
      className="profile"
      onSubmit={(e) => {
        e.preventDefault();
        if (canSave) onSave(profile);
      }}
    >
      <div className="intro">
        <h1>Find the supervisor who fits your research.</h1>
        <p>Add your CV and interests. Lab Swipe ranks supervisors by topic overlap, you swipe through them, and it drafts a first email to each one you like.</p>
      </div>

      <div className="form-grid">
        <div className="field">
          <label htmlFor="name">Your name</label>
          <input id="name" value={profile.name} onChange={(e) => set("name", e.target.value)} placeholder="Sam Rivera" />
        </div>
        <div className="field">
          <label htmlFor="role">Where you are now</label>
          <input id="role" value={profile.currentRole} onChange={(e) => set("currentRole", e.target.value)} placeholder="final-year BSc Computer Science student at …" />
        </div>
        <div className="field">
          <label htmlFor="goal">Looking for</label>
          <select id="goal" value={profile.goal} onChange={(e) => set("goal", e.target.value as Opening)}>
            {GOALS.map((g) => <option key={g}>{g}</option>)}
          </select>
        </div>
      </div>

      <div className="field">
        <label htmlFor="cv">CV</label>
        <div className="file-row">
          <input id="cv-file" type="file" accept=".pdf,.txt,.md,application/pdf,text/plain" onChange={(e) => loadFile(e.target.files?.[0])} disabled={fileState.busy} />
          {fileState.message && <span className={fileState.error ? "error" : "hint"}>{fileState.message}</span>}
        </div>
        <textarea id="cv" rows={8} value={profile.cvText} onChange={(e) => set("cvText", e.target.value)} placeholder="Upload a PDF or text file above, or paste your CV here." />
      </div>

      <div className="field">
        <label htmlFor="interests">Research interests</label>
        <input id="interests" value={profile.interests} onChange={(e) => set("interests", e.target.value)} placeholder="e.g. NLP, healthcare, AI agents" />
        <span className="hint">These count three times as much as CV mentions.</span>
      </div>

      <div className="field">
        <label htmlFor="highlights">Highlights for your emails (one per line, optional)</label>
        <textarea id="highlights" rows={3} value={profile.highlights} onChange={(e) => set("highlights", e.target.value)} placeholder={"Built a RAG chatbot over 500 PDFs\nThesis on invoice extraction with LLMs"} />
      </div>

      <div className="detected">
        <strong>Topics we found:</strong>{" "}
        {detected.length ? topicLabels(detected).map((t) => <span key={t} className="chip">{t}</span>) : <span className="hint">none yet</span>}
      </div>

      <button type="submit" className="primary" disabled={!canSave}>
        {initial ? "Save and re-rank" : "Start swiping"}
      </button>
    </form>
  );
}
