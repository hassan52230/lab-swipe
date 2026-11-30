# ◆ Lab Swipe

**Find a research supervisor the way you'd browse a dating app.** Upload your CV, and Lab Swipe
ranks supervisors by how well their research matches yours. Swipe right to shortlist, left to
pass, then get a personalised first email for everyone on your shortlist.

Runs entirely in the browser. Your CV is read on your own device and never uploaded anywhere.
No backend, no account, no API keys.

## How it works

1. **Profile**: upload your CV (PDF or text, read locally with pdf.js) or paste it, add your
   research interests and what you're looking for (PhD, master's thesis, research assistant,
   internship).
2. **Topic detection**: the text is matched against a dictionary of 31 research areas (NLP,
   robotics, FinTech, quantum computing, …), each with the phrases that signal it in a CV
   (`PyTorch` → deep learning, `LangGraph` → AI agents). Typed interests count three times as
   much as CV mentions.
3. **Ranking**: each supervisor's topics are weighted by position (their main area counts most)
   and scored against how strongly the topic shows up for you, giving a 0–100% match. Supervisors
   who aren't advertising the kind of position you want are ranked lower, not hidden.
4. **Swipe**: drag the card, use the buttons, or the keyboard (← pass, → shortlist, Z undo).
   Every card shows *why* it matched: the shared topics are ticked. Filter the deck by country,
   or to supervisors who are advertising the kind of position you want.
5. **Shortlist & outreach**: for each shortlisted supervisor you get an editable email that
   names their recent work, the topics you share and up to three highlights from your profile.
   Copy it or open it in your mail app, and track each one as *To contact → Emailed → Replied*.

Everything is saved in `localStorage`. "Start over" in the footer deletes it.

## The supervisor directory

`src/lib/supervisors.ts` ships with **18 fictional supervisors** at fictional universities
(email addresses use the reserved `.example` domain), so the demo works out of the box without
listing real people. To use it for a real search, replace that list with public faculty
information for the universities you're applying to. Each entry needs a name, university,
email, 2–4 topic ids from `src/lib/topics.ts`, a one-line bio, a recent paper and the positions
they're offering.

## Tech stack

React 18 · TypeScript (strict) · Vite 5 · pdf.js (loaded only when you pick a PDF) · Vitest.
Plain CSS with light and dark themes.

## Getting started

```bash
git clone https://github.com/hassan52230/lab-swipe.git
cd lab-swipe
npm install
npm run dev        # http://localhost:5173
```

```bash
npm test           # unit tests
npm run build      # type-check + production build into dist/
```

## Project structure

```
src/
├── lib/
│   ├── topics.ts       # Research-topic dictionary and phrase extraction
│   ├── match.ts        # Scoring and ranking
│   ├── email.ts        # Outreach email drafts and mailto links
│   ├── store.ts        # Swipes, undo, shortlist status, persistence
│   ├── pdf.ts          # In-browser PDF text extraction
│   ├── supervisors.ts  # Sample (fictional) directory
│   └── types.ts
├── components/         # ProfileForm, SwipeDeck, SupervisorCard, Shortlist
├── App.tsx
└── styles.css
tests/                  # Vitest tests for all of src/lib
```

## Ideas for next steps

- Import supervisors from a CSV, or from public sources such as ORCID and OpenAlex.
- An optional LLM pass (your own API key) to rewrite the draft email in your voice.
- Reminders to follow up when an email has had no reply for two weeks.

## Author

**Hassan Ghaffar** · GitHub: [@hassan52230](https://github.com/hassan52230)

Questions, ideas or bug reports are welcome: open an issue on this repository.

## License

MIT
