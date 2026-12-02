// Synthetic demo data for the static mockup. Every person, organisation and figure is invented.
// No backend and no AI run in this mockup: the screens replay a scripted walk-through.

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
  authority?: string; // an approval limit the covering person must hold
};

export type Person = {
  id: string;
  name: string;
  initials: string;
  role: string;
  spare?: number; // spare hours per week during the leave (answered by the colleague)
  authority?: string;
};

export const ORG = "Padma Commercial Bank (synthetic)";

export const EMPLOYEE: Person = { id: "tahmina", name: "Tahmina Rahman", initials: "TR", role: "Senior Officer, SME Credit" };
export const MANAGER: Person = { id: "shafiq", name: "Shafiq Ahmed", initials: "SA", role: "Branch Credit Manager" };
export const HR: Person = { id: "nadia", name: "Nadia Chowdhury", initials: "NC", role: "HR Business Partner" };

export const COLLEAGUES: Person[] = [
  { id: "arif", name: "Arif Hasan", initials: "AH", role: "Credit Officer", spare: 4, authority: "Up to 5 lakh" },
  { id: "rumana", name: "Rumana Islam", initials: "RI", role: "Senior Officer, Retail Credit", spare: 6, authority: "Up to 10 lakh" },
  { id: "sabbir", name: "Sabbir Hossain", initials: "SH", role: "Relationship Officer", spare: 4 },
];

export const LEAVE = {
  start: "12 Jan 2027",
  end: "10 May 2027",
  weeks: 17,
};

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
  {
    id: "D1",
    title: "Monthly SME portfolio report to head office",
    evidence: "said",
    quote: "Protimash er 5 tarikh er moddhe head office e SME portfolio report pathai",
    hours: 2,
    frequency: "Monthly, by the 5th",
    notInJd: true,
  },
  {
    id: "D2",
    title: "Sign SME loan disbursements up to 10 lakh",
    evidence: "said",
    quote: "10 lakh porjonto loan disbursement ami sign kori",
    hours: 1.5,
    frequency: "Several per week",
    notInJd: true,
    authority: "Up to 10 lakh",
  },
  {
    id: "D3",
    title: "Weekly calls with six key SME clients",
    evidence: "said",
    quote: "Amar 6 ta boro SME client ache, tader shathe proti shoptahe phone e kotha boli",
    hours: 2,
    frequency: "Weekly",
    notInJd: true,
  },
  {
    id: "D4",
    title: "Thursday overdue-loan watchlist review",
    evidence: "said",
    quote: "Brihoshpotibar overdue list dekhi",
    hours: 1.5,
    frequency: "Every Thursday",
    notInJd: true,
  },
  {
    id: "D5",
    title: "Quarterly SME return to the regulator",
    evidence: "documented",
    source: "Job description, line 7",
    hours: 1,
    frequency: "Quarterly",
    notInJd: false,
  },
  {
    id: "D6",
    title: "Annual audit file preparation",
    evidence: "said",
    quote: "December e audit file o ami ready kori",
    hours: 0.5,
    frequency: "Yearly, December",
    notInJd: true,
  },
  {
    id: "D7",
    title: "Coaching new credit officers on file checks",
    evidence: "suggested",
    source: "Often comes with the senior officer role. Only Tahmina can confirm",
    hours: 1,
    frequency: "Weekly",
    notInJd: false,
  },
];

// Cover plan: first the AI proposal (one rule fails twice), then the manager's fix.
export const PROPOSAL: Record<string, { to: string; why: string }> = {
  D1: { to: "arif", why: "Already prepares the retail half of the same monthly report." },
  D2: { to: "arif", why: "Handles disbursement files daily and knows the SME clients." },
  D3: { to: "sabbir", why: "Relationship officer for three of the six clients." },
  D4: { to: "arif", why: "Sits on the Thursday review as the second reviewer." },
  D5: { to: "rumana", why: "Filed the retail version of the same return last quarter." },
  D6: { to: "rumana", why: "Prepared last year's retail audit file." },
  D7: { to: "rumana", why: "Most senior officer on the floor after Tahmina." },
};

export const FIXED: Record<string, string> = { ...Object.fromEntries(Object.entries(PROPOSAL).map(([k, v]) => [k, v.to])), D2: "rumana" };

