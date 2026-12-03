<p align="center"><img src="mockup/public/icon.svg" width="72" alt="Shetu mark: an arch bridge" /></p>

<h1 align="center">Shetu (সেতু)</h1>
<p align="center"><b>The job you come back to should be the job you left.</b><br/>
AI role continuity for long leave · Team_Anomaly · Aethermind 2026</p>

<p align="center">
<a href="https://spicyfalcon619.github.io/shetu-aethermind/">Live mockup</a> ·
<a href="docs/deck/Shetu-Team_Anomaly-Aethermind-2026.pdf">Pitch deck (PDF)</a> ·
<a href="DESIGN.md">Design rules</a>
</p>

---

When a bank officer goes on six months of maternity leave, her job does not stop. The monthly report to head office is due on the 5th. Loans up to 10 lakh still need her signature. Six SME clients still expect her weekly call. Most of this is in nobody's handover document, and some of it is in nobody's job description.

So the work is dropped, a colleague who cannot sign a 10 lakh disbursement ends up holding it, another colleague quietly works more hours than they have, and the "temporary" arrangement is still there when she comes back. In Bangladesh's banks the number of women staff fell by about 2,000 in the first six months of 2025 (Bangladesh Bank figures). Long leave is where many of those careers bend.

**Shetu** is a tool for HR and line managers that keeps the role whole through the leave, in three stages:

| Stage | What happens | Who acts |
|---|---|---|
| **Map the job** (before leave) | An interview in Bangla, English or Banglish, one question at a time, builds a **Role Map**. Every duty carries evidence: her exact words, a line of the job description, or a suggestion only she can confirm | The employee |
| **Hold the role** (during leave) | The AI proposes a colleague for every duty and says why. **Rules decide** whether the plan can be approved: coverage, spare hours, signing limits. Colleagues **ask the handover** instead of calling her | The manager, the colleagues |
| **Guard the return** (at return) | She states what she needs (for example, leaving by 4 pm for 8 weeks). Rules find the clashes; the AI proposes fixes. **Nothing moves to someone else for good without her agreement** | The employee and the manager |

It is built around maternity leave because that is the longest and highest-stakes planned leave, and it works the same for paternity, study, medical or Hajj leave. There is no field for the reason for leave, so the software cannot tell, and does not need to.

## Round 1: what is in this repository today

The Aethermind rules allow only a static frontend and documentation before 11 December 2026. So this repository holds:

- **`mockup/`**, a clickable frontend-only prototype (React, TypeScript, Vite) of one complete case at a synthetic bank. **There is no backend, no database and no AI model in it.** What is scripted and what is computed:

  | Scripted (stands in for the AI, built 11 to 20 Dec) | Computed live in your browser |
  |---|---|
  | The interview questions and answers | All eight plan rules (Q1, Q2, C1 to C5, G1) on the current state |
  | The AI's cover proposal and its reasons | Hours per colleague against their spare hours |
  | The handover answers and the refusal | Signing limits compared as taka amounts |
  | The meaning of the change report | Re-checking the plan after a change |
  | The English and Bangla return explanation | The audit trail of every decision you make |

  Try it: change any owner on the cover plan (or set "No owner"), remove or confirm duties on the Role Map, and the rules react. Decisions are kept while you move between screens; "Restart the walk-through" resets them.
- **`docs/deck/`**, the 7-page pitch deck.
- **`docs/screens/`**, screenshots of every step.
- **`DESIGN.md`**, the design rules every screen, slide and video follows.

All backend, database, retrieval and AI code is written during the build window (11 to 20 December), committed daily from each member's own GitHub account.

## The case in the mockup

Tahmina Rahman, Senior Officer in SME Credit at *Padma Commercial Bank* (a synthetic bank), goes on leave from 12 January to 10 May 2027. Her manager is Shafiq Ahmed. Everything below is in the live mockup.

| | |
|---|---|
| ![All leaves](docs/screens/00-start.png) | **All leaves.** The manager's home: what needs a decision today, and every leave by stage. |
| ![Interview](docs/screens/02-interview-done.png) | **Interview.** Tahmina answers in Banglish. Five of the seven duties Shetu finds are not in her job description, each kept with her exact words. |
| ![Role Map](docs/screens/03-rolemap.png) | **Role Map.** She confirms her own map. A suggested duty ("coaching new officers") counts only after she says yes. |
| ![Cover plan, failing](docs/screens/04-cover-fail.png) | **Cover plan.** The AI's proposal gives Arif 5 hours a week (he has 4) and a 10 lakh signing duty (his limit is 5 lakh). Two rules fail, so approval is locked. |
| ![Cover plan, approved](docs/screens/06-cover-approved.png) | **Fixed and approved.** Shafiq moves the signing duty to Rumana, who holds the same limit. Every rule passes. |
| ![Ask the handover](docs/screens/08-during-ask.png) | **Ask the handover.** Rumana asks how the monthly report is sent and gets an answer with its sources. A question the handover cannot answer is refused and goes to Shafiq, never to Tahmina. |
| ![Return](docs/screens/10-return.png) | **Return.** Rules find where her return needs clash with her duties and propose fixes. The return guard stops a duty moving to Sabbir for good without her decision. |
| ![HR view](docs/screens/12-hr.png) | **HR view.** Every leave across the bank, and an audit trail of who decided what and why. |

## The rules

The AI only proposes. These checks decide. In the mockup they run in the browser on the current state; in the build they become plain Python on the server:

