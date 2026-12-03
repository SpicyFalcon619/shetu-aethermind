import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { BANGLA, C, SANS } from "../theme";
import { Arch, Card, Headline, Icon, IconTile, Rise, Sub, Wordmark, easeInOut, prog, useT } from "../ui";

// ---------- AI approach · 1:47 – 2:04 ----------
const Node: React.FC<{ at: number; title: string; sub: string; tone?: "ai" | "rule" | "plain" | "person"; w?: number }> = ({ at, title, sub, tone = "plain", w = 380 }) => {
  const f = useCurrentFrame();
  const p = prog(f, at, 20);
  const st: React.CSSProperties =
    tone === "rule" ? { background: C.crimson, color: C.white, border: `2px solid ${C.crimson}` }
    : tone === "ai" ? { background: C.white, border: `2px solid ${C.rose}` }
    : tone === "person" ? { background: C.white, border: `2px solid ${C.ink}` }
    : { background: C.white, border: `1.5px solid ${C.line}` };
  return (
    <div style={{ width: w, padding: "24px 28px", borderRadius: 18, fontFamily: SANS, opacity: p, transform: `translateY(${(1 - p) * 18}px) scale(${0.95 + 0.05 * p})`, boxShadow: "0 24px 50px -32px rgba(34,32,35,0.35)", ...st }}>
      {tone === "ai" && <div style={{ fontSize: 19, fontWeight: 800, color: C.crimson, marginBottom: 4 }}>AI</div>}
      <div style={{ fontSize: 38, fontWeight: 800, letterSpacing: -1 }}>{title}</div>
      <div style={{ fontSize: 23, marginTop: 6, color: tone === "rule" ? "#F9DFE4" : C.muted, lineHeight: 1.3 }}>{sub}</div>
    </div>
  );
};
const Arrow: React.FC<{ at: number; w?: number }> = ({ at, w = 70 }) => {
  const f = useCurrentFrame();
  const p = prog(f, at, 16, easeInOut);
  return (
    <svg width={w} height={24} style={{ flexShrink: 0, overflow: "visible" }}>
      <line x1={4} y1={12} x2={4 + (w - 16) * p} y2={12} stroke={C.muted} strokeWidth={3} strokeLinecap="round" />
      {p > 0.9 && <path d={`M${w - 14} 5 L${w - 4} 12 L${w - 14} 19`} fill="none" stroke={C.muted} strokeWidth={3} strokeLinecap="round" strokeLinejoin="round" />}
    </svg>
  );
};
const Lane: React.FC<{ at: number; label: string; children: React.ReactNode }> = ({ at, label, children }) => (
  <div style={{ display: "grid", gridTemplateColumns: "250px 1fr", alignItems: "center" }}>
    <Rise at={at} x={-20} y={0} style={{ fontFamily: SANS, fontSize: 28, fontWeight: 700, color: C.muted }}>{label}</Rise>
    <div style={{ display: "flex", alignItems: "center", gap: 14 }}>{children}</div>
  </div>
);
export const Approach: React.FC = () => {
  const { at } = useT(107.2);
  return (
    <AbsoluteFill style={{ padding: "70px 130px 0" }}>
      <Headline text="Built in ten days. *The AI proposes, rules check it.*" at={at(107.5)} size={68} width={1620} stagger={2} />
      <div style={{ display: "flex", flexDirection: "column", gap: 34, marginTop: 46 }}>
        <Lane at={at(109.6)} label="Stack">
          <Node at={at(110.6)} title="React" sub="web app, works on phones" w={380} />
          <Node at={at(111.9)} title="FastAPI" sub="typed API, audit log" w={380} />
          <Node at={at(112.9)} title="PostgreSQL" sub="data and retrieval index" w={380} />
        </Lane>
        <Lane at={at(116.0)} label="Two AI roles">
          <Node at={at(116.2)} title="Interviewer" sub="maps the job, with quotes" tone="ai" />
          <Arrow at={at(117.0)} />
          <Node at={at(117.6)} title="Planner" sub="proposes cover, says why" tone="ai" />
        </Lane>
        <Lane at={at(119.0)} label="Then">
          <Node at={at(119.2)} title="Rules engine" sub="hours, coverage, signing, maker and checker" tone="rule" w={500} />
          <Arrow at={at(119.9)} />
          <Node at={at(120.3)} title="Manager decides" sub="approval locked until rules pass" tone="person" w={480} />
        </Lane>
        <Lane at={at(121.3)} label="During leave">
          <Node at={at(121.5)} title="Retrieval" sub="from the approved Role Map" />
          <Arrow at={at(122.1)} />
          <Node at={at(122.5)} title="Cited answers" sub="or “not in the handover”" />
        </Lane>
      </div>
    </AbsoluteFill>
  );
};

