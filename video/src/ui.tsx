import React from "react";
import { AbsoluteFill, Easing, Img, interpolate, staticFile, useCurrentFrame } from "remotion";
import { BANGLA, C, FPS, SANS } from "./theme";
import SHOTS from "./shots.json";

// ---------- time ----------
export const easeOut = Easing.bezier(0.16, 1, 0.3, 1);
export const easeInOut = Easing.bezier(0.65, 0, 0.35, 1);
export const s = (sec: number) => Math.round(sec * FPS);
export const prog = (f: number, start: number, dur = 18, e = easeOut) =>
  interpolate(f, [start, start + dur], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: e });
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v));

/** Scenes are written in voiceover seconds. `useT(T0)` gives the frame of an absolute time inside a scene that starts at T0. */
export const useT = (T0: number) => {
  const f = useCurrentFrame();
  return { f, at: (sec: number) => s(sec - T0) };
};

// ---------- ground ----------
export const Backdrop: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: C.paper }}>
      <AbsoluteFill
        style={{
          backgroundImage: "radial-gradient(rgba(34,32,35,0.075) 1.3px, transparent 1.5px)",
          backgroundSize: "36px 36px",
          backgroundPosition: `${(f * 0.12) % 36}px 0px`,
        }}
      />
    </AbsoluteFill>
  );
};

// ---------- icons: line only ----------
const PATHS: Record<string, string> = {
  check: "M20 6 9 17l-5-5",
  x: "M18 6 6 18M6 6l12 12",
  quote: "M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2zM8 9h8M8 13h5",
  doc: "M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8zM14 2v6h6M8 13h8M8 17h6",
  lock: "M5 11h14v10H5zM8 11V7a4 4 0 0 1 8 0v4",
  shield: "M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10zM9 12l2 2 4-4",
  users: "M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM23 21v-2a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8",
  message: "M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z",
  globe: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18",
  list: "M9 6h11M9 12h11M9 18h11M3 6l1 1 2-2M3 12l1 1 2-2M3 18l1 1 2-2",
  building: "M4 21V3h11v18M15 9h5v12M8 7h3M8 11h3M8 15h3M2 21h20",
  calendar: "M3 5h18v16H3zM3 10h18M8 3v4M16 3v4",
  search: "M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14zM21 21l-4.3-4.3",
  return: "M9 14 4 9l5-5M4 9h10.5a5.5 5.5 0 0 1 0 11H11",
  arrow: "M5 12h14M13 6l6 6-6 6",
  code: "M16 18l6-6-6-6M8 6l-6 6 6 6",
  database: "M12 8c4.4 0 8-1.3 8-3s-3.6-3-8-3-8 1.3-8 3 3.6 3 8 3zM4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3",
  server: "M4 3h16v7H4zM4 14h16v7H4zM8 6.5h.01M8 17.5h.01",
  mic: "M9 2h6v12H9zM5 10a7 7 0 0 0 14 0M12 17v5",
};
export const Icon: React.FC<{ name: string; size?: number; color?: string; stroke?: number }> = ({ name, size = 24, color = C.ink, stroke = 2 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={stroke} strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0, display: "block" }}>
    <path d={PATHS[name] ?? ""} />
  </svg>
);

// ---------- type ----------
export const Rise: React.FC<{ at: number; dur?: number; y?: number; x?: number; children: React.ReactNode; style?: React.CSSProperties }> = ({ at, dur = 22, y = 26, x = 0, children, style }) => {
  const f = useCurrentFrame();
  const p = prog(f, at, dur);
  return <div style={{ opacity: p, transform: `translate(${(1 - p) * x}px, ${(1 - p) * y}px)`, ...style }}>{children}</div>;
};

/** Kinetic headline: words rise one after another. Wrap words in *stars* for crimson. */
export const Headline: React.FC<{ text: string; at: number; size?: number; width?: number; align?: "left" | "center"; stagger?: number; color?: string }> = ({
  text, at, size = 76, width, align = "left", stagger = 3, color = C.ink,
}) => {
  const f = useCurrentFrame();
  const words: { w: string; hi: boolean }[] = [];
  text.split(/(\*[^*]+\*)/).forEach((seg) => {
    if (!seg) return;
    const hi = seg.startsWith("*");
    (hi ? seg.slice(1, -1) : seg).split(" ").filter(Boolean).forEach((w) => words.push({ w, hi }));
  });
  return (
    <div style={{ fontFamily: SANS, fontSize: size, fontWeight: 800, letterSpacing: -size * 0.034, lineHeight: 1.08, color, maxWidth: width, display: "flex", flexWrap: "wrap", columnGap: size * 0.25, justifyContent: align === "center" ? "center" : "flex-start" }}>
      {words.map((t, i) => {
        const p = prog(f, at + i * stagger, 24);
        return (
          <span key={i} style={{ display: "inline-block", opacity: p, transform: `translateY(${(1 - p) * size * 0.4}px)`, color: t.hi ? C.crimson : undefined }}>
            {t.w}
          </span>
        );
      })}
    </div>
  );
};

