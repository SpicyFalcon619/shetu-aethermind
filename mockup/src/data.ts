// Synthetic demo data for the static mockup. Every person, organisation and figure is invented.
// No backend and no AI run in this mockup. The interview, the AI proposal and the handover answers
// are scripted; the rule checks below are real calculations, run in the browser on the current state.

export type Evidence = "said" | "documented" | "suggested";

export type Duty = {
  id: string;
  title: string;
  evidence: Evidence;
  quote?: string;
  source?: string;
  hours: number; // average hours per week
  frequency: string;
  notInJd: boolean;
  signNeeded?: number; // taka: whoever holds this duty must be allowed to sign this much
  approves?: string; // the work this duty checks; whoever prepares that work must not approve it (maker-checker)
  dueInLeave: boolean; // false when the duty does not fall due between the leave dates
};

export type Person = {
  id: string;
  name: string;
  initials: string;
  role: string;
  spare?: number; // spare hours per week during the leave (answered by the colleague)
  signLimit?: number; // taka
  prepares?: string[]; // work this person prepares in their own job (they are its maker)
  tone?: number; // avatar colour
};

export const ORG = "Padma Commercial Bank (synthetic)";

export const EMPLOYEE: Person = { id: "tahmina", name: "Tahmina Rahman", initials: "TR", role: "Senior Officer, SME Credit", tone: 0 };
export const MANAGER: Person = { id: "shafiq", name: "Shafiq Ahmed", initials: "SA", role: "Branch Credit Manager", tone: 1 };
export const HR: Person = { id: "nadia", name: "Nadia Chowdhury", initials: "NC", role: "HR Business Partner", tone: 2 };

export const COLLEAGUES: Person[] = [
  { id: "arif", name: "Arif Hasan", initials: "AH", role: "Credit Officer", spare: 4, signLimit: 500_000, tone: 3, prepares: ["SME disbursement files"] },
  { id: "rumana", name: "Rumana Islam", initials: "RI", role: "Senior Officer, Retail Credit", spare: 6, signLimit: 1_000_000, tone: 4 },
  { id: "sabbir", name: "Sabbir Hossain", initials: "SH", role: "Relationship Officer", spare: 4, signLimit: 0, tone: 5 },
];

export const LEAVE = { start: "12 Jan 2027", end: "10 May 2027", weeks: 17 };

export const INTERVIEW = [
  { who: "ai", text: "Assalamu alaikum, Tahmina. Let's map the work you really do, so your colleagues can hold it while you're away. What do you do every month that has a fixed deadline?" },
  {
    who: "me",
    text:
      "Protimash er 5 tarikh er moddhe head office e SME portfolio report pathai. 10 lakh porjonto loan disbursement ami sign kori. Amar 6 ta boro SME client ache, tader shathe proti shoptahe phone e kotha boli. Ar Brihoshpotibar overdue list dekhi.",
  },
  { who: "ai", text: "Thank you. You mentioned signing disbursements up to 10 lakh. Does anyone else on your team hold that same signing limit?" },
  { who: "me", text: "Rumana apa pare, Arif bhai er limit 5 lakh porjonto. December e audit file o ami ready kori." },
  { who: "ai", text: "Got it. Last one for now: if you were away from tomorrow, what would break first?" },
];

export const DUTIES: Duty[] = [
  { id: "D1", title: "Monthly SME portfolio report to head office", evidence: "said", quote: "Protimash er 5 tarikh er moddhe head office e SME portfolio report pathai", hours: 2, frequency: "Monthly, by the 5th", notInJd: true, dueInLeave: true },
  { id: "D2", title: "Sign SME loan disbursements up to 10 lakh", evidence: "said", quote: "10 lakh porjonto loan disbursement ami sign kori", hours: 1.5, frequency: "Several per week", notInJd: true, signNeeded: 1_000_000, approves: "SME disbursement files", dueInLeave: true },
  { id: "D3", title: "Weekly calls with six key SME clients", evidence: "said", quote: "Amar 6 ta boro SME client ache, tader shathe proti shoptahe phone e kotha boli", hours: 2, frequency: "Weekly", notInJd: true, dueInLeave: true },
  { id: "D4", title: "Thursday overdue-loan watchlist review", evidence: "said", quote: "Brihoshpotibar overdue list dekhi", hours: 1.5, frequency: "Every Thursday", notInJd: true, dueInLeave: true },
  { id: "D5", title: "Quarterly SME return to the regulator", evidence: "documented", source: "Job description: \"Submit the quarterly SME return\"", hours: 1, frequency: "Quarterly (one falls due in April)", notInJd: false, dueInLeave: true },
  { id: "D6", title: "Annual audit file preparation", evidence: "said", quote: "December e audit file o ami ready kori", hours: 0.5, frequency: "Yearly, December", notInJd: true, dueInLeave: false },
  { id: "D7", title: "Coaching new credit officers on file checks", evidence: "suggested", source: "Often comes with the senior officer role. Only Tahmina can confirm it", hours: 1, frequency: "Weekly", notInJd: false, dueInLeave: true },
];

