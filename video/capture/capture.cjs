// Captures the Round 1 mockup for the video. Run the mockup first: cd ../mockup && npx vite preview --port 4173
// Desktop: 1600x1000 CSS at 3x, so the video's 2400-wide coordinate space is CSS x 1.5 and zooms stay sharp.
const { chromium } = require("playwright");
const fs = require("fs");
const path = require("path");
const OUT = path.join(__dirname, "..", "public", "shots");
const URL = process.env.MOCKUP_URL || "http://localhost:4173/";
const K = 1.5;
const meta = {};
(async () => {
  const b = await chromium.launch({ channel: "chrome" });
  const p = await b.newPage({ viewport: { width: 1600, height: 1000 }, deviceScaleFactor: 3 });
  const nav = (n) => p.locator(".nav-item", { hasText: n }).first().click();
  const box = async (loc) => {
    if (!(await loc.count())) return null;
    const r = await loc.first().boundingBox();
    const sy = await p.evaluate(() => scrollY);
    return [r.x, r.y + sy, r.width, r.height].map((v) => Math.round(v * K));
  };
  const snap = async (name, sel = {}) => {
    await p.waitForTimeout(400);
    await p.evaluate(() => scrollTo(0, 0));
    await p.screenshot({ path: path.join(OUT, name + ".png"), fullPage: true });
    const h = await p.evaluate(() => document.documentElement.scrollHeight);
    const m = { w: 1600 * K, h: Math.round(h * K), boxes: {} };
    for (const [k, l] of Object.entries(sel)) m.boxes[k] = await box(typeof l === "string" ? p.locator(l) : l);
    meta[name] = m;
    console.log(name, m.h, Object.keys(m.boxes).filter((k) => !m.boxes[k]).join(" "));
  };
  await p.goto(URL, { waitUntil: "load" });
  await p.evaluate(() => document.fonts.ready);
  await p.addStyleTag({ content: ".topbar{position:static}.side{position:static;height:auto;min-height:100vh}*{animation:none!important;transition:none!important}" });
  await snap("start", { how: ".card.how", leaves: p.locator(".card", { hasText: "All leaves" }), never: p.getByText("Shetu never records why"), kamal: p.locator("tr", { hasText: "Kamal" }) });
  await nav("Interview");
  await p.getByRole("button", { name: /Send answer/ }).click();
  await p.getByRole("button", { name: /^Next$/ }).first().click();
  await nav("Role Map");
  await p.getByRole("button", { name: /said and documented/ }).click();
  await p.getByRole("button", { name: "Yes, I do this" }).click();
  await nav("Cover plan");
  const rule = (t) => p.locator(".rules li", { hasText: t });
  const cover = () => ({
    table: ".grid-cover .card >> nth=0", rules: ".card.rules", approve: ".card.rules .btn-primary", load: ".load",
    c2: rule("Capacity"), c3: rule("Signing authority"), c6: rule("Maker and checker"),
    arif: p.locator(".load-row", { hasText: "Arif" }), signRow: p.locator("tr", { hasText: "Sign SME" }), moveBtn: p.getByRole("button", { name: /Move/ }),
    whyCol: p.locator("tr", { hasText: "Monthly SME" }), rulesHead: ".card.rules .card-head",
  });
  await snap("cov1", cover());
  await p.getByRole("button", { name: /Move “Sign disbursements” to Rumana/ }).click();
  await snap("cov2", cover());
  await p.getByRole("button", { name: "Approve plan as Shafiq" }).click();
  await snap("cov3", cover());
  await nav("During leave");
  await p.locator(".ask-q").first().click();
  const during = () => ({ ask: ".grid-2 > * >> nth=1", answer: ".answer", sources: ".sources", q1: ".ask-q >> nth=0", q2: ".ask-q >> nth=1" });
  await snap("dur1", during());
  await p.getByRole("button", { name: "Approve the change as Shafiq" }).click();
  await p.locator(".ask-q").nth(1).click();
  await snap("dur2", during());
  await nav("Return");
  while (await p.getByRole("button", { name: "Accept fix" }).count()) await p.getByRole("button", { name: "Accept fix" }).first().click();
  await p.getByRole("button", { name: "Return it to me" }).click();
  await snap("ret2", { fit: ".grid-2 > * >> nth=0", guard: ".grid-2 > * >> nth=1" });
  // phone: the interview, as an employee would see it
  const m = await b.newPage({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 3 });
  await m.goto(URL, { waitUntil: "load" });
  await m.evaluate(() => document.fonts.ready);
  await m.addStyleTag({ content: ".topbar,.side{position:static!important}*{animation:none!important;transition:none!important}" });
  await m.locator(".nav-item", { hasText: "Interview" }).first().click();
  await m.getByRole("button", { name: /Send answer/ }).click();
  await m.getByRole("button", { name: /^Next$/ }).first().click();
  await m.waitForTimeout(400);
  await m.screenshot({ path: path.join(OUT, "m-interview.png"), fullPage: true });
  const yOf = async (sel) => Math.round(((await m.locator(sel).first().boundingBox()).y + (await m.evaluate(() => scrollY))) * 3);
  meta["m-interview"] = { w: 1170, h: Math.round((await m.evaluate(() => document.documentElement.scrollHeight)) * 3),
    y: { chat: await yOf(".chat"), stats: await yOf(".stats"), duties: await yOf(".duty-list") } };
  console.log("m-interview", meta["m-interview"]);
  fs.writeFileSync(path.join(__dirname, "..", "src", "shots.json"), JSON.stringify(meta, null, 1));
  await b.close();
})().catch((e) => { console.error(e); process.exit(1); });