export const Sub: React.FC<{ at: number; children: React.ReactNode; size?: number; style?: React.CSSProperties }> = ({ at, children, size = 30, style }) => (
  <Rise at={at} style={{ fontFamily: SANS, fontSize: size, lineHeight: 1.4, color: C.muted, fontWeight: 500, ...style }}>{children}</Rise>
);

// ---------- brand ----------
export const Arch: React.FC<{ width: number; draw?: number; deck?: number; piers?: number; dot?: number; stroke?: number }> = ({ width, draw = 1, deck = 1, piers = 1, dot = 1, stroke = 22 }) => {
  const ts = [0.25, 0.375, 0.5, 0.625, 0.75];
  return (
    <svg width={width} height={width * (260 / 600)} viewBox="0 0 600 260" style={{ overflow: "visible", display: "block" }}>
      {ts.map((t, i) => {
        const x = 60 + 480 * t;
        const top = 220 - 480 * t * (1 - t) + 14;
        const p = clamp(piers * ts.length - i, 0, 1);
        return <line key={i} x1={x} x2={x} y1={220} y2={lerp(220, top, p)} stroke={C.rose} strokeWidth={9} strokeLinecap="round" />;
      })}
      <path d="M60 220 Q300 -20 540 220" fill="none" stroke={C.crimson} strokeWidth={stroke} strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - draw} />
      <path d="M28 236 H520" fill="none" stroke={C.ink} strokeWidth={stroke * 0.7} strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - deck} />
      <circle cx={548} cy={236} r={15 * dot} fill={C.crimson} />
    </svg>
  );
};

export const Badge: React.FC<{ size?: number }> = ({ size = 44 }) => (
  <svg width={size} height={size} viewBox="0 0 64 64" style={{ display: "block", flexShrink: 0 }}>
    <rect width="64" height="64" rx="14" fill={C.crimson} />
    <g transform="translate(0 -4)">
      <path d="M24 31.5V40M32 29V40M40 31.5V40" stroke="#E58C9D" strokeWidth="2.6" />
      <path d="M13 40 Q32 10 51 40" fill="none" stroke="#FFFFFF" strokeWidth="5.5" strokeLinecap="round" />
      <path d="M9 42.5H49" stroke="#F9DFE4" strokeWidth="5" strokeLinecap="round" />
      <circle cx="52" cy="42.5" r="4.6" fill="#FFFFFF" />
    </g>
  </svg>
);

export const Wordmark: React.FC<{ size?: number }> = ({ size = 40 }) => (
  <div style={{ display: "flex", alignItems: "baseline", gap: size * 0.3, fontFamily: SANS }}>
    <span style={{ fontSize: size, fontWeight: 800, letterSpacing: -size * 0.03, color: C.ink }}>Shetu</span>
    <span style={{ fontFamily: BANGLA, fontSize: size * 0.92, fontWeight: 600, color: C.crimson }}>সেতু</span>
  </div>
);

// ---------- surfaces ----------
export const Card: React.FC<{ children: React.ReactNode; style?: React.CSSProperties }> = ({ children, style }) => (
  <div style={{ background: C.white, borderRadius: 22, border: `1.5px solid ${C.line}`, boxShadow: "0 30px 60px -36px rgba(34,32,35,0.32)", fontFamily: SANS, color: C.ink, ...style }}>{children}</div>
);