// ---------- SDG · 2:04 – 2:10 ----------
export const Sdg: React.FC = () => {
  const { f, at } = useT(123.8);
  const p = prog(f, at(124.2), 26);
  return (
    <AbsoluteFill style={{ fontFamily: SANS, flexDirection: "row", alignItems: "center", padding: "0 200px", gap: 90 }}>
      <div style={{ width: 560, height: 560, borderRadius: 30, background: C.sdg, color: C.white, padding: "52px 56px", display: "flex", flexDirection: "column", justifyContent: "space-between", opacity: p, transform: `scale(${0.88 + 0.12 * p}) rotate(${(1 - p) * -3}deg)`, boxShadow: "0 50px 90px -40px rgba(162,25,66,0.6)", flexShrink: 0 }}>
        <div style={{ fontSize: 26, fontWeight: 700, color: "#F3C9D3" }}>UN Sustainable Development Goal 8</div>
        <div style={{ fontSize: 230, fontWeight: 800, letterSpacing: -9, lineHeight: 0.9 }}>8.5</div>
        <div style={{ fontSize: 36, fontWeight: 700, lineHeight: 1.15 }}>Decent work for all women and men</div>
      </div>
      <div style={{ flex: 1 }}>
        <Headline text="Shetu supports *SDG target 8.5.*" at={at(124.3)} size={78} width={900} stagger={3} />
        <Sub at={at(127.5)} size={36} style={{ marginTop: 34, color: C.ink, fontWeight: 600 }}>Decent work for women and men: the same job, still theirs after leave.</Sub>
      </div>
    </AbsoluteFill>
  );
};

// ---------- what we measure · 2:15 – 2:21 ----------
export const Kept: React.FC = () => {
  const { f, at } = useT(134.6);
  const run = prog(f, at(135.6), 80, easeInOut);
  const marks = [{ x: 0, t: "Leave starts" }, { x: 0.38, t: "She returns" }, { x: 1, t: "12 months later" }];
  return (
    <AbsoluteFill style={{ padding: "120px 200px 0", fontFamily: SANS }}>
      <Headline text="We will measure *who keeps their job.*" at={at(134.9)} size={72} width={1520} stagger={3} />
      <div style={{ position: "relative", marginTop: 110, height: 150 }}>
        <div style={{ position: "absolute", left: 0, right: 0, top: 40, height: 8, borderRadius: 8, background: C.track }} />
        <div style={{ position: "absolute", left: 0, width: `${run * 100}%`, top: 40, height: 8, borderRadius: 8, background: C.crimson }} />
        {marks.map((m, i) => (
          <div key={m.t} style={{ position: "absolute", left: `${m.x * 100}%`, top: 24, transform: "translateX(-50%)", display: "flex", flexDirection: "column", alignItems: "center", opacity: prog(f, at(135.3) + i * 14, 16) }}>
            <div style={{ width: 40, height: 40, borderRadius: 40, background: run >= m.x - 0.01 ? C.crimson : C.white, border: `4px solid ${C.crimson}` }} />
            <div style={{ fontSize: 26, fontWeight: 700, marginTop: 16, whiteSpace: "nowrap" }}>{m.t}</div>
          </div>
        ))}
      </div>
      <Rise at={at(137.8)} style={{ marginTop: 40 }}>
        <Card style={{ padding: "34px 40px", display: "flex", gap: 30, alignItems: "center", border: `3px solid ${C.crimson}` }}>
          <IconTile name="check" tone="green" size={72} />
          <div>
            <div style={{ fontSize: 40, fontWeight: 800, letterSpacing: -1 }}>Kept: in the same or a better role, a year after return</div>
            <div style={{ fontSize: 26, color: C.muted, marginTop: 8 }}>Also measured: duties found that were missing, and unsafe plans the rules blocked.</div>
          </div>
        </Card>
      </Rise>
    </AbsoluteFill>
  );
};

