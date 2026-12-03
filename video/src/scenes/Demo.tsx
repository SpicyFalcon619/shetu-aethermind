import React from "react";
import { AbsoluteFill } from "remotion";
import { SANS } from "../theme";
import { Headline, Note, Phone, Window, box, union, useT } from "../ui";

// window placement shared by the desktop demo scenes
const WIN = { x: 140, y: 46, w: 1640, h: 876 };

// 0:40 – 1:01 · the interview, on her phone
export const Interview: React.FC = () => {
  const { at } = useT(40.6);
  return (
    <AbsoluteFill style={{ fontFamily: SANS }}>
      <div style={{ position: "absolute", left: 190, top: 150, width: 860 }}>
        <Headline text="Tahmina maps her job *in her own words.*" at={at(40.9)} size={68} width={860} stagger={2} />
        <div style={{ display: "flex", flexDirection: "column", gap: 34, marginTop: 64 }}>
          <Note icon="globe" at={at(46.2)}>Bangla, English or both, the way she really talks</Note>
          <Note icon="message" at={at(49.3)}>Shetu asks one question at a time</Note>
          <Note icon="list" at={at(52.7)}>Five duties found that are missing from her job description</Note>
          <Note icon="quote" at={at(57.4)}>Each duty keeps her exact words as evidence</Note>
        </div>
      </div>
      <Phone x={1230} y={70} h={930} src="m-interview" enterAt={at(40.6)}
        scroll={[{ t: 0, y: 1420 }, { t: at(45.6), y: 1900 }, { t: at(49.6), y: 2700 }, { t: at(52.6), y: 3980 }, { t: at(57.2), y: 4380 }]} />
    </AbsoluteFill>
  );
};

// 1:01 – 1:35 · the cover plan: AI proposal, three rules fail, the fix, approval
export const Cover: React.FC = () => {
  const { at } = useT(61.2);
  const b1 = (n: string) => box("cov1", n);
  const b2 = (n: string) => box("cov2", n);
  const b3 = (n: string) => box("cov3", n);
  return (
    <AbsoluteFill>
      <Window {...WIN} enterAt={0}
        shots={[{ src: "cov1", at: 0 }, { src: "cov2", at: at(88.4) }, { src: "cov3", at: at(93.0) }]}
        cam={[
          { t: 0, fit: "top" },
          { t: at(62.2), fit: b1("table"), pad: 20 },
          { t: at(68.4), fit: "top" },
          { t: at(70.5), fit: union(b1("arif"), b1("c2")), pad: 30 },
          { t: at(74.8), fit: union(b1("signRow"), b1("c3")), pad: 30 },
          { t: at(77.9), fit: union(b1("c3"), b1("c6")), pad: 60 },
          { t: at(84.3), fit: union(b1("c6"), b1("approve")), pad: 90 },
          { t: at(87.8), fit: union(b2("signRow"), b2("table")), pad: 10 },
          { t: at(91.2), fit: b2("rules"), pad: 30 },
          { t: at(92.9), fit: union(b3("c6"), b3("approve")), pad: 120 },
        ]}
        rings={[
          { b: b1("whyCol"), from: at(65.2), to: at(68.3), label: "The AI proposes an owner and says why" },
          { b: b1("rules"), from: at(68.6), to: at(70.4), label: "Rules decide", side: "left" },
          { b: b1("arif"), from: at(70.8), to: at(74.6), label: "Arif needs 5 h a week. He has 4.", side: "top", dim: false },
          { b: b1("c2"), from: at(71.2), to: at(74.6), dim: false },
          { b: b1("signRow"), from: at(75.0), to: at(77.8), label: "Signs up to 10 lakh. Arif's limit is 5 lakh.", side: "top", dim: false },
          { b: b1("c3"), from: at(75.4), to: at(77.8), dim: false },
          { b: b1("c6"), from: at(78.2), to: at(84.2), label: "He prepares these files himself", side: "left" },
          { b: b1("approve"), from: at(84.7), to: at(87.7), label: "Locked until every rule passes", side: "left" },
          { b: b2("signRow"), from: at(88.6), to: at(91.1), label: "Moved to Rumana, limit 10 lakh", side: "top" },
          { b: b2("rulesHead"), from: at(91.6), to: at(92.8), label: "All passing", side: "left" },
          { b: b3("approve"), from: at(93.4), to: at(95.4), label: "Approved by the manager", side: "left" },
        ]}
      />
    </AbsoluteFill>
  );
};

// 1:35 – 1:47 · during leave: ask the handover
export const During: React.FC = () => {
  const { at } = useT(95.1);
  return (
    <AbsoluteFill>
      <Window {...WIN}
        shots={[{ src: "dur1", at: 0 }, { src: "dur2", at: at(103.6) }]}
        cam={[{ t: 0, fit: "top" }, { t: at(96.2), fit: box("dur1", "ask"), pad: 40 }, { t: at(101.2), fit: box("dur1", "answer"), pad: 70 }, { t: at(103.7), fit: box("dur2", "ask"), pad: 50 }]}
        rings={[
          { b: box("dur1", "q1"), from: at(97.2), to: at(100.6), label: "A colleague asks the handover, not Tahmina", side: "top" },
          { b: box("dur1", "sources"), from: at(101.6), to: at(103.5), label: "Every answer shows its source", side: "top" },
          { b: box("dur2", "answer"), from: at(104.3), to: at(107.3), label: "Not in the handover, so Shetu says so", side: "top" },
        ]}
      />
    </AbsoluteFill>
  );
};

// 2:10 – 2:15 · the return guard
export const Return: React.FC = () => {
  const { at } = useT(130.3);
  return (
    <AbsoluteFill>
      <Window {...WIN} shots={[{ src: "ret2", at: 0 }]}
        cam={[{ t: 0, fit: "top" }, { t: at(130.5), fit: box("ret2", "guard"), pad: 130, d: 30 }]}
        rings={[{ b: box("ret2", "guard"), from: at(131.3), to: at(134.9), label: "Nothing moves for good without her agreement", side: "top" }]}
      />
    </AbsoluteFill>
  );
};