export type Rule = { code: string; name: string; ok: boolean; detail: string };

export function checkPlan(plan: Record<string, string>): Rule[] {
  const load: Record<string, number> = {};
  for (const d of DUTIES) load[plan[d.id]] = (load[plan[d.id]] ?? 0) + d.hours;
  const over = COLLEAGUES.filter((c) => (load[c.id] ?? 0) > (c.spare ?? 0));
  const authorityGap = DUTIES.filter((d) => d.authority && COLLEAGUES.find((c) => c.id === plan[d.id])?.authority !== d.authority);
  const capDetail = over.length
    ? over.map((c) => `${c.name}: ${load[c.id]} h a week needed, ${c.spare} h available`).join("; ")
    : "Nobody is asked for more hours than they said they can spare.";
  const authDetail = authorityGap.length
    ? authorityGap.map((d) => `${d.title}: ${COLLEAGUES.find((c) => c.id === plan[d.id])?.name} can sign only ${COLLEAGUES.find((c) => c.id === plan[d.id])?.authority ?? "nothing"}`).join("; ")
    : "Every approval is covered by someone who holds the same limit.";
  return [
    { code: "Q1", name: "Quotes are real", ok: true, detail: "Every said duty quotes the interview word for word." },
    { code: "Q2", name: "Employee confirmed", ok: true, detail: "Suggested duties count only after Tahmina confirms them." },
    { code: "C1", name: "Full coverage", ok: true, detail: "Every duty has an owner on every day of the leave." },
    { code: "C2", name: "Capacity", ok: over.length === 0, detail: capDetail },
    { code: "C3", name: "Signing authority", ok: authorityGap.length === 0, detail: authDetail },
    { code: "C4", name: "Quiet leave", ok: true, detail: "Nothing is ever sent to the person on leave." },
    { code: "C5", name: "Cover ends", ok: true, detail: `Every assignment ends on ${LEAVE.end}.` },
    { code: "G1", name: "Manager approves", ok: true, detail: "Only Shafiq can approve the plan." },
  ];
}

export function loadOf(plan: Record<string, string>, who: string) {
  return DUTIES.filter((d) => plan[d.id] === who).reduce((s, d) => s + d.hours, 0);
}

export const ASK = [
  {
    q: "Head office report ta kon template e pathate hoy?",
    answer:
      "Use the SME portfolio template (SME-PR-3) and send it to the head office SME desk by the 5th. Tahmina adds the overdue list from the Thursday review as the last tab.",
    sources: ["Interview, turn 2: \"Protimash er 5 tarikh er moddhe head office e SME portfolio report pathai\"", "Uploaded SOP: SME Monthly Reporting, section 2"],
    refused: false,
  },
  {
    q: "Rahman Traders er overdraft limit ki baranor kotha chilo?",
    answer: "This is not in Tahmina's handover. I have sent your question to Shafiq. Tahmina will not be contacted while she is on leave.",
    sources: [],
    refused: true,
  },
];

export const RETURN_NEEDS = [
  "For the first 8 weeks, leave by 4:00 pm",
  "No field visits until week 8",
  "Work from home on Sundays",
];

export const CLASHES = [
  {
    duty: "Thursday overdue-loan watchlist review",
    clash: "The review runs 4:00 to 5:30 pm on Thursdays.",
    fix: "Move the review to 11:00 am on Thursdays for weeks 1 to 8.",
  },
  {
    duty: "Weekly calls with six key SME clients",
    clash: "Two clients expect a site visit every month.",
    fix: "Tahmina keeps the calls; Sabbir does the two site visits until week 8, then hands them back.",
  },
];

export const LEAVES = [
  { name: "Tahmina Rahman", team: "SME Credit", stage: "Cover plan", note: "Needs your approval", tone: "warn" },
  { name: "Farzana Akhter", team: "Treasury", stage: "During leave", note: "1 change waiting", tone: "warn" },
  { name: "Mehedi Karim", team: "IT Operations", stage: "Before leave", note: "Interview 60% done", tone: "ok" },
  { name: "Sharmin Sultana", team: "Retail Credit", stage: "Return", note: "Return guard: 1 flag", tone: "bad" },
  { name: "Kamrul Islam", team: "Trade Finance", stage: "Closed", note: "Returned to the same role", tone: "ok" },
];
