import { useEffect, useState, type ReactNode } from "react";
import {
  ASK, CLASHES, COLLEAGUES, DUTIES, EMPLOYEE, HR, INTERVIEW, LEAVE, LEAVES, MANAGER, ORG, PROPOSAL, PROPOSED_PLAN,
  RETURN_NEEDS, checkPlan, loadOf, plannedDuties, taka, type Duty, type Person, type Plan,
} from "./data";
import {
  Badge, IconArrow, IconBack, IconBulb, IconCalendar, IconChart, IconChat, IconCheck, IconDoc, IconGrid, IconInfo, IconList, IconLock,
  IconMic, IconQuote, IconRefresh, IconReturn, IconSearch, IconSend, IconShield, IconSwap, IconX,
} from "./icons";

type Step = "start" | "interview" | "rolemap" | "cover" | "during" | "return" | "hr";

const ICON: Record<Step, ReactNode> = {
  start: <IconGrid />, interview: <IconChat />, rolemap: <IconList />, cover: <IconSwap />, during: <IconCalendar />, return: <IconReturn />, hr: <IconChart />,
};

const STEPS: { id: Step; label: string; title: string; stage: string; who: Person | null }[] = [
  { id: "start", label: "All leaves", title: "", stage: "", who: null },
  { id: "interview", label: "Interview", title: "Tahmina's handover interview", stage: "Map the job", who: EMPLOYEE },
  { id: "rolemap", label: "Role Map", title: "Tahmina's Role Map", stage: "Map the job", who: EMPLOYEE },
  { id: "cover", label: "Cover plan", title: "Cover plan for Tahmina's leave", stage: "Hold the role", who: MANAGER },
  { id: "during", label: "During leave", title: "While Tahmina is away", stage: "Hold the role", who: COLLEAGUES[1] },
  { id: "return", label: "Return", title: "Tahmina's return", stage: "Guard the return", who: EMPLOYEE },
  { id: "hr", label: "HR view", title: "Leaves across the bank", stage: "Across the bank", who: HR },
];

/** Everything the walk-through remembers, so moving between screens never loses a decision. */
type Demo = {
  shown: number;
  confirmed: Record<string, boolean>;
  removed: Record<string, boolean>;
  plan: Plan;
  approved: boolean;
  changeApproved: boolean;
  asked: number | null;
  accepted: Record<number, boolean>;
  decision: null | "back" | "stays";
  audit: string[];
};

const START: Demo = {
  shown: 1,
  confirmed: {},
  removed: {},
  plan: PROPOSED_PLAN,
  approved: false,
  changeApproved: false,
  asked: null,
  accepted: {},
  decision: null,
  audit: ["Shafiq Ahmed started Tahmina's leave: 12 Jan to 10 May 2027. No reason was asked or recorded."],
};

type Props = { s: Demo; set: (f: (s: Demo) => Demo) => void; go: (step: Step) => void };

const person = (id: string | null) => COLLEAGUES.find((c) => c.id === id) ?? null;
const first = (p: Person) => p.name.split(" ")[0];
const log = (s: Demo, text: string): Demo => ({ ...s, audit: [...s.audit, text] });

const TONES = [
  ["#fbe7eb", "#8e0722"], ["#efe8db", "#4a3b22"], ["#e2f0e6", "#245c3b"],
  ["#e6edf5", "#2d4a6b"], ["#fbf0d9", "#6e4a0b"], ["#ece6f3", "#4b3a66"],
];

