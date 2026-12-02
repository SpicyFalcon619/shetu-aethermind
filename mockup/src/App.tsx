import { useState, type ReactNode } from "react";
import {
  ASK, CLASHES, COLLEAGUES, DUTIES, EMPLOYEE, FIXED, HR, INTERVIEW, LEAVE, LEAVES, MANAGER, ORG, PROPOSAL, RETURN_NEEDS,
  checkPlan, loadOf, type Duty, type Person,
} from "./data";
import {
  Badge, IconArrow, IconBack, IconBulb, IconCheck, IconDoc, IconInfo, IconLock, IconMic, IconQuote, IconRefresh, IconSearch,
  IconSend, IconShield, IconUsers, IconX,
} from "./icons";

type Step = "start" | "interview" | "rolemap" | "cover" | "during" | "return" | "hr";

const STEPS: { id: Step; label: string; stage: string; who: Person | null }[] = [
  { id: "start", label: "All leaves", stage: "", who: null },
  { id: "interview", label: "Interview", stage: "Map the job", who: EMPLOYEE },
  { id: "rolemap", label: "Role Map", stage: "Map the job", who: EMPLOYEE },
  { id: "cover", label: "Cover plan", stage: "Hold the role", who: MANAGER },
  { id: "during", label: "During leave", stage: "Hold the role", who: COLLEAGUES[1] },
  { id: "return", label: "Return", stage: "Guard the return", who: EMPLOYEE },
  { id: "hr", label: "HR view", stage: "Across the bank", who: HR },
];

const person = (id: string) => COLLEAGUES.find((c) => c.id === id)!;

function Avatar({ p, size = 32 }: { p: Person; size?: number }) {
  return <span className="avatar" style={{ width: size, height: size, fontSize: size * 0.36 }}>{p.initials}</span>;
}

function EvidenceChip({ d }: { d: Duty }) {
  if (d.evidence === "said") return <span className="chip chip-green"><IconQuote size={13} />Said</span>;
  if (d.evidence === "documented") return <span className="chip chip-sand"><IconDoc size={13} />Documented</span>;
  return <span className="chip chip-amber"><IconBulb size={13} />Suggested</span>;
}

function Card({ title, sub, right, children }: { title?: string; sub?: string; right?: ReactNode; children: ReactNode }) {
  return (
    <section className="card">
      {(title || right) && (
        <header className="card-head">
          <div>
            {title && <h2>{title}</h2>}
            {sub && <p className="muted">{sub}</p>}
          </div>
          {right}
        </header>
      )}
      {children}
    </section>
  );
}

/* ---------------- screens ---------------- */

function Start({ go }: { go: (s: Step) => void }) {
  return (
    <div className="home">
      <div className="home-head">
        <div>
          <h1>Leaves at Padma Commercial Bank</h1>
          <p className="muted">Five planned leaves this year. Two need a decision from you today.</p>
        </div>
        <button className="btn btn-primary" onClick={() => go("interview")}>Open Tahmina's leave <IconArrow size={16} /></button>
      </div>
      <div className="home-grid">
        <section className="card">
          <header className="card-head"><h2>Needs your decision</h2></header>
          <ul className="queue">
            <li>
              <Avatar p={EMPLOYEE} size={32} />
              <div><b>Tahmina Rahman</b><p className="muted small">Cover plan waiting for approval · leave starts 12 Jan</p></div>
              <button className="btn btn-outline btn-sm" onClick={() => go("cover")}>Review plan</button>
            </li>
            <li>
              <Avatar p={{ id: "s", name: "Sharmin Sultana", initials: "SS", role: "" }} size={32} />
              <div><b>Sharmin Sultana</b><p className="muted small">Back on Sunday · one duty would move to a colleague for good</p></div>
              <button className="btn btn-outline btn-sm" onClick={() => go("return")}>See return check</button>
            </li>
          </ul>
        </section>
        <section className="card how">
          <header className="card-head"><h2>How Shetu handles a leave</h2></header>
          <dl>
            <dt>Before leave</dt><dd>The employee describes their job in Bangla, English or Banglish. Shetu builds a Role Map where every duty has evidence.</dd>
            <dt>During leave</dt><dd>The AI proposes cover; rules check hours, signing limits and coverage before a manager can approve. Colleagues ask the handover, not the person on leave.</dd>
            <dt>At return</dt><dd>Rules fit the return to what the employee needs, and nothing moves to someone else for good without their agreement.</dd>
          </dl>
        </section>
      </div>
      <section className="card">
        <header className="card-head"><h2>All leaves</h2><span className="muted small">Shetu never records why someone is on leave</span></header>
        <table className="table">
          <thead><tr><th>Employee</th><th>Team</th><th>Stage</th><th>What it needs</th></tr></thead>
          <tbody>
            {LEAVES.map((l) => (
              <tr key={l.name}><td><b>{l.name}</b></td><td>{l.team}</td><td>{l.stage}</td><td><span className={`status ${l.tone}`}>{l.note}</span></td></tr>
            ))}
          </tbody>
        </table>
      </section>
      <p className="note"><IconInfo size={14} /> Round 1 mockup for Aethermind 2026: a static frontend that replays one scripted case with synthetic data. No backend and no AI run here; the working product is built from 11 to 20 December.</p>
    </div>
  );
}

