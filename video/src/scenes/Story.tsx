import React from "react";
import { AbsoluteFill } from "remotion";
import { BANGLA, C, SANS } from "../theme";
import { Arch, Card, Headline, Icon, IconTile, Rise, Sub, clamp, easeInOut, lerp, prog, useT } from "../ui";

// 0:00 – 0:07 · "We are Team_Anomaly … this is Shetu."
export const Opening: React.FC = () => {
  const { f, at } = useT(0);
  const lift = prog(f, at(4.6), 34, easeInOut);
  const word = prog(f, at(5.6), 24);
  return (
    <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", fontFamily: SANS }}>
      <div style={{ position: "absolute", top: 250, display: "flex", flexDirection: "column", alignItems: "center", gap: 22, opacity: 1 - prog(f, at(4.4), 18) }}>
        <Rise at={at(0.9)}><div style={{ fontSize: 30, fontWeight: 600, color: C.muted }}>We are</div></Rise>
        <Rise at={at(1.5)}><div style={{ fontSize: 120, fontWeight: 800, letterSpacing: -4.5, color: C.ink }}>Team_Anomaly</div></Rise>
        <Rise at={at(2.6)}><div style={{ fontSize: 34, fontWeight: 600, color: C.crimson }}>United International University</div></Rise>
      </div>
      <div style={{ position: "absolute", top: lerp(560, 230, lift), transform: `scale(${lerp(0.5, 1, lift)})`, opacity: prog(f, at(4.4), 20) }}>
        <Arch width={640} draw={prog(f, at(4.5), 40, easeInOut)} deck={prog(f, at(4.4), 30)} piers={prog(f, at(5.2), 26)} dot={prog(f, at(5.8), 14)} />
      </div>
      <div style={{ position: "absolute", top: 610, display: "flex", alignItems: "baseline", gap: 30, opacity: word, transform: `translateY(${(1 - word) * 30}px)` }}>
        <span style={{ fontSize: 132, fontWeight: 800, letterSpacing: -5, color: C.ink }}>Shetu</span>
        <span style={{ fontFamily: BANGLA, fontSize: 116, fontWeight: 600, color: C.crimson }}>সেতু</span>
      </div>
      <Rise at={at(6.2)} style={{ position: "absolute", top: 800 }}>
        <div style={{ fontSize: 32, fontWeight: 600, color: C.muted }}>A bridge from leave back to the same job.</div>
      </Rise>
    </AbsoluteFill>
  );
};

// 0:07 – 0:11 · "women's careers shrink around long leave"
const BARS = [
  { v: 66.7, label: "Girls passing SSC", note: "boys 57.9%" },
  { v: 38.4, label: "Women in the labour force", note: "men 80%" },
  { v: 17, label: "Women among bank staff", note: "" },
  { v: 9.2, label: "Women in top bank positions", note: "" },
];
export const DropOut: React.FC = () => {
  const { f, at } = useT(7.2);
  return (
    <AbsoluteFill style={{ padding: "110px 200px 0", fontFamily: SANS }}>
      <Headline text="Bangladesh educates its daughters, *then loses them at work.*" at={4} size={66} width={1500} stagger={2} />
      <div style={{ display: "flex", alignItems: "flex-end", gap: 56, height: 430, marginTop: 40 }}>
        {BARS.map((b, i) => {
          const p = prog(f, at(7.9) + i * 9, 34, easeInOut);
          const hgt = (b.v / 66.7) * 340 * p;
          return (
            <div key={b.label} style={{ width: 300, display: "flex", flexDirection: "column", alignItems: "flex-start" }}>
              <div style={{ fontSize: 54, fontWeight: 800, letterSpacing: -2, color: i === 0 ? C.crimson : i === 3 ? C.crimsonDeep : C.ink, opacity: p }}>{(b.v * p).toFixed(1).replace(/\.0$/, "")}%</div>
              <div style={{ width: 300, height: hgt, marginTop: 10, borderRadius: "10px 10px 0 0", background: i === 0 ? C.crimson : i === 3 ? C.crimsonDeep : C.rose }} />
            </div>
          );
        })}
      </div>
      <div style={{ display: "flex", gap: 56, borderTop: `3px solid ${C.ink}`, paddingTop: 16 }}>
        {BARS.map((b, i) => (
          <div key={b.label} style={{ width: 300, opacity: prog(f, at(7.9) + i * 9, 20) }}>
            <div style={{ fontSize: 26, fontWeight: 700, color: C.ink, lineHeight: 1.25 }}>{b.label}</div>
            {b.note && <div style={{ fontSize: 21, color: C.muted, marginTop: 4 }}>{b.note}</div>}
          </div>
        ))}
      </div>
      <Rise at={at(9.4)} style={{ marginTop: 26, fontSize: 19, color: C.muted, maxWidth: 1400, lineHeight: 1.45 }}>
        Four separate measures from different sources and years: SSC 2026 results, BBS Labour Force Survey 2024, Bangladesh Bank gender reports.
      </Rise>
    </AbsoluteFill>
  );
};