function Avatar({ p, size = 32 }: { p: Person; size?: number }) {
  const [bg, fg] = TONES[(p.tone ?? 0) % TONES.length];
  return <span className="avatar" style={{ width: size, height: size, fontSize: size * 0.36, background: bg, color: fg }}>{p.initials}</span>;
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

function Start({ s, go }: Props) {
  const leaves = LEAVES.map((l) => (l.name === EMPLOYEE.name && s.approved ? { ...l, stage: "Cover plan", note: "Approved", tone: "ok" } : l));
  return (
    <div className="home">
      <div className="home-head">
        <div>
          <h1>Leaves at Padma Commercial Bank</h1>
          <p className="muted">Six planned leaves this year, including a yearly mandatory leave. {s.approved ? "One needs" : "Two need"} a decision from you.</p>
        </div>
        <button className="btn btn-primary" onClick={() => go("interview")}>Open Tahmina's leave <IconArrow size={16} /></button>
      </div>
      <div className="home-grid">
        <section className="card">
          <header className="card-head"><h2>Needs your decision</h2></header>
          <ul className="queue">
            {!s.approved && (
              <li>
                <Avatar p={EMPLOYEE} size={32} />
                <div><b>Tahmina Rahman</b><p className="muted small">Cover plan waiting for approval · leave starts 12 Jan</p></div>
                <button className="btn btn-outline btn-sm" onClick={() => go("cover")}>Review plan</button>
              </li>
            )}
            <li>
              <Avatar p={{ id: "s", name: "Sharmin Sultana", initials: "SS", role: "", tone: 4 }} size={32} />
              <div><b>Sharmin Sultana</b><p className="muted small">Back on Sunday · one duty would move to a colleague for good</p></div>
              <button className="btn btn-outline btn-sm" onClick={() => go("hr")}>See in HR view</button>
            </li>
          </ul>
        </section>
        <section className="card how">
          <header className="card-head"><h2>How Shetu handles a leave</h2></header>
          <dl>
            <dt>Before leave</dt><dd>The employee describes their job in Bangla, English or Banglish. Shetu builds a Role Map where every duty has evidence.</dd>
            <dt>During leave</dt><dd>The AI proposes cover; rules check hours, signing limits, maker and checker, and coverage before a manager can approve. Colleagues ask the handover, not the person on leave.</dd>
            <dt>At return</dt><dd>Rules fit the return to what the employee needs, and nothing moves to someone else for good without their agreement.</dd>
          </dl>
        </section>
      </div>
      <section className="card">
        <header className="card-head"><h2>All leaves</h2><span className="muted small">Shetu never records why someone is on leave</span></header>
        <div className="table-wrap">
          <table className="table">
            <thead><tr><th>Employee</th><th>Team</th><th>Stage</th><th>What it needs</th></tr></thead>
            <tbody>
              {leaves.map((l) => (
                <tr key={l.name}><td><b>{l.name}</b></td><td>{l.team}</td><td>{l.stage}</td><td><span className={`status ${l.tone}`}>{l.note}</span></td></tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
      <p className="note"><IconInfo size={14} /> Round 1 mockup for Aethermind 2026: a static frontend with synthetic data. The interview, the AI proposal and the handover answers are scripted; the rule checks are real calculations in your browser. The working product (backend, database and AI) is built from 11 to 20 December.</p>
    </div>
  );
}

function Interview({ s, set }: Props) {
  const done = s.shown >= INTERVIEW.length;
  const found = s.shown >= 4 ? 5 : s.shown >= 2 ? 4 : 0;
  const list = DUTIES.filter((d) => d.evidence === "said").slice(0, found);
  return (
    <div className="grid-2">
      <Card title="Interview" sub="One question at a time, in Bangla, English or Banglish. Shetu never asks why someone is going on leave." right={<span className="chip chip-sand">{Math.ceil(s.shown / 2)} of about 12 questions</span>}>
        <div className="chat">
          {INTERVIEW.slice(0, s.shown).map((m, i) => (
            <div key={i} className={`bubble ${m.who === "me" ? "me" : "ai"}`}>{m.text}</div>
          ))}
        </div>
        <div className="composer">
          <span className="fake-input">{done ? "Scripted excerpt ends here" : s.shown % 2 === 1 ? `Scripted answer: ${INTERVIEW[s.shown]?.text.slice(0, 48)}…` : "Waiting for Shetu's next question"}</span>
          <button className="btn btn-icon" title="Voice input (planned)" aria-label="Voice input (planned)" disabled><IconMic /></button>
          <button className="btn btn-primary" disabled={done} onClick={() => set((x) => ({ ...x, shown: Math.min(INTERVIEW.length, x.shown + 2) }))}>
            <IconSend size={16} /> {s.shown === 1 ? "Send answer" : done ? "Done" : "Next"}
          </button>
        </div>
      </Card>
      <Card title="Role Map, building live" sub="Each duty keeps its evidence: her exact words, the job description, or a suggestion she must confirm.">
        <div className="stats">
          <div><b>{list.length}</b><span>Duties found</span></div>
          <div><b>{list.filter((d) => d.notInJd).length}</b><span>Not in job description</span></div>
          <div><b>{list.reduce((n, d) => n + d.hours, 0)}</b><span>Hours a week</span></div>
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

function RoleMap({ s, set }: Props) {
  const kept = DUTIES.filter((d) => !s.removed[d.id]);
  const open = kept.filter((d) => !s.confirmed[d.id] && d.evidence !== "suggested");
  const confirm = (d: Duty) =>
    set((x) => log({ ...x, confirmed: { ...x.confirmed, [d.id]: true }, approved: false }, `Tahmina confirmed “${d.title}”${d.evidence === "suggested" ? " (a suggestion)" : ""}.`));
  return (
    <Card
      title="Duties"
      sub={`${kept.length} duties, ${kept.filter((d) => d.notInJd).length} of them missing from the job description. She confirms her own map; a suggestion counts only after she says yes.`}
      right={open.length > 0 && (
        <button className="btn btn-primary btn-sm" onClick={() => set((x) => log({ ...x, confirmed: { ...x.confirmed, ...Object.fromEntries(open.map((d) => [d.id, true])) } }, `Tahmina confirmed ${open.length} duties she said or that are in her job description.`))}>
          Confirm the {open.length} said and documented
        </button>
      )}
    >
      <ul className="duty-list wide">
        {DUTIES.map((d) =>
          s.removed[d.id] ? (
            <li key={d.id} className="duty is-removed">
              <div className="row"><span className="muted small">Removed by Tahmina: {d.title}</span><span className="spacer" />
                <button className="link" onClick={() => set((x) => log({ ...x, removed: { ...x.removed, [d.id]: false } }, `Tahmina put back “${d.title}”.`))}>Undo</button>
              </div>
            </li>
          ) : (
            <li key={d.id} className={`duty ${s.confirmed[d.id] ? "is-confirmed" : ""}`}>
              <div className="duty-top">
                <div>
                  <b>{d.title}</b>
                  <div className="muted small">{d.frequency} · {d.hours} h a week{d.signNeeded ? ` · signs up to ${taka(d.signNeeded)}` : ""}{d.dueInLeave ? "" : " · not due during the leave"}</div>
                </div>
                <EvidenceChip d={d} />
              </div>
              {d.quote && <blockquote>“{d.quote}”</blockquote>}
              {d.source && <p className="source"><IconDoc size={13} /> {d.source}</p>}
              <div className="row">
                {d.notInJd && <span className="tag-crimson">Not in job description</span>}
                <span className="spacer" />
                {s.confirmed[d.id] ? (
                  <span className="chip chip-green"><IconCheck size={13} />Confirmed by Tahmina</span>
                ) : (
                  <>
                    <button className="btn btn-quiet btn-sm" onClick={() => confirm(d)}>{d.evidence === "suggested" ? "Yes, I do this" : "Confirm"}</button>
                    <button className="btn btn-ghost btn-sm" onClick={() => set((x) => log({ ...x, removed: { ...x.removed, [d.id]: true }, approved: false }, `Tahmina removed “${d.title}” from her map.`))}>
                      {d.evidence === "suggested" ? "No, I don't" : "Remove"}
                    </button>
                  </>
                )}
              </div>
            </li>
          ),
        )}
      </ul>
    </Card>
  );
}

function Cover({ s, set, go }: Props) {
  const [why, setWhy] = useState<string | null>(null);
  const duties = plannedDuties(s.confirmed, s.removed);
  const rules = checkPlan(s.plan, s.confirmed, s.removed, MANAGER);
  const failing = rules.filter((r) => !r.ok);
  const changed = (id: string) => s.plan[id] !== PROPOSAL[id]?.to;
  const reassign = (d: Duty, to: string | null) =>
    set((x) => log({ ...x, plan: { ...x.plan, [d.id]: to } }, `Shafiq moved “${d.title}” from ${person(x.plan[d.id] ?? null)?.name ?? "no one"} to ${person(to)?.name ?? "no one"}.`));
  const whyDuty = DUTIES.find((d) => d.id === why);
  const whyOwner = why ? person(s.plan[why] ?? null) : null;

  return (
    <div className="grid-cover">
      <Card title="Who holds what" sub="The AI proposes a colleague for each duty and says why. Change any owner; the rules re-check at once." right={DUTIES.some((d) => PROPOSAL[d.id] && changed(d.id)) ? <span className="chip chip-sand"><IconRefresh size={13} />Changed by Shafiq</span> : <span className="chip chip-sand">AI proposal</span>}>
        <div className="table-wrap">
          <table className="table">
            <thead><tr><th>Duty</th><th>h/wk</th><th>Held by</th><th>Why this person</th></tr></thead>
            <tbody>
              {DUTIES.filter((d) => !s.removed[d.id]).map((d) => {
                const planned = duties.includes(d);
                if (!planned) {
                  return (
                    <tr key={d.id} className="row-muted">
                      <td><b>{d.title}</b></td><td>{d.hours}</td>
                      <td colSpan={2} className="muted small">{d.dueInLeave ? "Left out until Tahmina confirms this suggestion" : "Not due during the leave (December). No cover needed."}</td>
                    </tr>
                  );
                }
                const owner = person(s.plan[d.id] ?? null);
                return (
                  <tr key={d.id} className={changed(d.id) ? "row-changed" : ""}>
                    <td><b>{d.title}</b>{d.signNeeded && <div className="muted small">Signs up to {taka(d.signNeeded)}</div>}</td>
                    <td>{d.hours}</td>
                    <td>
                      {s.approved ? (
                        <span className="holder">{owner && <Avatar p={owner} size={24} />}{owner?.name ?? "No owner"}</span>
                      ) : (
                        <select className="select" aria-label={`Owner of ${d.title}`} value={s.plan[d.id] ?? ""} onChange={(e) => reassign(d, e.target.value || null)}>
                          <option value="">No owner</option>
                          {COLLEAGUES.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
                        </select>
                      )}
                    </td>
                    <td className="muted small">
                      {changed(d.id) ? `Changed by Shafiq. The AI had proposed ${person(PROPOSAL[d.id].to)?.name}.` : PROPOSAL[d.id].why}{" "}
                      <button className="link" onClick={() => setWhy(d.id)}>Why?</button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        <div className="load">
          {COLLEAGUES.map((c) => {
            const l = loadOf(s.plan, c.id, duties);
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
        {!s.approved && s.plan.D2 === "arif" && (
          <button className="btn btn-outline" onClick={() => reassign(DUTIES[1], "rumana")}>Move “Sign disbursements” to Rumana</button>
        )}
      </Card>
      <aside className="card rules">
        <header className="card-head"><h2>Rules check</h2><span className={failing.length ? "bad small" : "good small"}>{failing.length ? `${failing.length} failing` : "All passing"}</span></header>
        <ul>
          {rules.map((r) => (
            <li key={r.code} className={r.ok ? "" : "fail"}>
              <span className={`dot ${r.ok ? "dot-ok" : "dot-bad"}`}>{r.ok ? <IconCheck size={12} /> : <IconX size={12} />}</span>
              <div>
                <b>{r.name}</b> <span className="muted small">{r.code}</span><p className="small">{r.detail}</p>
                {r.code === "Q2" && !r.ok && <button className="link" onClick={() => go("rolemap")}>Open the Role Map</button>}
              </div>
            </li>
          ))}
        </ul>
        <button className="btn btn-primary btn-block" disabled={failing.length > 0 || s.approved} onClick={() => set((x) => log({ ...x, approved: true }, `Shafiq approved the cover plan (${rules.length} of ${rules.length} rules passing).`))}>
          {failing.length > 0 ? <><IconLock size={16} /> Locked until every rule passes</> : s.approved ? <><IconCheck size={16} /> Approved by Shafiq</> : "Approve plan as Shafiq"}
        </button>
        {s.approved && <button className="link block-link" onClick={() => set((x) => log({ ...x, approved: false }, "Shafiq reopened the cover plan."))}>Reopen the plan</button>}
      </aside>
      {whyDuty && (
        <div className="modal" onClick={() => setWhy(null)}>
          <div className="modal-card" role="dialog" aria-label="Why this proposal" onClick={(e) => e.stopPropagation()}>
            <h3>Why {whyOwner ? whyOwner.name : "no owner"}?</h3>
            <p className="muted small">Facts behind the choice, so a manager or HR can check it later. Shetu never scores people.</p>
            <ol className="trail">
              <li><b>Duty:</b> {whyDuty.title} ({whyDuty.hours} h a week, evidence: {whyDuty.evidence})</li>
              <li><b>The AI's reason:</b> {PROPOSAL[whyDuty.id].why}{changed(whyDuty.id) ? ` That was for ${person(PROPOSAL[whyDuty.id].to)?.name}; Shafiq changed the owner.` : ""}</li>
              {whyOwner && <li><b>Load:</b> {loadOf(s.plan, whyOwner.id, duties)} of {whyOwner.spare} spare hours a week</li>}
              {whyOwner && whyDuty.approves && <li><b>Maker and checker:</b> {whyOwner.prepares?.includes(whyDuty.approves) ? `${first(whyOwner)} prepares ${whyDuty.approves}; approving them too would break maker-checker` : `${first(whyOwner)} does not prepare ${whyDuty.approves}`}</li>}
              {whyOwner && whyDuty.signNeeded && <li><b>Signing:</b> {first(whyOwner)} can sign {whyOwner.signLimit ? `up to ${taka(whyOwner.signLimit)}` : "nothing"}; this needs {taka(whyDuty.signNeeded)}</li>}
              <li><b>Rules now:</b> {rules.map((r) => `${r.code} ${r.ok ? "pass" : "fail"}`).join(", ")}</li>
              <li><b>Decision:</b> {s.approved ? "Approved by Shafiq Ahmed" : "Waiting for the manager"}</li>
            </ol>
            <button className="btn btn-ghost" onClick={() => setWhy(null)}>Close</button>
          </div>
        </div>
      )}
    </div>
  );
}

function During({ s, set }: Props) {
  const duties = plannedDuties(s.confirmed, s.removed);
  const affected = s.plan.D4 === "arif";
  const trial: Plan = { ...s.plan, D4: "rumana" };
  const recheck = checkPlan(trial, s.confirmed, s.removed, MANAGER);
  const failing = recheck.filter((r) => !r.ok);
  const a = s.asked !== null ? ASK[s.asked] : null;
  return (
    <div className="grid-2">
      <Card title="A change takes one sentence" sub="A colleague reports a change in plain words. Shetu re-checks the whole plan before the manager approves it.">
        <div className="bubble me">Ami 3 theke 17 February training e thakbo, Thursday er overdue review korte parbo na.</div>
        <p className="muted small">Arif Hasan · 2 Feb 2027 · interpreted by the AI in the working product; scripted here</p>
        <div className="change">
          {!s.approved ? (
            <p className="muted">Approve the cover plan first; changes apply to an approved plan.</p>
          ) : !affected ? (
            <p>Arif is away 3 to 17 February. He holds nothing in the current plan on those Thursdays, so nothing changes.</p>
          ) : (
            <>
              <p><b>Understood as:</b> Arif is away 3 to 17 February. Affects: Thursday overdue-loan watchlist review. Proposed: Rumana holds it for those two weeks ({loadOf(trial, "rumana", duties)} of {person("rumana")?.spare} spare hours).</p>
              {s.changeApproved ? (
                <p className="good"><IconCheck size={14} /> Approved by Shafiq. Re-checked: {failing.length ? `${failing.length} rule failing` : `all ${recheck.length} rules pass`}.</p>
              ) : (
                <button className="btn btn-primary btn-sm" disabled={failing.length > 0} onClick={() => set((x) => log({ ...x, changeApproved: true }, "Shafiq approved a change: Rumana holds the Thursday review 3 to 17 February."))}>
                  {failing.length ? `Blocked: ${failing.map((r) => r.code).join(", ")} failing` : "Approve the change as Shafiq"}
                </button>
              )}
            </>
          )}
        </div>
      </Card>
      <Card title="Ask the handover" sub="The covering colleague asks Shetu instead of calling the person on leave. Answers come only from the handover, with sources.">
        <div className="ask-qs">
          {ASK.map((q, i) => (
            <button key={i} className={`ask-q ${s.asked === i ? "active" : ""}`} onClick={() => set((x) => (ASK[i].refused && x.asked !== i ? log({ ...x, asked: i }, `Rumana's question was not in the handover and went to Shafiq: “${ASK[i].q}”`) : { ...x, asked: i }))}>
              <IconSearch size={14} />{q.q}
            </button>
          ))}
        </div>
        {a && (
          <div className={`answer fade-in ${a.refused ? "refused" : ""}`}>
            <p>{a.answer}</p>
            {a.sources.length > 0 && <div className="sources">{a.sources.map((src) => <span key={src}><IconQuote size={13} />{src}</span>)}</div>}
            {a.refused && <p className="small muted"><IconShield size={13} /> Rule C4: nothing is ever sent to the person on leave. The question is in the audit trail for Shafiq.</p>}
          </div>
        )}
        {!a && <p className="empty">Pick a question Rumana might ask. Answers are scripted in this mockup.</p>}
      </Card>
    </div>
  );
}

function Return({ s, set }: Props) {
  const allAccepted = CLASHES.every((_, i) => s.accepted[i]);
  const en = s.decision === null
    ? "Welcome back, Tahmina. Six of your duties come back to you unchanged. One item, the client calls, needs your decision before the leave can close."
    : s.decision === "back"
      ? "Welcome back, Tahmina. Your duties come back to you, including the weekly client calls, which you chose to take back."
      : "Welcome back, Tahmina. Your duties come back to you, except the weekly client calls, which stay with Sabbir because you agreed.";
  const bn = s.decision === null
    ? "স্বাগতম, তাহমিনা। আপনার দায়িত্বগুলো আগের মতোই আপনার কাছে ফিরে আসছে। শুধু ক্লায়েন্ট কলের বিষয়ে আগে আপনার সিদ্ধান্ত দরকার।"
    : s.decision === "back"
      ? "স্বাগতম, তাহমিনা। আপনার দায়িত্বগুলো আপনার কাছে ফিরে আসছে, সাপ্তাহিক ক্লায়েন্ট কলসহ, যেগুলো আপনি ফিরিয়ে নিয়েছেন।"
      : "স্বাগতম, তাহমিনা। আপনার দায়িত্বগুলো ফিরে আসছে; শুধু সাপ্তাহিক ক্লায়েন্ট কল আপনার সম্মতিতে সাব্বিরের কাছে থাকছে।";
  return (
    <div className="grid-2">
      <Card title="Fit the return" sub="Before she returns, Tahmina says what she needs. Shetu finds the clashes and suggests fixes; she and Shafiq decide.">
        <ul className="needs">{RETURN_NEEDS.map((n) => <li key={n}><IconCheck size={14} />{n}</li>)}</ul>
        {CLASHES.map((c, i) => (
          <div key={c.duty} className="clash">
            <p><b>{c.duty}</b></p>
            <p className="bad small">{c.clash}</p>
            <p className="small"><IconBulb size={13} /> {c.fix}</p>
            {s.accepted[i] ? <span className="chip chip-green"><IconCheck size={13} />Agreed by Tahmina and Shafiq</span> : <button className="btn btn-outline btn-sm" onClick={() => set((x) => log({ ...x, accepted: { ...x.accepted, [i]: true } }, `Tahmina and Shafiq agreed a return fix: ${c.fix}`))}>Accept fix</button>}
          </div>
        ))}
      </Card>
      <Card title="Return guard" sub="Nothing moves to someone else for good without her agreement. The leave cannot close until she decides.">
        <div className={`guard ${s.decision ? "resolved" : ""}`}>
          <p><b>Weekly calls with six key SME clients</b></p>
          <p className="small">Sabbir has asked to keep these calls permanently.</p>
          {!s.decision && <p className="bad small"><IconShield size={13} /> Needs Tahmina's decision before the leave can close.</p>}
          {s.decision ? (
            <div className="row">
              <p className="good">{s.decision === "back" ? "Returned to Tahmina." : "Stays with Sabbir, with Tahmina's agreement."} Recorded in the audit trail.</p>
              <button className="link" onClick={() => set((x) => log({ ...x, decision: null }, "Tahmina reopened her decision on the client calls."))}>Change</button>
            </div>
          ) : (
            <div className="row">
              <button className="btn btn-primary btn-sm" onClick={() => set((x) => log({ ...x, decision: "back" }, "Tahmina took back the weekly client calls."))}>Return it to me</button>
              <button className="btn btn-ghost btn-sm" onClick={() => set((x) => log({ ...x, decision: "stays" }, "Tahmina agreed the weekly client calls stay with Sabbir."))}>I agree it stays</button>
            </div>
          )}
        </div>
        <p className={`small ${s.decision && allAccepted ? "good" : "muted"}`}>
          {s.decision && allAccepted ? <><IconCheck size={14} /> Ready to close: every return item is settled.</> : "The leave closes once the decision is made and both return fixes are agreed."}
        </p>
        <div className="explain">
          <p className="small"><b>Your return, explained</b> (English and Bangla; written by the AI in the working product, scripted here)</p>
          <p className="small">{en}</p>
          <p className="small bn">{bn}</p>
        </div>
      </Card>
    </div>
  );
}

function HrView({ s }: Props) {
  const leaves = LEAVES.map((l) => (l.name === EMPLOYEE.name && s.approved ? { ...l, note: "Approved", tone: "ok" } : l));
  const needs = leaves.filter((l) => l.tone !== "ok").length;
  return (
    <div className="grid-hr">
      <div className="kpis">
        {[["6", "Leaves this year"], [String(needs), "Need attention"], ["0", "Duties dropped"], ["1 of 1", "Closed leaves back in the same role"]].map(([v, l]) => (
          <div key={l} className="kpi"><b>{v}</b><span>{l}</span></div>
        ))}
      </div>
      <Card title="All leaves" sub="One record per leave. HR sees the stage and what needs attention, never the reason for leave. Synthetic data.">
        <div className="table-wrap">
          <table className="table">
            <thead><tr><th>Employee</th><th>Team</th><th>Stage</th><th>Needs</th></tr></thead>
            <tbody>
              {leaves.map((l) => (
                <tr key={l.name}><td><b>{l.name}</b></td><td>{l.team}</td><td>{l.stage}</td><td><span className={`status ${l.tone}`}>{l.note}</span></td></tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
      <Card title="Audit trail for Tahmina's leave" sub="Every decision you make in this walk-through is added here, newest first.">
        <ul className="audit">
          {[...s.audit].reverse().map((t, i) => (
            <li key={i}><span className="muted small">{i === s.audit.length - 1 ? "Start" : `Step ${s.audit.length - 1 - i}`}</span>{t}</li>
          ))}
        </ul>
      </Card>
    </div>
  );
}

/* ---------------- shell ---------------- */

export default function App() {
  const [step, setStep] = useState<Step>("start");
  const [s, setS] = useState<Demo>(START);
  const set = (f: (x: Demo) => Demo) => setS(f);
  const idx = STEPS.findIndex((x) => x.id === step);
  const cur = STEPS[idx];
  const p: Props = { s, set, go: setStep };
  const screens: Record<Step, ReactNode> = {
    start: <Start {...p} />,
    interview: <Interview {...p} />,
    rolemap: <RoleMap {...p} />,
    cover: <Cover {...p} />,
    during: <During {...p} />,
    return: <Return {...p} />,
    hr: <HrView {...p} />,
  };
  useEffect(() => { window.scrollTo({ top: 0 }); }, [step]);
  return (
    <div className="app">
      <aside className="side">
        <div className="brand">
          <Badge size={36} />
          <span><span className="wordmark">Shetu <span className="bn">সেতু</span></span><span className="org">Padma Commercial Bank</span></span>
        </div>
        <nav className="nav" aria-label="Walk-through">
          <p className="nav-label">Tahmina's leave</p>
          {STEPS.map((x, i) => (
            <button key={x.id} aria-current={x.id === step ? "page" : undefined} className={`nav-item ${x.id === step ? "active" : ""} ${i === 0 ? "nav-home" : ""}`} onClick={() => setStep(x.id)}>
              <span className="nav-icon">{ICON[x.id]}</span>
              <span>
                <b>{x.label}</b>
                {x.stage && <small>{x.stage}{x.who ? ` · ${first(x.who)}` : ""}</small>}
              </span>
            </button>
          ))}
        </nav>
        <div className="decides">
          <p className="decides-head"><IconShield size={15} /> How Shetu decides</p>
          <p>AI proposes, rules check, people decide. Shetu never asks why someone is away and never ranks people.</p>
          <button className="link" onClick={() => { setS(START); setStep("start"); }}>Restart the walk-through</button>
        </div>
      </aside>
      <div className="content">
        <header className="topbar">
          <span className="org-line">{ORG.replace(" (synthetic)", "")}</span>
          <span className="demo-tag">Synthetic demo data</span>
        </header>
        <main className="main">
          {cur.who && (
            <>
              <h1 className="screen-title">{cur.title}</h1>
              <div className="viewing">
                <Avatar p={cur.who} size={28} />
                <span>Viewing as <b>{cur.who.name}</b>, {cur.who.role}</span>
                <span className="spacer" />
                <span className="muted small">Leave {LEAVE.start} to {LEAVE.end} · {LEAVE.weeks} weeks</span>
              </div>
            </>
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