// The AI planner's proposal (scripted in this mockup). It gives the 10 lakh signing duty to Arif.
export const PROPOSAL: Record<string, { to: string; why: string }> = {
  D1: { to: "arif", why: "Already prepares the retail half of the same monthly report." },
  D2: { to: "arif", why: "Handles disbursement files daily and knows the SME clients." },
  D3: { to: "sabbir", why: "Relationship officer for three of the six clients." },
  D4: { to: "arif", why: "Sits on the Thursday review as the second reviewer." },
  D5: { to: "rumana", why: "Filed the retail version of the same return last quarter." },
  D7: { to: "rumana", why: "Most senior officer on the floor after Tahmina." },
};

export type Plan = Record<string, string | null>;
export const PROPOSED_PLAN: Plan = Object.fromEntries(Object.entries(PROPOSAL).map(([k, v]) => [k, v.to]));

export type Rule = { code: string; name: string; ok: boolean; detail: string };

/** Tk 10,00,000 style. */
export function taka(n: number) {
  return `Tk ${new Intl.NumberFormat("en-IN").format(n)}`;
}

const norm = (s: string) => s.toLowerCase().replace(/\s+/g, " ").trim();
const employeeWords = norm(INTERVIEW.filter((m) => m.who === "me").map((m) => m.text).join(" "));

/** The duties that need cover: due during the leave, not removed, and (if suggested) confirmed. */
export function plannedDuties(confirmed: Record<string, boolean>, removed: Record<string, boolean>) {
  return DUTIES.filter((d) => d.dueInLeave && !removed[d.id] && (d.evidence !== "suggested" || confirmed[d.id]));
}

export function loadOf(plan: Plan, who: string, duties: Duty[]) {
  return duties.filter((d) => plan[d.id] === who).reduce((s, d) => s + d.hours, 0);
}