// 0:11 – 0:25 · three problems, each acted out
const Panel: React.FC<{ at: number; title: string; children: React.ReactNode }> = ({ at, title, children }) => (
  <Rise at={at} y={50}>
    <Card style={{ width: 490, height: 520, padding: "36px 36px", display: "flex", flexDirection: "column" }}>
      <div style={{ fontSize: 36, fontWeight: 800, letterSpacing: -1.1, lineHeight: 1.1 }}>{title}</div>
      <div style={{ flex: 1, marginTop: 28, position: "relative" }}>{children}</div>
    </Card>
  </Rise>
);
const HIDDEN = ["Report to head office on the 5th", "Sign SME loans up to 10 lakh", "Weekly calls with six key clients"];
export const Problems: React.FC = () => {
  const { f, at } = useT(11.4);
  const drop = prog(f, at(14.6), 30, easeInOut);
  const load = prog(f, at(18.0), 40, easeInOut);
  const flip = prog(f, at(21.4), 16, easeInOut);
  return (
    <AbsoluteFill style={{ padding: "100px 150px 0", fontFamily: SANS }}>
      <Headline text="Nobody owns the job *while its owner is away.*" at={4} size={64} width={1620} stagger={2} />
      <div style={{ display: "flex", gap: 40, marginTop: 56 }}>
        <Panel at={at(11.9)} title="Unwritten work gets dropped">
          <div style={{ fontSize: 20, fontWeight: 700, color: C.muted, display: "flex", gap: 10, alignItems: "center" }}><Icon name="doc" size={22} color={C.muted} />Handover document</div>
          {["Process loan applications", "Client visits"].map((t) => (
            <div key={t} style={{ fontSize: 23, padding: "12px 0", borderBottom: `1.5px solid ${C.line}`, display: "flex", gap: 12, alignItems: "center" }}><Icon name="check" size={20} color={C.green} stroke={2.6} />{t}</div>
          ))}
          <div style={{ fontSize: 20, fontWeight: 700, color: C.crimson, marginTop: 22 }}>Not written down</div>
          {HIDDEN.map((t, i) => {
            const d = clamp(drop * 1.6 - i * 0.3, 0, 1);
            return (
              <div key={t} style={{ fontSize: 23, padding: "10px 0", color: C.ink, opacity: prog(f, at(12.4) + i * 6, 16) * (1 - d * 0.75), transform: `translateY(${d * 34}px) rotate(${d * (i % 2 ? -3 : 3)}deg)`, textDecoration: d > 0.3 ? "line-through" : undefined, textDecorationColor: C.crimson }}>
                {t}
              </div>
            );
          })}
        </Panel>
        <Panel at={at(17.3)} title="Colleagues get overloaded">
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <div style={{ width: 58, height: 58, borderRadius: 58, background: C.sand, border: `1.5px solid ${C.line}`, display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 700, fontSize: 21 }}>AH</div>
            <div><div style={{ fontSize: 27, fontWeight: 700 }}>Arif Hasan</div><div style={{ fontSize: 20, color: C.muted }}>Spare time: 4 h a week</div></div>
          </div>
          <div style={{ position: "relative", height: 46, marginTop: 44, background: C.track, borderRadius: 10 }}>
            <div style={{ position: "absolute", left: 0, top: 0, bottom: 0, width: `${(load * 5 / 6) * 100}%`, background: load * 5 > 4 ? C.crimson : C.ink, borderRadius: 10 }} />
            <div style={{ position: "absolute", left: `${(4 / 6) * 100}%`, top: -12, bottom: -12, width: 4, background: C.ink, borderRadius: 2 }} />
          </div>
          <div style={{ display: "flex", justifyContent: "space-between", marginTop: 20, fontSize: 22, color: C.muted }}>
            <span>Cover added</span><span style={{ fontWeight: 700, color: load * 5 > 4 ? C.crimson : C.ink }}>{(load * 5).toFixed(1)} of 4 h</span>
          </div>
          <div style={{ marginTop: 40, fontSize: 23, lineHeight: 1.45, color: C.ink, opacity: prog(f, at(19.6), 18) }}>Nobody checks the hours. The extra work lands on whoever says yes.</div>
        </Panel>
        <Panel at={at(19.4)} title="Temporary cover becomes permanent">
          <div style={{ fontSize: 20, fontWeight: 700, color: C.muted }}>Weekly calls with six key clients</div>
          <div style={{ display: "flex", alignItems: "center", gap: 14, marginTop: 18 }}>
            <div style={{ fontSize: 26, fontWeight: 700 }}>Tahmina</div>
            <Icon name="arrow" size={26} color={C.muted} />
            <div style={{ fontSize: 26, fontWeight: 700 }}>Sabbir</div>
          </div>
          <div style={{ position: "relative", height: 70, marginTop: 34 }}>
            <div style={{ position: "absolute", inset: 0, borderRadius: 12, border: `2px solid ${C.line}`, display: "flex", alignItems: "center", padding: "0 22px", fontSize: 26, fontWeight: 700, color: C.muted, opacity: 1 - flip, transform: `rotateX(${flip * 90}deg)` }}>Temporary, until she returns</div>
            <div style={{ position: "absolute", inset: 0, borderRadius: 12, background: C.crimson, display: "flex", alignItems: "center", padding: "0 22px", fontSize: 26, fontWeight: 700, color: C.white, opacity: flip, transform: `rotateX(${(1 - flip) * -90}deg)` }}>Permanent, nobody asked her</div>
          </div>
          <div style={{ marginTop: 40, fontSize: 23, lineHeight: 1.45, opacity: prog(f, at(22.2), 18) }}>She comes back to a smaller job, and often leaves within the year.</div>
        </Panel>
      </div>
    </AbsoluteFill>
  );
};