function Interview() {
  const [shown, setShown] = useState(1);
  const done = shown >= INTERVIEW.length;
  const found = shown >= 4 ? 5 : shown >= 2 ? 4 : 0;
  const list = DUTIES.filter((d) => d.evidence === "said").slice(0, found);
  return (
    <div className="grid-2">
      <Card title="Interview" sub="One question at a time, in Bangla, English or Banglish. Shetu never asks why someone is going on leave." right={<span className="chip chip-sand">{Math.ceil(shown / 2)} of about 12 questions</span>}>
        <div className="chat">
          {INTERVIEW.slice(0, shown).map((m, i) => (
            <div key={i} className={`bubble ${m.who === "me" ? "me" : "ai"}`}>{m.text}</div>
          ))}
        </div>
        <div className="composer">
          <span className="fake-input">{done ? "Interview continues…" : shown % 2 === 1 ? INTERVIEW[shown]?.text.slice(0, 64) + "…" : "Waiting for Shetu's next question"}</span>
          <button className="btn btn-icon" title="Voice input (planned)"><IconMic /></button>
          <button className="btn btn-primary" disabled={done} onClick={() => setShown((n) => Math.min(INTERVIEW.length, n + 2))}>
            <IconSend size={16} /> {shown === 1 ? "Send answer" : done ? "Done" : "Next"}
          </button>
        </div>
      </Card>
      <Card title="Role Map, building live" sub="Each duty keeps its evidence: her exact words, the job description, or a suggestion she must confirm.">
        <div className="stats">
          <div><b>{list.length}</b><span>Duties found</span></div>
          <div><b>{list.filter((d) => d.notInJd).length}</b><span>Not in job description</span></div>
          <div><b>{list.reduce((s, d) => s + d.hours, 0)}</b><span>Hours a week</span></div>
        </div>
        {list.length === 0 && <p className="empty">Duties appear here as she answers.</p>}
        <ul className="duty-list">
          {list.map((d) => (
            <li key={d.id} className="duty fade-in">
              <div className="duty-top"><b>{d.title}</b><EvidenceChip d={d} /></div>
              {d.quote && <blockquote>“{d.quote}”</blockquote>}
              {d.notInJd && <span className="tag-crimson">Not in her job description</span>}
            </li>
          ))}
        </ul>
      </Card>
    </div>
  );
}

function RoleMap() {
  const [confirmed, setConfirmed] = useState<Record<string, boolean>>({});
  return (
    <Card title="Tahmina's Role Map" sub={`7 duties, 5 of them missing from the job description. She confirms her own map; a suggestion counts only after she says yes.`}>
      <ul className="duty-list wide">
        {DUTIES.map((d) => (
          <li key={d.id} className={`duty ${confirmed[d.id] ? "is-confirmed" : ""}`}>
            <div className="duty-top">
              <div>
                <b>{d.title}</b>
                <div className="muted small">{d.frequency} · {d.hours} h a week{d.authority ? ` · signing limit ${d.authority}` : ""}</div>
              </div>
              <EvidenceChip d={d} />
            </div>
            {d.quote && <blockquote>“{d.quote}”</blockquote>}
            {d.source && <p className="source"><IconDoc size={13} /> {d.source}</p>}
            <div className="row">
              {d.notInJd && <span className="tag-crimson">Not in job description</span>}
              <span className="spacer" />
              {confirmed[d.id] ? (
                <span className="chip chip-green"><IconCheck size={13} />Confirmed by Tahmina</span>
              ) : (
                <>
                  <button className="btn btn-primary btn-sm" onClick={() => setConfirmed((c) => ({ ...c, [d.id]: true }))}>{d.evidence === "suggested" ? "Yes, I do this" : "Confirm"}</button>
                  <button className="btn btn-ghost btn-sm">Remove</button>
                </>
              )}
            </div>
          </li>
        ))}
      </ul>
    </Card>
  );
}

