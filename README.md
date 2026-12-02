# Shetu (সেতু): AI role continuity for long leave

**Team_Anomaly** · Ahmad Maruf Hossain (lead) and Mohammad Mahadi Hasan · United International University, CSE
**Aethermind 2026** · Track: Industry and Enterprise Automation · UN SDG target **8.5** (also 5.5 and 8.8)

Shetu keeps a job safe while its owner is on leave. Before a long leave it maps the work the person really does, including the duties nobody wrote down. During the leave it proposes fair cover that rules check before a manager can approve it. At return, nothing in the job moves to someone else for good without the person's agreement. Built around maternity leave, the hardest case; works for any planned leave; never asks why someone is away.

## Round 1 status (what this repository contains now)

As the Aethermind rules require, **this repository currently contains only a static frontend mockup and documentation.** There is no backend, database, API or AI code. The mockup replays one scripted case with synthetic data. All backend, database and AI code will be written during the 11 to 20 December 2026 build window, with commits from each member's own account.

| | |
|---|---|
| Live mockup | see the repository's GitHub Pages link |
| Pitch deck | `docs/deck/Shetu-Aethermind-2026-Team_Anomaly.pdf` |
| Mockup source | `mockup/` (React, TypeScript, Vite; static build) |
| Screenshots | `docs/screens/` |

Run the mockup locally:

```bash
cd mockup
pnpm install
pnpm dev
```

## Planned architecture (build window)

- **Frontend:** React and TypeScript, works on phones.
- **Backend:** Python FastAPI with typed schemas for every request and every AI reply; role-based access.
- **Data:** PostgreSQL with pgvector; append-only audit log.
- **AI:** two roles (an interviewer and a cover planner) coordinated by our own code; every reply validated; quotes checked word for word against the interview.
- **Retrieval:** "Ask the handover": answers from the Role Map, interview and uploaded SOPs, with citations, or a refusal.
- **Rules:** plain Python checks for coverage, capacity, signing authority, quiet leave, end dates, the return guard and manager approval.
- **Models:** one gateway with a primary model, automatic fallback, and a local-model option.

## AI and third-party use (disclosure)

- The static mockup, pitch deck and documentation were prepared with help from an AI coding assistant (Claude Code). Every file was reviewed by the team, and the team is responsible for all of it.
- Fonts: Plus Jakarta Sans and Hind Siliguri (Google Fonts). Libraries: React, Vite, TypeScript.
- All people, organisations and figures in the mockup are synthetic. The statistics in the deck come from the public sources named on each slide.
- Any AI-generated image or video will be labelled as such.

## Licence

MIT. See `LICENSE`.
