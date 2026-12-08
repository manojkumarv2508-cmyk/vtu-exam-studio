"use client";

import React from "react";
import { DiagramId } from "@/types/study";

interface Props {
  diagramId: DiagramId;
}

const BOX = "fill-white dark:fill-black stroke-neutral-900 dark:stroke-neutral-200";
const BOX_ALT = "fill-neutral-100 dark:fill-neutral-950 stroke-neutral-900 dark:stroke-neutral-400";
const BOX_INV = "fill-neutral-950 dark:fill-white stroke-neutral-950 dark:stroke-white";
const TXT = "fill-neutral-950 dark:fill-neutral-100";
const TXT_INV = "fill-white dark:fill-black";
const TXT_MUTED = "fill-neutral-500 dark:fill-neutral-400";
const LINE = "stroke-neutral-600 dark:stroke-neutral-400";

export function DiagramRenderer({ diagramId }: Props) {
  const frameCls =
    "w-full h-auto rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-black p-4";

  switch (diagramId) {
    case "ml-vs-dl":
      return (
        <svg viewBox="0 0 640 210" className={frameCls}>
          <text x="16" y="22" className={`${TXT_MUTED} text-[10px] font-mono font-bold tracking-widest`}>
            01. CONVENTIONAL (SHALLOW) ML
          </text>
          <rect x="16" y="32" width="110" height="44" rx="6" className={BOX} strokeWidth="1.2" />
          <text x="71" y="58" textAnchor="middle" className={`${TXT} text-[12px] font-medium`}>Raw Input</text>
          <line x1="126" y1="54" x2="164" y2="54" className={LINE} strokeWidth="1.2" />
          <rect x="166" y="32" width="150" height="44" rx="6" className={BOX_ALT} strokeWidth="1.2" strokeDasharray="4 3" />
          <text x="241" y="51" textAnchor="middle" className={`${TXT} text-[11px] font-semibold`}>Manual Feature</text>
          <text x="241" y="66" textAnchor="middle" className={`${TXT_MUTED} text-[10px]`}>Extraction (Human)</text>
          <line x1="316" y1="54" x2="354" y2="54" className={LINE} strokeWidth="1.2" />
          <rect x="356" y="32" width="130" height="44" rx="6" className={BOX} strokeWidth="1.2" />
          <text x="421" y="58" textAnchor="middle" className={`${TXT} text-[12px] font-medium`}>Classifier (SVM)</text>
          <line x1="486" y1="54" x2="524" y2="54" className={LINE} strokeWidth="1.2" />
          <rect x="526" y="32" width="96" height="44" rx="6" className={BOX_INV} strokeWidth="1.2" />
          <text x="574" y="58" textAnchor="middle" className={`${TXT_INV} text-[12px] font-semibold`}>Output</text>

          <text x="16" y="114" className={`${TXT} text-[10px] font-mono font-bold tracking-widest`}>
            02. DEEP LEARNING (REPRESENTATION LEARNING)
          </text>
          <rect x="16" y="124" width="100" height="52" rx="6" className={BOX} strokeWidth="1.2" />
          <text x="66" y="154" textAnchor="middle" className={`${TXT} text-[12px] font-medium`}>Raw Input</text>
          <line x1="116" y1="150" x2="146" y2="150" className={LINE} strokeWidth="1.2" />
          <rect x="146" y="124" width="112" height="52" rx="6" className={BOX_ALT} strokeWidth="1.2" />
          <text x="202" y="147" textAnchor="middle" className={`${TXT} text-[11px] font-semibold`}>Layer 1: Edges</text>
          <text x="202" y="162" textAnchor="middle" className={`${TXT_MUTED} text-[10px]`}>Low-level</text>
          <line x1="258" y1="150" x2="284" y2="150" className={LINE} strokeWidth="1.2" />
          <rect x="284" y="124" width="116" height="52" rx="6" className={BOX_ALT} strokeWidth="1.2" />
          <text x="342" y="147" textAnchor="middle" className={`${TXT} text-[11px] font-semibold`}>Layer 2..N: Parts</text>
          <text x="342" y="162" textAnchor="middle" className={`${TXT_MUTED} text-[10px]`}>Hierarchical</text>
          <line x1="400" y1="150" x2="426" y2="150" className={LINE} strokeWidth="1.2" />
          <rect x="426" y="124" width="90" height="52" rx="6" className={BOX} strokeWidth="1.2" />
          <text x="471" y="154" textAnchor="middle" className={`${TXT} text-[11px] font-medium`}>Softmax</text>
          <line x1="516" y1="150" x2="540" y2="150" className={LINE} strokeWidth="1.2" />
          <rect x="540" y="124" width="82" height="52" rx="6" className={BOX_INV} strokeWidth="1.2" />
          <text x="581" y="154" textAnchor="middle" className={`${TXT_INV} text-[12px] font-semibold`}>Output</text>
        </svg>
      );

    case "surrogate-early-stop":
      return (
        <svg viewBox="0 0 600 190" className={frameCls}>
          <line x1="60" y1="20" x2="60" y2="155" className={LINE} strokeWidth="1.2" />
          <line x1="60" y1="155" x2="550" y2="155" className={LINE} strokeWidth="1.2" />
          <text x="20" y="90" transform="rotate(-90 20 90)" className={`${TXT_MUTED} text-[11px] font-mono`}>Error / Loss</text>
          <text x="290" y="178" className={`${TXT_MUTED} text-[11px] font-mono`}>Training Epochs →</text>
          <path d="M75 40 Q 210 130, 520 145" fill="none" className="stroke-neutral-950 dark:stroke-white" strokeWidth="2" />
          <text x="425" y="134" className={`${TXT} text-[11px] font-mono font-semibold`}>Training Loss</text>
          <path d="M75 46 Q 215 118, 315 88 T 520 42" fill="none" className="stroke-neutral-500" strokeWidth="1.8" strokeDasharray="6 3" />
          <text x="415" y="36" className={`${TXT_MUTED} text-[11px] font-mono font-semibold`}>Validation Loss</text>
          <line x1="265" y1="25" x2="265" y2="155" strokeDasharray="3 3" className={LINE} strokeWidth="1.2" />
          <circle cx="265" cy="96" r="5" className="fill-neutral-950 dark:fill-white" />
          <text x="275" y="42" className={`${TXT} text-[11px] font-mono font-bold`}>Early Stopping (θ*)</text>
          <text x="275" y="56" className={`${TXT_MUTED} text-[10px]`}>Overfitting region →</text>
        </svg>
      );

    case "gd-variants":
      return (
        <svg viewBox="0 0 600 165" className={frameCls}>
          {[
            { x: 20, title: "Batch GD (b = m)", desc: "Smooth direct path", path: "M40 120 L85 95 L130 75 L165 62", dash: "" },
            { x: 210, title: "Stochastic GD (b = 1)", desc: "High-variance zig-zag", path: "M225 125 L245 75 L268 115 L292 60 L315 95 L345 62", dash: "4 2" },
            { x: 400, title: "Mini-Batch (32..256)", desc: "Fast + low noise", path: "M415 120 L450 100 L478 88 L512 72 L545 62", dash: "" },
          ].map((item, i) => (
            <g key={i}>
              <rect x={item.x} y="16" width="175" height="135" rx="6" className={BOX} strokeWidth="1.2" />
              <text x={item.x + 12} y="36" className={`${TXT} text-[11px] font-mono font-bold`}>{item.title}</text>
              <ellipse cx={item.x + 135} cy="62" rx="28" ry="18" fill="none" className="stroke-neutral-300 dark:stroke-neutral-700" />
              <circle cx={item.x + 145} cy="62" r="4" className="fill-neutral-950 dark:fill-white" />
              <path d={item.path} fill="none" className="stroke-neutral-950 dark:stroke-white" strokeWidth="1.8" strokeDasharray={item.dash} />
              <text x={item.x + 12} y="140" className={`${TXT_MUTED} text-[10px]`}>{item.desc}</text>
            </g>
          ))}
        </svg>
      );

    case "cnn-stack":
      return (
        <svg viewBox="0 0 640 160" className={frameCls}>
          {[
            { x: 14, w: 72, h: 90, label: "Input", sub: "32×32×3", inv: false },
            { x: 106, w: 84, h: 80, label: "Conv + ReLU", sub: "Filters K×K", inv: false },
            { x: 210, w: 78, h: 66, label: "MaxPool", sub: "2×2 Stride 2", inv: false },
            { x: 308, w: 84, h: 56, label: "Conv + ReLU", sub: "Deep Features", inv: false },
            { x: 412, w: 70, h: 46, label: "Flatten", sub: "1D Vector", inv: false },
            { x: 502, w: 54, h: 74, label: "FC", sub: "Dense", inv: false },
            { x: 572, w: 56, h: 60, label: "Softmax", sub: "Classes", inv: true },
          ].map((b, i) => (
            <g key={i}>
              <rect x={b.x} y={80 - b.h / 2} width={b.w} height={b.h} rx="6" className={b.inv ? BOX_INV : BOX} strokeWidth="1.2" />
              <text x={b.x + b.w / 2} y={77} textAnchor="middle" className={`${b.inv ? TXT_INV : TXT} text-[11px] font-semibold`}>{b.label}</text>
              <text x={b.x + b.w / 2} y={92} textAnchor="middle" className={`${b.inv ? TXT_INV : TXT_MUTED} text-[9px] font-mono`}>{b.sub}</text>
            </g>
          ))}
        </svg>
      );

    case "conv-operation":
      return (
        <svg viewBox="0 0 600 170" className={frameCls}>
          <text x="20" y="22" className={`${TXT_MUTED} text-[11px] font-mono font-bold`}>INPUT (4×4)</text>
          <rect x="20" y="30" width="120" height="120" className={BOX} strokeWidth="1.2" />
          <rect x="20" y="30" width="90" height="90" className={BOX_ALT} strokeWidth="1.8" />
          <text x="65" y="78" textAnchor="middle" className={`${TXT} text-[11px] font-mono font-bold`}>3×3 Patch</text>
          <text x="165" y="94" className={`${TXT} text-[18px] font-bold`}>*</text>
          <text x="200" y="22" className={`${TXT_MUTED} text-[11px] font-mono font-bold`}>KERNEL (3×3)</text>
          <rect x="200" y="42" width="90" height="90" className={BOX} strokeWidth="1.2" />
          <text x="245" y="85" textAnchor="middle" className={`${TXT} text-[11px] font-mono`}>Σ I·K + b</text>
          <text x="316" y="94" className={`${TXT} text-[18px] font-bold`}>=</text>
          <text x="350" y="22" className={`${TXT_MUTED} text-[11px] font-mono font-bold`}>OUTPUT (2×2)</text>
          <rect x="350" y="52" width="76" height="76" className={BOX_INV} strokeWidth="1.2" />
          <text x="370" y="80" className={`${TXT_INV} text-[12px] font-mono font-bold`}>5   6</text>
          <text x="370" y="108" className={`${TXT_INV} text-[12px] font-mono font-bold`}>5   7</text>
          <text x="455" y="78" className={`${TXT} text-[11px] font-mono font-bold`}>O = ⌊(W−F+2P)/S⌋+1</text>
          <text x="455" y="98" className={`${TXT_MUTED} text-[10px] font-mono`}>= (4−3+0)/1 + 1 = 2</text>
        </svg>
      );

    case "activations":
      return (
        <svg viewBox="0 0 600 155" className={frameCls}>
          {[
            { x: 16, name: "ReLU: max(0,x)", d: "M36 105 L86 105 L130 45" },
            { x: 160, name: "Sigmoid: (0,1)", d: "M176 115 Q 210 112, 230 80 T 284 45" },
            { x: 304, name: "Tanh: (-1,1)", d: "M320 120 Q 355 118, 374 80 T 428 40" },
            { x: 448, name: "Softmax: Σp=1", d: "" },
          ].map((a, idx) => (
            <g key={idx}>
              <rect x={a.x} y="14" width="136" height="126" rx="6" className={BOX} strokeWidth="1.2" />
              <text x={a.x + 10} y="32" className={`${TXT} text-[10.5px] font-mono font-bold`}>{a.name}</text>
              {idx < 3 ? (
                <>
                  <line x1={a.x + 16} y1="82" x2={a.x + 120} y2="82" className="stroke-neutral-300 dark:stroke-neutral-800" />
                  <line x1={a.x + 68} y1="38" x2={a.x + 68} y2="128" className="stroke-neutral-300 dark:stroke-neutral-800" />
                  <path d={a.d} fill="none" className="stroke-neutral-950 dark:stroke-white" strokeWidth="2" />
                </>
              ) : (
                <>
                  <rect x={a.x + 22} y="64" width="18" height="60" className="fill-neutral-400 dark:fill-neutral-600" />
                  <rect x={a.x + 50} y="44" width="18" height="80" className="fill-neutral-950 dark:fill-white" />
                  <rect x={a.x + 78} y="92" width="18" height="32" className="fill-neutral-300 dark:fill-neutral-700" />
                  <text x={a.x + 68} y="135" textAnchor="middle" className={`${TXT_MUTED} text-[9px] font-mono`}>Σ = 1.0</text>
                </>
              )}
            </g>
          ))}
        </svg>
      );

    case "lenet5":
      return (
        <svg viewBox="0 0 640 155" className={frameCls}>
          {[
            { x: 10, t: "Input", s: "32×32×1", inv: false },
            { x: 90, t: "C1 (6×5×5)", s: "28×28×6", inv: false },
            { x: 178, t: "S2 Pool", s: "14×14×6", inv: false },
            { x: 262, t: "C3 (16×5×5)", s: "10×10×16", inv: false },
            { x: 354, t: "S4 Pool", s: "5×5×16", inv: false },
            { x: 434, t: "C5 (120)", s: "1×1×120", inv: false },
            { x: 514, t: "F6 (84)", s: "Dense 84", inv: false },
            { x: 580, t: "Out", s: "10", inv: true },
          ].map((b, i) => (
            <g key={i}>
              <rect x={b.x} y="42" width={i === 7 ? 48 : 72} height="64" rx="6" className={b.inv ? BOX_INV : BOX} strokeWidth="1.2" />
              <text x={b.x + (i === 7 ? 24 : 36)} y="68" textAnchor="middle" className={`${b.inv ? TXT_INV : TXT} text-[10px] font-semibold`}>{b.t}</text>
              <text x={b.x + (i === 7 ? 24 : 36)} y="86" textAnchor="middle" className={`${b.inv ? TXT_INV : TXT_MUTED} text-[9.5px] font-mono`}>{b.s}</text>
            </g>
          ))}
        </svg>
      );

    case "alexnet":
      return (
        <svg viewBox="0 0 640 165" className={frameCls}>
          <text x="16" y="22" className={`${TXT_MUTED} text-[10.5px] font-mono font-bold`}>
            ALEXNET (8 LEARNED LAYERS: 5 CONV + 3 FC · RELU + DROPOUT 0.5)
          </text>
          {[
            { x: 16, w: 68, t: "Input", s: "224×224×3", inv: false },
            { x: 96, w: 80, t: "Conv1 (11×11)", s: "55×55×96", inv: false },
            { x: 188, w: 80, t: "Conv2 (5×5)", s: "27×27×256", inv: false },
            { x: 280, w: 94, t: "Conv3–5 (3×3)", s: "384→384→256", inv: false },
            { x: 386, w: 72, t: "FC6 + Drop", s: "4096", inv: false },
            { x: 470, w: 72, t: "FC7 + Drop", s: "4096", inv: false },
            { x: 554, w: 70, t: "Softmax", s: "1000", inv: true },
          ].map((b, i) => (
            <g key={i}>
              <rect x={b.x} y="44" width={b.w} height="78" rx="6" className={b.inv ? BOX_INV : BOX} strokeWidth="1.2" />
              <text x={b.x + b.w / 2} y="76" textAnchor="middle" className={`${b.inv ? TXT_INV : TXT} text-[10px] font-semibold`}>{b.t}</text>
              <text x={b.x + b.w / 2} y="96" textAnchor="middle" className={`${b.inv ? TXT_INV : TXT_MUTED} text-[9px] font-mono`}>{b.s}</text>
            </g>
          ))}
        </svg>
      );

    case "googlenet-inception":
      return (
        <svg viewBox="0 0 600 175" className={frameCls}>
          <rect x="220" y="130" width="160" height="30" rx="6" className={BOX_ALT} strokeWidth="1.2" />
          <text x="300" y="149" textAnchor="middle" className={`${TXT} text-[11px] font-semibold`}>Previous Layer Input</text>
          {[
            { x: 30, t1: "1×1 Conv", t2: "" },
            { x: 170, t1: "1×1 Bottleneck", t2: "→ 3×3 Conv" },
            { x: 320, t1: "1×1 Bottleneck", t2: "→ 5×5 Conv" },
            { x: 465, t1: "3×3 MaxPool", t2: "→ 1×1 Conv" },
          ].map((b, i) => (
            <g key={i}>
              <rect x={b.x} y="60" width="115" height="44" rx="6" className={BOX} strokeWidth="1.2" />
              <text x={b.x + 57} y={b.t2 ? 78 : 86} textAnchor="middle" className={`${TXT} text-[10px] font-semibold`}>{b.t1}</text>
              {b.t2 && <text x={b.x + 57} y="93" textAnchor="middle" className={`${TXT_MUTED} text-[10px]`}>{b.t2}</text>}
            </g>
          ))}
          <rect x="190" y="12" width="220" height="30" rx="6" className={BOX_INV} strokeWidth="1.2" />
          <text x="300" y="31" textAnchor="middle" className={`${TXT_INV} text-[11px] font-semibold`}>Depth Concatenation Output</text>
        </svg>
      );

    case "rnn-unfold":
      return (
        <svg viewBox="0 0 600 175" className={frameCls}>
          <rect x="24" y="68" width="76" height="44" rx="6" className={BOX_ALT} strokeWidth="1.2" />
          <text x="62" y="94" textAnchor="middle" className={`${TXT} text-[12px] font-mono font-bold`}>h (Folded)</text>
          <path d="M62 68 C 40 35, 84 35, 62 68" fill="none" className={LINE} strokeWidth="1.2" />
          <text x="128" y="94" className={`${TXT} text-[16px] font-bold`}>⇒</text>
          {["t−1", "t", "t+1"].map((lbl, i) => {
            const cx = 205 + i * 135;
            return (
              <g key={lbl}>
                <rect x={cx - 32} y="68" width="64" height="44" rx="6" className={BOX} strokeWidth="1.2" />
                <text x={cx} y="94" textAnchor="middle" className={`${TXT} text-[12px] font-mono font-bold`}>h^({lbl})</text>
                <line x1={cx} y1="145" x2={cx} y2="114" className={LINE} strokeWidth="1.2" />
                <text x={cx} y="160" textAnchor="middle" className={`${TXT_MUTED} text-[11px] font-mono`}>x^({lbl}) [U]</text>
                <line x1={cx} y1="68" x2={cx} y2="36" className={LINE} strokeWidth="1.2" />
                <text x={cx} y="25" textAnchor="middle" className={`${TXT} text-[11px] font-mono font-semibold`}>o^({lbl}) [V]</text>
                {i < 2 && (
                  <>
                    <line x1={cx + 32} y1="90" x2={cx + 102} y2="90" className={LINE} strokeWidth="1.5" />
                    <text x={cx + 67} y="82" textAnchor="middle" className={`${TXT} text-[10px] font-mono font-bold`}>W</text>
                  </>
                )}
              </g>
            );
          })}
        </svg>
      );

    case "lstm-gru":
      return (
        <svg viewBox="0 0 600 185" className={frameCls}>
          <rect x="40" y="20" width="520" height="145" rx="8" className={BOX} strokeWidth="1.2" />
          <line x1="20" y1="48" x2="580" y2="48" className="stroke-neutral-950 dark:stroke-white" strokeWidth="2.5" />
          <text x="300" y="39" textAnchor="middle" className={`${TXT} text-[11px] font-mono font-bold`}>
            Cell State Highway: C_t = f_t ⊙ C_{"{t-1}"} + i_t ⊙ C̃_t
          </text>
          {[
            { x: 85, title: "Forget Gate (f_t)", formula: "σ(W_f[h,x])", inv: false },
            { x: 235, title: "Input Gate (i_t, C̃_t)", formula: "σ · tanh", inv: false },
            { x: 395, title: "Output Gate (o_t)", formula: "o_t ⊙ tanh(C_t)", inv: true },
          ].map((g, i) => (
            <g key={i}>
              <rect x={g.x} y="82" width="130" height="58" rx="6" className={g.inv ? BOX_INV : BOX_ALT} strokeWidth="1.2" />
              <text x={g.x + 65} y="106" textAnchor="middle" className={`${g.inv ? TXT_INV : TXT} text-[11px] font-semibold`}>{g.title}</text>
              <text x={g.x + 65} y="124" textAnchor="middle" className={`${g.inv ? TXT_INV : TXT_MUTED} text-[10px] font-mono`}>{g.formula}</text>
            </g>
          ))}
        </svg>
      );

    case "brnn":
      return (
        <svg viewBox="0 0 600 175" className={frameCls}>
          {["1", "2", "3"].map((t, i) => {
            const x = 140 + i * 160;
            return (
              <g key={t}>
                <text x={x} y="160" textAnchor="middle" className={`${TXT_MUTED} text-[11px] font-mono`}>x^({t})</text>
                <rect x={x - 28} y="105" width="56" height="32" rx="6" className={BOX} strokeWidth="1.2" />
                <text x={x} y="125" textAnchor="middle" className={`${TXT} text-[10px] font-mono font-bold`}>h^({t}) →</text>
                <rect x={x - 28} y="60" width="56" height="32" rx="6" className={BOX_ALT} strokeWidth="1.2" strokeDasharray="3 2" />
                <text x={x} y="80" textAnchor="middle" className={`${TXT} text-[10px] font-mono font-bold`}>← g^({t})</text>
                <rect x={x - 28} y="16" width="56" height="28" rx="6" className={BOX_INV} strokeWidth="1.2" />
                <text x={x} y="34" textAnchor="middle" className={`${TXT_INV} text-[10px] font-mono font-bold`}>ŷ^({t})</text>
              </g>
            );
          })}
          <line x1="168" y1="121" x2="272" y2="121" className={LINE} strokeWidth="1.5" />
          <line x1="328" y1="121" x2="432" y2="121" className={LINE} strokeWidth="1.5" />
          <line x1="432" y1="76" x2="328" y2="76" className={LINE} strokeWidth="1.5" strokeDasharray="4 3" />
          <line x1="272" y1="76" x2="168" y2="76" className={LINE} strokeWidth="1.5" strokeDasharray="4 3" />
        </svg>
      );

    case "teacher-forcing":
      return (
        <svg viewBox="0 0 600 155" className={frameCls}>
          <rect x="20" y="20" width="265" height="115" rx="6" className={BOX} strokeWidth="1.2" />
          <text x="152" y="42" textAnchor="middle" className={`${TXT} text-[11px] font-mono font-bold`}>TRAIN TIME (TEACHER FORCING)</text>
          <text x="152" y="75" textAnchor="middle" className={`${TXT} text-[11px] font-mono`}>Ground Truth y^(t) ──▶ h^(t+1) ──▶ o^(t+1)</text>
          <text x="152" y="105" textAnchor="middle" className={`${TXT_MUTED} text-[10px]`}>Loss compares o^(t) vs true y^(t)</text>

          <rect x="315" y="20" width="265" height="115" rx="6" className={BOX_ALT} strokeWidth="1.2" strokeDasharray="4 3" />
          <text x="447" y="42" textAnchor="middle" className={`${TXT} text-[11px] font-mono font-bold`}>TEST TIME (FREE RUNNING)</text>
          <text x="447" y="75" textAnchor="middle" className={`${TXT} text-[11px] font-mono`}>Model Output ŷ^(t) ──▶ h^(t+1) ──▶ ŷ^(t+1)</text>
          <text x="447" y="105" textAnchor="middle" className={`${TXT_MUTED} text-[10px]`}>Own prediction fed back</text>
        </svg>
      );

    case "rl-loop":
      return (
        <svg viewBox="0 0 600 170" className={frameCls}>
          <rect x="60" y="55" width="140" height="60" rx="6" className={BOX_INV} strokeWidth="1.2" />
          <text x="130" y="82" textAnchor="middle" className={`${TXT_INV} text-[13px] font-bold`}>AGENT</text>
          <text x="130" y="100" textAnchor="middle" className={`${TXT_INV} text-[10px] opacity-80`}>(Mouse / Policy π)</text>

          <rect x="400" y="55" width="140" height="60" rx="6" className={BOX} strokeWidth="1.2" />
          <text x="470" y="82" textAnchor="middle" className={`${TXT} text-[13px] font-bold`}>ENVIRONMENT</text>
          <text x="470" y="100" textAnchor="middle" className={`${TXT_MUTED} text-[10px]`}>(Maze / Game)</text>

          <line x1="200" y1="72" x2="398" y2="72" className={LINE} strokeWidth="1.5" />
          <text x="298" y="60" textAnchor="middle" className={`${TXT} text-[11px] font-mono font-bold`}>Action a_t (Move)</text>

          <line x1="400" y1="104" x2="202" y2="104" className={LINE} strokeWidth="1.5" strokeDasharray="4 3" />
          <text x="298" y="128" textAnchor="middle" className={`${TXT_MUTED} text-[11px] font-mono`}>State s_{"{t+1}"} + Reward r_t (+Cheese / −Trap)</text>
        </svg>
      );

    case "bandits-ucb":
      return (
        <svg viewBox="0 0 600 150" className={frameCls}>
          {[
            { x: 20, t: "Naive Strategy", s: "Explore N → Exploit best", inv: false },
            { x: 210, t: "ε-Greedy", s: "(1−ε) Best Q_i | ε Random", inv: false },
            { x: 400, t: "Upper Bound (UCB)", s: "Pick max(Q_i + C_i)", inv: true },
          ].map((b, i) => (
            <g key={i}>
              <rect x={b.x} y="24" width="175" height="96" rx="6" className={b.inv ? BOX_INV : BOX} strokeWidth="1.2" />
              <text x={b.x + 87} y="56" textAnchor="middle" className={`${b.inv ? TXT_INV : TXT} text-[12px] font-bold`}>{b.t}</text>
              <text x={b.x + 87} y="82" textAnchor="middle" className={`${b.inv ? TXT_INV : TXT_MUTED} text-[10px] font-mono`}>{b.s}</text>
            </g>
          ))}
        </svg>
      );

    default:
      return null;
  }
}