function Cover() {
  const [fixed, setFixed] = useState(false);
  const [approved, setApproved] = useState(false);
  const [why, setWhy] = useState<string | null>(null);
  const plan = fixed ? FIXED : Object.fromEntries(Object.entries(PROPOSAL).map(([k, v]) => [k, v.to]));
  const rules = checkPlan(plan);
  const failing = rules.filter((r) => !r.ok).length;
  return (
    <div className="grid-cover">
      <Card title="Cover plan" sub="The AI proposes a colleague for each duty and says why. Rules decide whether it can be approved." right={fixed ? <span className="chip chip-sand"><IconRefresh size={13} />Changed by Shafiq</span> : <span className="chip chip-sand">AI proposal</span>}>
        <table className="table">
          <thead><tr><th>Duty</th><th>h/wk</th><th>Held by</th><th>Why this person</th></tr></thead>
          <tbody>
            {DUTIES.map((d) => {
              const who = person(plan[d.id]);
              const changed = fixed && d.id === "D2";
              return (
                <tr key={d.id} className={changed ? "row-changed" : ""}>
                  <td><b>{d.title}</b>{d.authority && <div className="muted small">Signing limit {d.authority}</div>}</td>
                  <td>{d.hours}</td>
                  <td><span className="holder"><Avatar p={who} size={24} />{who.name}</span></td>
                  <td className="muted small">
                    {changed ? "Moved by Shafiq: holds the same 10 lakh signing limit." : PROPOSAL[d.id].why}{" "}
                    <button className="link" onClick={() => setWhy(d.id)}>Why?</button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
        <div className="load">
          {COLLEAGUES.map((c) => {
            const l = loadOf(plan, c.id);
            const over = l > (c.spare ?? 0);
            return (
              <div key={c.id} className="load-row">
                <span className="holder"><Avatar p={c} size={24} />{c.name}</span>
                <div className="bar"><div className={`fill ${over ? "over" : ""}`} style={{ width: `${Math.min(100, (l / 7) * 100)}%` }} /><div className="cap" style={{ left: `${((c.spare ?? 0) / 7) * 100}%` }} /></div>
                <span className={over ? "bad small" : "muted small"}>{l} of {c.spare} h</span>
              </div>
            );
          })}
        </div>
        {!fixed && (
          <button className="btn btn-outline" onClick={() => setFixed(true)}>Move “Sign disbursements” to Rumana</button>
        )}
      </Card>
      <aside className="card rules">
        <header className="card-head"><h2>Rules check</h2><span className={failing ? "bad small" : "good small"}>{failing ? `${failing} failing` : "All passing"}</span></header>
        <ul>
          {rules.map((r) => (
            <li key={r.code} className={r.ok ? "" : "fail"}>
              <span className={`dot ${r.ok ? "dot-ok" : "dot-bad"}`}>{r.ok ? <IconCheck size={12} /> : <IconX size={12} />}</span>
              <div><b>{r.name}</b> <span className="muted small">{r.code}</span><p className="small">{r.detail}</p></div>
            </li>
          ))}
        </ul>
        <button className="btn btn-primary btn-block" disabled={failing > 0 || approved} onClick={() => setApproved(true)}>
          {failing > 0 ? <><IconLock size={16} /> Locked until every rule passes</> : approved ? <><IconCheck size={16} /> Approved by Shafiq</> : "Approve plan as Shafiq"}
        </button>
      </aside>
      {why && (
        <div className="modal" onClick={() => setWhy(null)}>
          <div className="modal-card" onClick={(e) => e.stopPropagation()}>
            <h3>Why this proposal?</h3>
            <p className="muted small">Every proposal keeps its trail, so a manager or HR can check it later.</p>
            <ol className="trail">
              <li><b>Duty:</b> {DUTIES.find((d) => d.id === why)!.title} (evidence: {DUTIES.find((d) => d.id === why)!.evidence})</li>
              <li><b>Planner's reason:</b> {PROPOSAL[why].why}</li>
              <li><b>Rules checked:</b> {rules.map((r) => `${r.code} ${r.ok ? "pass" : "fail"}`).join(", ")}</li>
              <li><b>Decision:</b> {approved ? "Approved by Shafiq Ahmed" : "Waiting for the manager"}</li>
            </ol>
            <button className="btn btn-ghost" onClick={() => setWhy(null)}>Close</button>
          </div>
        </div>
      )}
    </div>
  );
}

function During() {
  const [asked, setAsked] = useState<number | null>(null);
  const [rechecked, setRechecked] = useState(false);
  return (
    <div className="grid-2">
      <Card title="A change takes one sentence" sub="A colleague or the manager reports a change in plain words. Shetu re-checks the whole plan.">
        <div className="bubble me">Ami next 2 week training e thakbo, Thursday er overdue review korte parbo na.</div>
        <p className="muted small">Sabbir Hossain · 3 Feb 2027</p>
        <div className="change">
          <p><b>Understood as:</b> Sabbir is unavailable 3 to 17 February. Affects: Thursday overdue-loan watchlist review (backup reviewer).</p>
          {rechecked ? (
            <p className="good"><IconCheck size={14} /> Re-checked: Rumana covers the two Thursdays. All rules pass.</p>
          ) : (
            <button className="btn btn-primary btn-sm" onClick={() => setRechecked(true)}>Approve and re-check plan</button>
          )}
        </div>
      </Card>
      <Card title="Ask the handover" sub="The covering colleague asks Shetu instead of calling the person on leave. Answers come only from the handover, with sources.">
        <div className="ask-qs">
          {ASK.map((a, i) => (
            <button key={i} className={`ask-q ${asked === i ? "active" : ""}`} onClick={() => setAsked(i)}><IconSearch size={14} />{a.q}</button>
          ))}
        </div>
        {asked !== null && (
          <div className={`answer fade-in ${ASK[asked].refused ? "refused" : ""}`}>
            <p>{ASK[asked].answer}</p>
            {ASK[asked].sources.length > 0 && (
              <div className="sources">{ASK[asked].sources.map((s) => <span key={s}><IconQuote size={13} />{s}</span>)}</div>
            )}
            {ASK[asked].refused && <p className="small muted"><IconShield size={13} /> Rule C4: nothing is ever sent to the person on leave.</p>}
          </div>
        )}
        {asked === null && <p className="empty">Pick a question Rumana might ask.</p>}
      </Card>
    </div>
  );
}

function Return() {
  const [accepted, setAccepted] = useState<Record<number, boolean>>({});
  const [decision, setDecision] = useState<null | "back" | "stays">(null);
  return (
    <div className="grid-2">
      <Card title="Fit the return" sub="Before she returns, Tahmina says what she needs. Rules find the clashes; the AI proposes fixes; she and Shafiq decide.">
        <ul className="needs">{RETURN_NEEDS.map((n) => <li key={n}><IconCheck size={14} />{n}</li>)}</ul>
        {CLASHES.map((c, i) => (
          <div key={c.duty} className="clash">
            <p><b>{c.duty}</b></p>
            <p className="bad small">{c.clash}</p>
            <p className="small"><IconBulb size={13} /> {c.fix}</p>
            {accepted[i] ? <span className="chip chip-green"><IconCheck size={13} />Agreed by Tahmina and Shafiq</span> : <button className="btn btn-outline btn-sm" onClick={() => setAccepted((a) => ({ ...a, [i]: true }))}>Accept fix</button>}
          </div>
        ))}
      </Card>
      <Card title="Return guard" sub="Nothing moves to someone else for good without her agreement. The leave cannot close until she decides.">
        <div className={`guard ${decision ? "resolved" : ""}`}>
          <p><b>Weekly calls with six key SME clients</b></p>
          <p className="small">Sabbir has asked to keep these calls permanently.</p>
          {!decision && <p className="bad small"><IconShield size={13} /> Needs Tahmina's decision before the leave can close.</p>}
          {decision ? (
            <p className="good">{decision === "back" ? "Returned to Tahmina." : "Stays with Sabbir, with Tahmina's agreement."} Recorded in the audit log.</p>
          ) : (
            <div className="row"><button className="btn btn-primary btn-sm" onClick={() => setDecision("back")}>Return it to me</button><button className="btn btn-ghost btn-sm" onClick={() => setDecision("stays")}>I agree it stays</button></div>
          )}
        </div>
        <div className="explain">
          <p className="small"><b>Your return, explained</b> (English and Bangla, written by Shetu from the comparison above)</p>
          <p className="small">Welcome back, Tahmina. Six of your seven duties come back to you unchanged. The monthly report now uses the new SME-PR-3 template. One item, the client calls, needs your decision first.</p>
          <p className="small bn">স্বাগতম, তাহমিনা। আপনার সাতটি দায়িত্বের ছয়টি আগের মতোই আপনার কাছে ফিরে আসছে। ক্লায়েন্ট কলের বিষয়ে আগে আপনার সিদ্ধান্ত দরকার।</p>
        </div>
      </Card>
    </div>
  );
}

function HrView() {
  return (
    <div className="grid-hr">
      <div className="kpis">
        {[["5", "Leaves this year"], ["2", "Need a decision"], ["0", "Duties dropped"], ["100%", "Returned to the same role"]].map(([v, l]) => (
          <div key={l} className="kpi"><b>{v}</b><span>{l}</span></div>
        ))}
      </div>
      <Card title="Leaves across the bank" sub="One record per leave. HR sees the stage and what needs attention, never the reason for leave.">
        <table className="table">
          <thead><tr><th>Employee</th><th>Team</th><th>Stage</th><th>Needs</th></tr></thead>
          <tbody>
            {LEAVES.map((l) => (
              <tr key={l.name}><td><b>{l.name}</b></td><td>{l.team}</td><td>{l.stage}</td><td><span className={`status ${l.tone}`}>{l.note}</span></td></tr>
            ))}
          </tbody>
        </table>
      </Card>
      <Card title="Audit trail" sub="Who did what, when, and why the AI suggested it.">
        <ul className="audit">
          <li><span className="muted small">12 Jan, 10:04</span> Shafiq Ahmed approved the cover plan (8 of 8 rules passing)</li>
          <li><span className="muted small">12 Jan, 09:58</span> Shafiq moved “Sign disbursements” from Arif to Rumana (C2 and C3 fixed)</li>
          <li><span className="muted small">11 Jan, 16:20</span> Tahmina confirmed 7 duties, including 1 suggestion</li>
          <li><span className="muted small">11 Jan, 15:42</span> Interview finished: 7 duties, 5 not in the job description</li>
        </ul>
      </Card>
    </div>
  );
}

/* ---------------- shell ---------------- */

export default function App() {
  const [step, setStep] = useState<Step>("start");
  const idx = STEPS.findIndex((s) => s.id === step);
  const cur = STEPS[idx];
  const screens: Record<Step, ReactNode> = {
    start: <Start go={setStep} />,
    interview: <Interview />,
    rolemap: <RoleMap />,
    cover: <Cover />,
    during: <During />,
    return: <Return />,
    hr: <HrView />,
  };
  return (
    <div className="app">
      <header className="topbar">
        <div className="brand"><Badge /><span className="wordmark">Shetu <span className="bn">সেতু</span></span><span className="org muted">{ORG}</span></div>
        <span className="muted small">Signed in as Shafiq Ahmed, Branch Credit Manager</span>
      </header>
      <div className="body">
        <nav className="nav">
          {STEPS.map((s, i) => (
            <button key={s.id} className={`nav-item ${s.id === step ? "active" : ""} ${i === 0 ? "nav-home" : ""}`} onClick={() => setStep(s.id)}>
              <span>
                <b>{s.label}</b>
                {s.stage && <small>{s.stage}{s.who ? ` · ${s.who.name.split(" ")[0]}` : ""}</small>}
              </span>
            </button>
          ))}
          <div className="nav-note"><IconUsers size={14} /> The AI proposes, rules check, people decide.</div>
        </nav>
        <main className="main">
          {cur.who && (
            <div className="viewing">
              <Avatar p={cur.who} size={28} />
              <span>Viewing as <b>{cur.who.name}</b>, {cur.who.role}</span>
              <span className="spacer" />
              <span className="muted small">Leave {LEAVE.start} to {LEAVE.end} · {LEAVE.weeks} weeks</span>
            </div>
          )}
          {screens[step]}
          {step !== "start" && (
            <div className="stepper">
              <button className="btn btn-ghost" disabled={idx <= 1} onClick={() => setStep(STEPS[idx - 1].id)}><IconBack size={16} /> Back</button>
              <span className="muted small">{STEPS[idx + 1] ? `Next: ${STEPS[idx + 1].label}` : "End of the walk-through"}</span>
              <button className="btn btn-primary" disabled={idx >= STEPS.length - 1} onClick={() => setStep(STEPS[idx + 1].id)}>Next <IconArrow size={16} /></button>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