// 0:25 – 0:40 · the solution, and any planned leave
const STEPS = [
  { t: 29.9, title: "Map the job", sub: "before leave" },
  { t: 31.1, title: "Hold the role", sub: "during leave" },
  { t: 32.5, title: "Guard the return", sub: "at return" },
];
const LEAVES = ["Maternity", "Paternity", "Yearly mandatory leave", "Training", "Medical", "Hajj"];
export const Solution: React.FC = () => {
  const { f, at } = useT(24.9);
  const second = prog(f, at(34.6), 26, easeInOut);
  return (
    <AbsoluteFill style={{ fontFamily: SANS }}>
      <div style={{ position: "absolute", left: 200, right: 200, top: lerp(120, 70, second) }}>
        <Headline text="Shetu keeps a job *safe* while its owner is on leave." at={at(25.6)} size={70} width={1520} stagger={2} />
      </div>
      <div style={{ position: "absolute", left: 330, top: lerp(330, 230, second), transform: `scale(${lerp(1, 0.62, second)})`, transformOrigin: "50% 0" }}>
        <Arch width={1260} draw={prog(f, at(26.4), 50, easeInOut)} deck={prog(f, at(26.2), 36)} piers={prog(f, at(29.6), 60)} dot={prog(f, at(32.6), 14)} stroke={18} />
        <div style={{ display: "flex", justifyContent: "space-between", padding: "26px 120px 0 90px" }}>
          {STEPS.map((st, i) => {
            const p = prog(f, at(st.t), 22);
            return (
              <div key={st.title} style={{ width: 320, textAlign: "center", opacity: p, transform: `translateY(${(1 - p) * 24}px)` }}>
                <div style={{ fontSize: 44, fontWeight: 800, letterSpacing: -1.4, color: i === 2 ? C.crimson : C.ink }}>{st.title}</div>
                <div style={{ fontSize: 24, color: C.muted, marginTop: 4 }}>{st.sub}</div>
              </div>
            );
          })}
        </div>
      </div>
      <div style={{ position: "absolute", left: 200, right: 200, top: 700, display: "grid", gridTemplateColumns: "1.25fr 1fr", gap: 40, opacity: second, transform: `translateY(${(1 - second) * 40}px)` }}>
        <Card style={{ padding: "28px 34px" }}>
          <div style={{ fontSize: 26, fontWeight: 800 }}>Works for any planned leave</div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "10px 30px", marginTop: 16 }}>
            {LEAVES.map((l, i) => (
              <div key={l} style={{ display: "flex", alignItems: "center", gap: 10, fontSize: 23, fontWeight: 600, opacity: prog(f, at(35.4) + i * 4, 14) }}>
                <Icon name="check" size={20} color={C.green} stroke={2.6} />{l}
              </div>
            ))}
          </div>
        </Card>
        <Card style={{ padding: "28px 34px", display: "flex", gap: 22, alignItems: "center", opacity: prog(f, at(37.6), 20) }}>
          <IconTile name="lock" size={64} />
          <div>
            <div style={{ fontSize: 26, fontWeight: 800 }}>Never asks why</div>
            <div style={{ fontSize: 22, color: C.muted, marginTop: 6, lineHeight: 1.35 }}>No reason field. Not for HR, not for the manager.</div>
          </div>
        </Card>
      </div>
    </AbsoluteFill>
  );
};