export const IconTile: React.FC<{ name: string; tone?: "crimson" | "green" | "ink"; size?: number }> = ({ name, tone = "crimson", size = 56 }) => {
  const t = { crimson: [C.roseSoft, C.rose, C.crimson], green: [C.greenSoft, "#BFDCC8", C.green], ink: [C.sand, C.line, C.ink] }[tone];
  return (
    <div style={{ width: size, height: size, borderRadius: size * 0.28, background: t[0], border: `1.5px solid ${t[1]}`, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
      <Icon name={name} size={size * 0.46} color={t[2]} stroke={2.2} />
    </div>
  );
};

/** A line in a demo scene's side column: icon tile and text, sliding in at `at`. */
export const Note: React.FC<{ icon: string; at: number; children: React.ReactNode; tone?: "crimson" | "green" | "ink" }> = ({ icon, at, children, tone = "crimson" }) => {
  const f = useCurrentFrame();
  const p = prog(f, at, 22);
  return (
    <div style={{ display: "flex", gap: 20, alignItems: "flex-start", opacity: p, transform: `translateX(${(1 - p) * -26}px)`, fontFamily: SANS }}>
      <div style={{ transform: `scale(${0.7 + 0.3 * p})` }}>
        <IconTile name={icon} tone={tone} />
      </div>
      <div style={{ fontSize: 30, lineHeight: 1.32, color: C.ink, fontWeight: 600, paddingTop: 8 }}>{children}</div>
    </div>
  );
};

// ---------- product window with a camera and spotlight rings ----------
type Box = [number, number, number, number];
type ShotMeta = { w: number; h: number; boxes: Record<string, Box | null> };
const META = SHOTS as unknown as Record<string, ShotMeta>;
export const box = (shot: string, name: string): Box => {
  const b = META[shot]?.boxes?.[name];
  if (!b) throw new Error(`no box ${name} in ${shot}`);
  return b;
};
export const union = (...bs: Box[]): Box => {
  const x = Math.min(...bs.map((b) => b[0])), y = Math.min(...bs.map((b) => b[1]));
  return [x, y, Math.max(...bs.map((b) => b[0] + b[2])) - x, Math.max(...bs.map((b) => b[1] + b[3])) - y];
};

export type Cam = { t: number; fit: Box | "top"; pad?: number; d?: number };
export type Layer = { src: string; at: number };
export type Ring = { b: Box; from: number; to: number; label?: string; side?: "top" | "bottom" | "right" | "left"; dim?: boolean };

const BAR = 46;
export const Window: React.FC<{ shots: Layer[]; cam: Cam[]; rings?: Ring[]; x: number; y: number; w: number; h: number; enterAt?: number; url?: string }> = ({
  shots, cam, rings = [], x, y, w, h, enterAt = 0, url = "spicyfalcon619.github.io/shetu-aethermind",
}) => {
  const f = useCurrentFrame();
  const vh = h - BAR;
  const IW = META[shots[0].src].w;
  const IH = Math.max(...shots.map((l) => META[l.src].h));
  const base = w / IW; // full width
  const view = (k: Cam) => {
    if (k.fit === "top") return { cx: IW / 2, cy: vh / base / 2, z: base };
    const [bx, by, bw, bh] = k.fit;
    const pad = k.pad ?? 40;
    const z = clamp(Math.min(w / (bw + 2 * pad), vh / (bh + 2 * pad)), base, 2.0);
    return { cx: bx + bw / 2, cy: by + bh / 2, z };
  };
  let v = view(cam[0]);
  for (const k of cam.slice(1)) {
    const p = prog(f, k.t, k.d ?? 36, easeInOut);
    if (p <= 0) break;
    const n = view(k);
    v = { cx: lerp(v.cx, n.cx, p), cy: lerp(v.cy, n.cy, p), z: Math.exp(lerp(Math.log(v.z), Math.log(n.z), p)) };
  }
  const z = v.z * (1 + f * 0.00008);
  const hw = w / 2 / z, hh = vh / 2 / z;
  const cx = hw * 2 >= IW ? IW / 2 : clamp(v.cx, hw, IW - hw);
  const cy = hh * 2 >= IH ? hh : clamp(v.cy, hh, IH - hh);
  const tx = w / 2 - cx * z, ty = vh / 2 - cy * z;
  const p = prog(f, enterAt, 30);
  return (
    <div style={{ position: "absolute", left: x, top: y, width: w, height: h, opacity: p, transform: `translateY(${(1 - p) * 60}px) scale(${0.96 + 0.04 * p})` }}>
      <div style={{ width: w, height: h, borderRadius: 20, overflow: "hidden", background: C.white, boxShadow: "0 50px 100px -40px rgba(34,32,35,0.42), 0 0 0 1px rgba(34,32,35,0.09)" }}>
        <div style={{ height: BAR, display: "flex", alignItems: "center", padding: "0 18px", gap: 8, background: "#FBF9F5", borderBottom: `1px solid ${C.line}` }}>
          {[0, 1, 2].map((i) => <div key={i} style={{ width: 12, height: 12, borderRadius: 12, background: C.line }} />)}
          <div style={{ flex: 1, display: "flex", justifyContent: "center" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 8, padding: "6px 18px", borderRadius: 8, background: C.sand, fontFamily: SANS, fontSize: 16, fontWeight: 600, color: C.muted }}>
              <Icon name="lock" size={13} color={C.muted} stroke={2.4} />
              {url}
            </div>
          </div>
          <div style={{ width: 52 }} />
        </div>
        <div style={{ position: "relative", width: w, height: vh, overflow: "hidden", background: C.paper }}>
          <div style={{ position: "absolute", left: 0, top: 0, width: IW, height: IH, transformOrigin: "0 0", transform: `translate(${tx}px, ${ty}px) scale(${z})` }}>
            {shots.map((l, i) => (
              <Img key={l.src} src={staticFile(`shots/${l.src}.png`)} style={{ position: "absolute", left: 0, top: 0, width: IW, height: META[l.src].h, opacity: i === 0 ? 1 : prog(f, l.at, 14, easeInOut) }} />
            ))}
            {rings.map((r, i) => {
              const k = prog(f, r.from, 14) * (1 - prog(f, r.to, 12));
              if (k <= 0) return null;
              const pad = 12 / z;
              const side = r.side ?? "bottom";
              const lab: React.CSSProperties =
                side === "right" ? { left: `calc(100% + ${14 / z}px)`, top: "50%", transform: `translateY(-50%) scale(${1 / z})`, transformOrigin: "0 50%" }
                : side === "left" ? { right: `calc(100% + ${14 / z}px)`, top: "50%", transform: `translateY(-50%) scale(${1 / z})`, transformOrigin: "100% 50%" }
                : side === "top" ? { left: -3 / z, bottom: `calc(100% + ${10 / z}px)`, transform: `scale(${1 / z})`, transformOrigin: "0 100%" }
                : { left: -3 / z, top: `calc(100% + ${10 / z}px)`, transform: `scale(${1 / z})`, transformOrigin: "0 0" };
              return (
                <div key={i} style={{ position: "absolute", left: r.b[0] - pad, top: r.b[1] - pad, width: r.b[2] + pad * 2, height: r.b[3] + pad * 2, borderRadius: 14 / z, border: `${3.5 / z}px solid rgba(191,9,47,${k})`, boxShadow: r.dim === false ? undefined : `0 0 0 6000px rgba(34,32,35,${0.2 * k})` }}>
                  {r.label && (
                    <div style={{ position: "absolute", ...lab, opacity: k, whiteSpace: "nowrap", background: C.crimson, color: C.white, fontFamily: SANS, fontWeight: 700, fontSize: 24, padding: "9px 16px", borderRadius: 10 }}>{r.label}</div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};

// ---------- phone ----------
export type Scroll = { t: number; y: number; d?: number };
export const Phone: React.FC<{ x: number; y: number; h: number; src: string; scroll: Scroll[]; enterAt?: number; imgW?: number }> = ({ x, y, h, src, scroll, enterAt = 0, imgW = 1170 }) => {
  const f = useCurrentFrame();
  const BZ = 13;
  const w = Math.round(h * 0.49);
  const sw = w - BZ * 2, sh = h - BZ * 2, k = sw / imgW;
  let sy = scroll[0].y;
  for (const key of scroll.slice(1)) sy = lerp(sy, key.y, prog(f, key.t, key.d ?? 40, easeInOut));
  const p = prog(f, enterAt, 32);
  return (
    <div style={{ position: "absolute", left: x, top: y, width: w, height: h, borderRadius: 62, background: "#1B1A1C", padding: BZ, boxSizing: "border-box", opacity: p, transform: `translateY(${(1 - p) * 80}px) rotate(${(1 - p) * -3}deg)`, boxShadow: "0 60px 110px -40px rgba(34,32,35,0.55), inset 0 0 0 2px #3A383B" }}>
      <div style={{ position: "relative", width: sw, height: sh, borderRadius: 50, overflow: "hidden", background: C.paper }}>
        <div style={{ position: "absolute", left: 0, top: 0, right: 0, height: 46, zIndex: 2, background: C.white, display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0 30px", fontFamily: SANS, fontSize: 16, fontWeight: 700, color: C.ink }}>
          <span>9:41</span>
          <span style={{ display: "flex", gap: 5, alignItems: "flex-end" }}>{[6, 9, 12, 15].map((b) => <span key={b} style={{ width: 4, height: b, borderRadius: 2, background: C.ink }} />)}</span>
        </div>
        <div style={{ position: "absolute", top: 12, left: "50%", width: 104, height: 30, marginLeft: -52, borderRadius: 20, background: "#1B1A1C", zIndex: 3 }} />
        <div style={{ position: "absolute", top: 46, left: 0, width: sw, height: sh - 46, overflow: "hidden" }}>
          <Img src={staticFile(`shots/${src}.png`)} style={{ position: "absolute", left: 0, top: -sy * k, width: sw }} />
        </div>
        <div style={{ position: "absolute", bottom: 8, left: "50%", width: 120, height: 5, marginLeft: -60, borderRadius: 5, background: "rgba(34,32,35,0.55)", zIndex: 2 }} />
      </div>
    </div>
  );
};

export const SceneFade: React.FC<{ dur: number; children: React.ReactNode; fadeIn?: number; fadeOut?: number }> = ({ dur, children, fadeIn = 12, fadeOut = 12 }) => {
  const f = useCurrentFrame();
  const o = Math.min(prog(f, 0, fadeIn, easeInOut), 1 - prog(f, dur - fadeOut, fadeOut, easeInOut));
  return <AbsoluteFill style={{ opacity: o }}>{children}</AbsoluteFill>;
};