// ---------- what is new · 2:21 – 2:31 ----------
export const Compare: React.FC = () => {
  const { f, at } = useT(141.5);
  const stop = prog(f, at(143.4), 18);
  return (
    <AbsoluteFill style={{ padding: "100px 170px 0", fontFamily: SANS }}>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1.25fr", gap: 50 }}>
        <Rise at={at(142.0)} y={40}>
          <Card style={{ padding: "40px 42px", height: 560 }}>
            <IconTile name="doc" tone="ink" size={64} />
            <div style={{ fontSize: 44, fontWeight: 800, letterSpacing: -1.4, marginTop: 26, lineHeight: 1.1 }}>Handover tools write a document</div>
            <div style={{ fontSize: 23, color: C.muted, marginTop: 14 }}>AI handover tools today: Flamekeeper, OakHive, Sensay, Torch</div>
            <div style={{ marginTop: 40, display: "flex", alignItems: "center", gap: 16, opacity: stop }}>
              <div style={{ height: 4, width: 120 * stop, background: C.muted, borderRadius: 4 }} />
              <div style={{ fontSize: 34, fontWeight: 800, color: C.muted }}>and stop.</div>
            </div>
          </Card>
        </Rise>
        <Rise at={at(144.9)} y={40}>
          <Card style={{ padding: "40px 42px", height: 560, border: `3px solid ${C.crimson}` }}>
            <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
              <Wordmark size={46} />
            </div>
            <div style={{ fontSize: 44, fontWeight: 800, letterSpacing: -1.4, marginTop: 22, color: C.crimson }}>holds the job</div>
            <div style={{ display: "flex", flexDirection: "column", gap: 20, marginTop: 30 }}>
              {["Rules check every cover plan before approval", "Nobody contacts the person on leave", "Nothing moves for good without her agreement"].map((t, i) => (
                <div key={t} style={{ display: "flex", gap: 16, alignItems: "center", fontSize: 28, fontWeight: 600, opacity: prog(f, at(145.4) + i * 8, 16) }}>
                  <Icon name="check" size={28} color={C.green} stroke={2.8} />{t}
                </div>
              ))}
            </div>
          </Card>
        </Rise>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1.25fr", gap: 50, marginTop: 34 }}>
        <Rise at={at(146.3)} style={{ display: "flex", gap: 18, alignItems: "center" }}>
          <IconTile name="calendar" size={58} />
          <div style={{ fontSize: 28, fontWeight: 700 }}>For maternity leave</div>
        </Rise>
        <Rise at={at(147.7)} style={{ display: "flex", gap: 18, alignItems: "center" }}>
          <IconTile name="building" size={58} />
          <div>
            <div style={{ fontSize: 28, fontWeight: 700 }}>And the yearly leave banks must give</div>
            <div style={{ fontSize: 21, color: C.muted, marginTop: 2 }}>Bangladesh Bank BRPD Circular 15, 2018</div>
          </div>
        </Rise>
      </div>
    </AbsoluteFill>
  );
};

// ---------- next · 2:31 – 2:36 ----------
export const Pilot: React.FC = () => {
  const { at } = useT(150.9);
  return (
    <AbsoluteFill style={{ padding: "210px 200px 0", fontFamily: SANS }}>
      <Headline text="Next: *a free pilot.*" at={at(151.4)} size={90} stagger={3} />
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 44, marginTop: 80, width: 1520 }}>
        {[
          { icon: "building", t: "One bank branch", s: "Yearly mandatory leave and maternity leave", a: 152.6 },
          { icon: "users", t: "One NGO department", s: "Long leave in a team that cannot stop", a: 154.2 },
        ].map((c) => (
          <Rise key={c.t} at={at(c.a)} y={40}>
            <Card style={{ padding: "40px 44px", display: "flex", gap: 28, alignItems: "center" }}>
              <IconTile name={c.icon} size={84} />
              <div>
                <div style={{ fontSize: 42, fontWeight: 800, letterSpacing: -1.2 }}>{c.t}</div>
                <div style={{ fontSize: 25, color: C.muted, marginTop: 6 }}>{c.s}</div>
              </div>
            </Card>
          </Rise>
        ))}
      </div>
    </AbsoluteFill>
  );
};

// ---------- close · 2:36 – 2:43 ----------
export const Closing: React.FC = () => {
  const { f, at } = useT(155.8);
  return (
    <AbsoluteFill style={{ alignItems: "center", fontFamily: SANS }}>
      <div style={{ marginTop: 110 }}>
        <Arch width={600} draw={prog(f, at(155.9), 40, easeInOut)} deck={prog(f, at(155.9), 28)} piers={prog(f, at(156.6), 30)} dot={prog(f, at(157.4), 14)} />
      </div>
      <div style={{ marginTop: 50, width: 1560 }}>
        <Headline text="Because the job you come back to should be *the job you left.*" at={at(156.3)} size={86} width={1560} align="center" stagger={3} />
      </div>
      <Rise at={at(160.2)} style={{ marginTop: 60, display: "flex", flexDirection: "column", alignItems: "center", gap: 12 }}>
        <div style={{ display: "flex", alignItems: "baseline", gap: 18 }}>
          <span style={{ fontSize: 34, fontWeight: 800, color: C.ink }}>Shetu</span>
          <span style={{ fontFamily: BANGLA, fontSize: 32, fontWeight: 600, color: C.crimson }}>সেতু</span>
          <span style={{ fontSize: 26, color: C.muted, fontWeight: 600 }}>· Team_Anomaly · United International University</span>
        </div>
        <div style={{ fontSize: 22, color: C.muted }}>Aethermind 2026 · spicyfalcon619.github.io/shetu-aethermind · Round 1 mockup with synthetic data</div>
      </Rise>
    </AbsoluteFill>
  );
};