| Rule | Checks | Why it matters |
|---|---|---|
| Q1 Quotes are real | A duty marked *said* quotes the interview word for word | Stops the model inventing duties |
| Q2 Employee confirmed | A *suggested* duty counts only after the employee confirms it | Separates fact from guess |
| C1 Full coverage | Every duty has an owner on every day of the leave | Nothing is dropped |
| C2 Capacity | Nobody is given more hours than they said they can spare | Colleagues are not quietly overloaded |
| C3 Signing authority | An approval duty goes only to someone with the same signing limit | No compliance breach while the owner is away |
| C4 Quiet leave | Nothing is ever sent to the person on leave | The leave is really leave |
| C5 Cover ends | Every assignment ends on the return date | Temporary stays temporary |
| R1 Return guard | A duty can stay with a colleague only with the employee's agreement | The job she returns to is the job she left |
| G1 Manager approves | Only the manager can approve a plan | A person decides, not the model |

## Architecture (build window)

```mermaid
flowchart LR
  E[Employee] --> W[Web app<br/>React + TypeScript]
  M[Manager] --> W
  C[Colleague] --> W
  H[HR] --> W
  W --> API[FastAPI<br/>typed schemas, role checks]
  API --> ORC[Orchestrator<br/>our own code]
  ORC --> INT[AI role: interviewer]
  ORC --> PLN[AI role: cover planner]
  ORC --> RAG[Ask the handover<br/>retrieval with citations]
  INT & PLN --> GW[Model gateway<br/>primary, fallback, local option]
  ORC --> RULES[Rules engine<br/>Q1-Q2, C1-C5, R1, G1]
  API --> DB[(PostgreSQL + pgvector<br/>append-only audit log)]
  RAG --> DB
```

- **Every AI reply is validated** against a typed schema and retried if malformed; it never writes to the database directly.
- **Retrieval** ("ask the handover") searches only this leave's Role Map, interview and uploaded SOPs, answers with the passages it used, and refuses below a similarity threshold.
- **Models are configuration**, not code: a fast open model as the primary, an automatic fallback, and a local model for banks whose data must stay inside.

### Data model (first draft)

`person` · `leave` (dates, employee, manager; no reason field) · `duty` (title, frequency, hours, evidence type, quote or source, signing limit) · `availability` (colleague, spare hours, signing limit) · `assignment` (duty, owner, start, end) · `change_request` · `return_need` · `return_item` · `transcript_turn` · `document_chunk` (embedding) · `audit_event`.

## Build plan, 11 to 20 December

| Days | Maruf (backend, rules, frontend) | Mahadi (AI, retrieval, evaluation) |
|---|---|---|
| 1–2 | FastAPI, PostgreSQL, sign-in by role, audit log | Model gateway with fallback; interviewer prompt and schema |
| 3–4 | Role Map API and screens, confirmation | Duty extraction with quote check; three synthetic cases in three languages |
| 5–6 | Rules engine, cover plan and approval screens | Cover planner with reasons |
| 7 | One-sentence changes and re-check | Ask the handover: embeddings, retrieval, citations, refusal |
| 8 | Return fit and return guard, HR view | Return explanation in English and Bangla |
| 9–10 | Tests, deployment, polish | Evaluation against a plain checklist and a general chatbot |

## How we will measure it

On synthetic cases with answer keys (the same cases for every method):

- **Hidden duties found:** duties missing from the job description that the interview recovers.
- **Unsafe plans caught:** proposals breaking capacity or signing limits that the rules block.
- **Quote accuracy:** share of *said* duties whose quote really appears in the transcript.
- **Answer grounding:** share of "ask the handover" answers supported by a cited passage, and correct refusals.
- **Manager effort:** minutes from a finished interview to an approved plan.

In a pilot, the outcome that matters is the **share of employees in the same or a better role 12 months after return** (UN SDG target 8.5).

## Sources for the figures in the deck

The problem slide puts four separate measures side by side. They come from different sources and years; they are not one group followed over time.

| Figure | Source |
|---|---|
| 66.7% of girls passed SSC (boys 57.9%) | SSC 2026 results, reported by Prothom Alo and Dhaka Tribune |
| 38.4% of women in the labour force (men 80%) | Bangladesh Bureau of Statistics, Labour Force Survey 2024 |
| 17% of bank staff are women | Bangladesh Bank, gender equality reports (2025) |
| 9.2% of top bank positions held by women | Bangladesh Bank, July to December 2022 |
| 37,649 to 35,782 women in banks and financial institutions, January to June 2025 | Bangladesh Bank, reported by Prothom Alo and The Business Standard |
| 25.8% of 1,100 returnship applicants named motherhood as the reason for their career break | BRAC applicant survey, reported by The Business Standard |
| 213,000 staff across 61 banks | Bangladesh Bank |

Prices, revenue and AI cost on the business slide are **projections and assumptions**, not results. We have no customers or pilots yet.

## Team_Anomaly

Ahmad Maruf Hossain (lead) and Mohammad Mahadi Hasan, Computer Science and Engineering, United International University.

## AI and third-party use

- The mockup, the deck and these documents were prepared with help from an AI coding assistant (Claude Code). The team reviewed every file and is responsible for all of it.
- Fonts: Plus Jakarta Sans and Hind Siliguri (Google Fonts). Libraries: React, Vite, TypeScript.
- All people, organisations and case figures in the mockup are synthetic. Statistics in the deck come from the public sources named on each slide.
- Any image or video made fully by AI will be labelled as such.

## Licence

MIT. See [LICENSE](LICENSE).