/** The nine plan rules, computed from the current state. G1 is checked again on the approve button. */
export function checkPlan(plan: Plan, confirmed: Record<string, boolean>, removed: Record<string, boolean>, viewer: Person): Rule[] {
  const duties = plannedDuties(confirmed, removed);
  const kept = DUTIES.filter((d) => !removed[d.id]);
  const byId = (id: string | null) => COLLEAGUES.find((c) => c.id === id);

  const fake = kept.filter((d) => d.evidence === "said" && !employeeWords.includes(norm(d.quote ?? "")));
  const unconfirmed = kept.filter((d) => !confirmed[d.id]);
  const uncovered = duties.filter((d) => !byId(plan[d.id] ?? null));
  const over = COLLEAGUES.filter((c) => loadOf(plan, c.id, duties) > (c.spare ?? 0));
  const cannotSign = duties.filter((d) => d.signNeeded && (byId(plan[d.id] ?? null)?.signLimit ?? 0) < d.signNeeded);
  const toAbsent = duties.filter((d) => plan[d.id] === EMPLOYEE.id);
  const selfCheck = duties.filter((d) => d.approves && byId(plan[d.id] ?? null)?.prepares?.includes(d.approves));
  const pendingSuggestions = DUTIES.filter((d) => d.evidence === "suggested" && !confirmed[d.id] && !removed[d.id]);

  return [
    {
      code: "Q1", name: "Quotes are real", ok: fake.length === 0,
      detail: fake.length ? `Not found in the interview: ${fake.map((d) => d.title).join(", ")}.` : `All ${kept.filter((d) => d.evidence === "said").length} quoted duties match Tahmina's words in the interview.`,
    },
    {
      code: "Q2", name: "Employee confirmed", ok: unconfirmed.length === 0,
      detail: unconfirmed.length
        ? `Tahmina has not confirmed ${unconfirmed.length} ${unconfirmed.length === 1 ? "duty" : "duties"} on her Role Map yet.`
        : "Tahmina confirmed every duty on her Role Map.",
    },
    {
      code: "C1", name: "Full coverage", ok: uncovered.length === 0,
      detail: uncovered.length
        ? `No owner: ${uncovered.map((d) => d.title).join(", ")}.`
        : `All ${duties.length} duties due during the leave have an owner.${pendingSuggestions.length ? " An unconfirmed suggestion is left out until Tahmina says yes." : ""}`,
    },
    {
      code: "C2", name: "Capacity", ok: over.length === 0,
      detail: over.length
        ? over.map((c) => `${c.name}: ${loadOf(plan, c.id, duties)} h a week needed, ${c.spare} h available`).join("; ") + "."
        : "Nobody is asked for more hours than they said they can spare.",
    },
    {
      code: "C3", name: "Signing authority", ok: cannotSign.length === 0,
      detail: cannotSign.length
        ? cannotSign.map((d) => { const p = byId(plan[d.id] ?? null); return `${d.title} needs ${taka(d.signNeeded!)}; ${p ? `${p.name} can sign ${p.signLimit ? `up to ${taka(p.signLimit)}` : "nothing"}` : "nobody holds it"}`; }).join("; ") + "."
        : "Every signing duty is held by someone allowed to sign that amount.",
    },
    {
      code: "C4", name: "Quiet leave", ok: toAbsent.length === 0,
      detail: toAbsent.length ? "Work is assigned to Tahmina while she is away." : "Nothing is assigned or sent to Tahmina while she is away.",
    },
    {
      code: "C5", name: "Cover ends", ok: true,
      detail: `Every assignment runs ${LEAVE.start} to ${LEAVE.end} and ends on the return date.`,
    },
    {
      code: "C6", name: "Maker and checker apart", ok: selfCheck.length === 0,
      detail: selfCheck.length
        ? selfCheck.map((d) => `${byId(plan[d.id] ?? null)?.name} prepares ${d.approves} and would also approve them (${d.title})`).join("; ") + "."
        : "Nobody approves work they prepare themselves.",
    },
    {
      code: "G1", name: "Manager approves", ok: viewer.id === MANAGER.id,
      detail: viewer.id === MANAGER.id ? "You are Shafiq, Tahmina's manager: only you can approve." : `Only Shafiq can approve; you are viewing as ${viewer.name.split(" ")[0]}.`,
    },
  ];
}

export const ASK = [
  {
    q: "Head office report ta kon template e pathate hoy?",
    answer:
      "Send the SME portfolio report to the head office SME desk by the 5th of each month. Tahmina said she sends it herself; the template name is not in her handover, so check last month's file in the shared drive.",
    sources: ["Role Map: Monthly SME portfolio report to head office", "Interview, answer 1: \"Protimash er 5 tarikh er moddhe head office e SME portfolio report pathai\""],
    refused: false,
  },
  {
    q: "Rahman Traders er overdraft limit ki baranor kotha chilo?",
    answer: "This is not in Tahmina's handover. Your question has been passed to Shafiq. Tahmina will not be contacted while she is on leave.",
    sources: [],
    refused: true,
  },
];

export const RETURN_NEEDS = ["For the first 8 weeks, leave by 4:00 pm", "No field visits until week 8", "Work from home on Sundays"];

export const CLASHES = [
  { duty: "Thursday overdue-loan watchlist review", clash: "The review runs 4:00 to 5:30 pm on Thursdays.", fix: "Move the review to 11:00 am on Thursdays for weeks 1 to 8." },
  { duty: "Weekly calls with six key SME clients", clash: "Two clients expect a site visit every month.", fix: "Tahmina keeps the calls; Sabbir does the two site visits until week 8, then hands them back." },
];

export const LEAVES = [
  { name: "Tahmina Rahman", team: "SME Credit", stage: "Cover plan", note: "Needs your approval", tone: "warn" },
  { name: "Farzana Akhter", team: "Treasury", stage: "During leave", note: "1 change waiting", tone: "warn" },
  { name: "Mehedi Karim", team: "IT Operations", stage: "Before leave", note: "Interview 60% done", tone: "ok" },
  { name: "Sharmin Sultana", team: "Retail Credit", stage: "Return", note: "Return guard: 1 flag", tone: "bad" },
  { name: "Kamal Uddin", team: "Cash and Remittance", stage: "During leave", note: "Yearly mandatory leave, 10 days · cover in place", tone: "ok" },
  { name: "Kamrul Islam", team: "Trade Finance", stage: "Closed", note: "Returned to the same role", tone: "ok" },
];
