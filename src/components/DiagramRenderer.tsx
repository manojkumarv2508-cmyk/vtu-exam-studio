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


    case "comp-graph":
      return (
        <svg viewBox="0 0 640 165" className={frameCls}>
          <text x="16" y="22" className={`${TXT_MUTED} text-[10px] font-mono font-bold`}>
            COMPUTATIONAL GRAPH (DAG): z = x·w + b,  ŷ = σ(z),  L = (y − ŷ)²
          </text>
          <rect x="16" y="40" width="44" height="32" rx="6" className={BOX} strokeWidth="1.2" />
          <text x="38" y="60" textAnchor="middle" className={`${TXT} text-[11px] font-mono font-bold`}>x</text>
          <rect x="16" y="96" width="44" height="32" rx="6" className={BOX} strokeWidth="1.2" />
          <text x="38" y="116" textAnchor="middle" className={`${TXT} text-[11px] font-mono font-bold`}>w</text>
          <line x1="60" y1="56" x2="96" y2="76" className={LINE} strokeWidth="1.2" />
          <line x1="60" y1="112" x2="96" y2="90" className={LINE} strokeWidth="1.2" />
          <rect x="96" y="64" width="52" height="38" rx="6" className={BOX_ALT} strokeWidth="1.2" />
          <text x="122" y="87" textAnchor="middle" className={`${TXT} text-[12px] font-mono font-bold`}>×</text>
          <line x1="148" y1="83" x2="188" y2="83" className={LINE} strokeWidth="1.2" />
          <rect x="96" y="116" width="52" height="32" rx="6" className={BOX} strokeWidth="1.2" />
          <text x="122" y="136" textAnchor="middle" className={`${TXT} text-[11px] font-mono font-bold`}>b</text>
          <line x1="148" y1="132" x2="188" y2="94" className={LINE} strokeWidth="1.2" />
          <rect x="188" y="64" width="52" height="38" rx="6" className={BOX_ALT} strokeWidth="1.2" />
          <text x="214" y="87" textAnchor="middle" className={`${TXT} text-[12px] font-mono font-bold`}>+</text>
          <line x1="240" y1="83" x2="280" y2="83" className={LINE} strokeWidth="1.2" />
          <text x="260" y="74" textAnchor="middle" className={`${TXT_MUTED} text-[10px] font-mono`}>z</text>
          <rect x="280" y="64" width="66" height="38" rx="6" className={BOX} strokeWidth="1.2" />
          <text x="313" y="87" textAnchor="middle" className={`${TXT} text-[11px] font-mono font-bold`}>σ(z)</text>
          <line x1="346" y1="83" x2="394" y2="83" className={LINE} strokeWidth="1.2" />
          <text x="370" y="74" textAnchor="middle" className={`${TXT_MUTED} text-[10px] font-mono`}>ŷ</text>
          <rect x="394" y="116" width="52" height="32" rx="6" className={BOX} strokeWidth="1.2" />
          <text x="420" y="136" textAnchor="middle" className={`${TXT} text-[11px] font-mono font-bold`}>y</text>
          <line x1="420" y1="116" x2="420" y2="102" className={LINE} strokeWidth="1.2" />
          <rect x="394" y="64" width="76" height="38" rx="6" className={BOX_ALT} strokeWidth="1.2" />
          <text x="432" y="87" textAnchor="middle" className={`${TXT} text-[11px] font-mono font-bold`}>Loss L</text>
          <line x1="470" y1="83" x2="516" y2="83" className={LINE} strokeWidth="1.2" />
          <rect x="516" y="64" width="104" height="38" rx="6" className={BOX_INV} strokeWidth="1.2" />
          <text x="568" y="87" textAnchor="middle" className={`${TXT_INV} text-[11px] font-mono font-bold`}>Backprop ∂L/∂w</text>
        </svg>
      );

    case "pooling-2x2":
      return (
        <svg viewBox="0 0 600 165" className={frameCls}>
          <text x="20" y="22" className={`${TXT_MUTED} text-[10.5px] font-mono font-bold`}>INPUT FEATURE MAP (4×4)</text>
          <rect x="20" y="34" width="130" height="112" rx="6" className={BOX} strokeWidth="1.2" />
          <text x="85" y="60" textAnchor="middle" className={`${TXT} text-[12px] font-mono`}>1   3  |  2   1</text>
          <text x="85" y="82" textAnchor="middle" className={`${TXT} text-[12px] font-mono`}>5   6  |  1   2</text>
          <line x1="28" y1="90" x2="142" y2="90" className={LINE} strokeDasharray="3 2" />
          <text x="85" y="108" textAnchor="middle" className={`${TXT} text-[12px] font-mono`}>7   2  |  4   8</text>
          <text x="85" y="130" textAnchor="middle" className={`${TXT} text-[12px] font-mono`}>1   0  |  9   3</text>

          <text x="172" y="94" className={`${TXT} text-[15px] font-bold`}>⇒</text>

          <text x="215" y="22" className={`${TXT_MUTED} text-[10.5px] font-mono font-bold`}>MAX POOL (2×2, S=2)</text>
          <rect x="215" y="42" width="140" height="92" rx="6" className={BOX_INV} strokeWidth="1.2" />
          <text x="285" y="78" textAnchor="middle" className={`${TXT_INV} text-[14px] font-mono font-bold`}>6      2</text>
          <text x="285" y="110" textAnchor="middle" className={`${TXT_INV} text-[14px] font-mono font-bold`}>7      9</text>

          <text x="390" y="22" className={`${TXT_MUTED} text-[10.5px] font-mono font-bold`}>AVG POOL (EXACT)</text>
          <rect x="390" y="42" width="185" height="92" rx="6" className={BOX_ALT} strokeWidth="1.2" />
          <text x="482" y="78" textAnchor="middle" className={`${TXT} text-[13px] font-mono font-bold`}>3.75     1.50</text>
          <text x="482" y="110" textAnchor="middle" className={`${TXT} text-[13px] font-mono font-bold`}>2.50     6.00</text>
        </svg>
      );

    case "stride-padding":
      return (
        <svg viewBox="0 0 620 165" className={frameCls}>
          <rect x="16" y="20" width="275" height="125" rx="6" className={BOX} strokeWidth="1.2" />
          <text x="30" y="42" className={`${TXT} text-[11px] font-mono font-bold`}>STRIDE S = 1 vs S = 2 (7×7, F=3)</text>
          <text x="30" y="70" className={`${TXT} text-[11px] font-mono`}>S=1: [###].... → [###]... → O = 5×5</text>
          <text x="30" y="96" className={`${TXT} text-[11px] font-mono`}>S=2: [###].... → ..[###].. → O = 3×3</text>
          <text x="30" y="126" className={`${TXT_MUTED} text-[10px] font-mono`}>O = ⌊(W − F + 2P) / S⌋ + 1</text>

          <rect x="315" y="20" width="285" height="125" rx="6" className={BOX_ALT} strokeWidth="1.2" />
          <text x="330" y="42" className={`${TXT} text-[11px] font-mono font-bold`}>ZERO PADDING (P = 1 ON 5×5 → 7×7)</text>
          <text x="330" y="70" className={`${TXT_MUTED} text-[10.5px] font-mono`}>0  0  0  0  0  0  0</text>
          <text x="330" y="88" className={`${TXT} text-[10.5px] font-mono`}>0  x  x  x  x  x  0   Same: P=(F−1)/2</text>
          <text x="330" y="106" className={`${TXT} text-[10.5px] font-mono`}>0  x  x  x  x  x  0   Valid: P=0</text>
          <text x="330" y="124" className={`${TXT_MUTED} text-[10.5px] font-mono`}>0  0  0  0  0  0  0</text>
        </svg>
      );

    case "dropout-net":
      return (
        <svg viewBox="0 0 600 165" className={frameCls}>
          <rect x="20" y="18" width="250" height="128" rx="6" className={BOX} strokeWidth="1.2" />
          <text x="145" y="38" textAnchor="middle" className={`${TXT} text-[11px] font-mono font-bold`}>STANDARD NETWORK (TEST × (1−p))</text>
          {[0, 1, 2].map((r) =>
            [0, 1, 2].map((c) => (
              <circle key={`f-${r}-${c}`} cx={75 + c * 70} cy={62 + r * 30} r="9" className={BOX_ALT} strokeWidth="1.4" />
            ))
          )}
          <text x="288" y="86" className={`${TXT} text-[16px] font-bold`}>→</text>
          <rect x="315" y="18" width="265" height="128" rx="6" className={BOX_ALT} strokeWidth="1.2" strokeDasharray="4 3" />
          <text x="447" y="38" textAnchor="middle" className={`${TXT} text-[11px] font-mono font-bold`}>DROPOUT TRAINING (p = 0.5)</text>
          {[
            { c: 0, r: 0, drop: false },
            { c: 0, r: 1, drop: true },
            { c: 0, r: 2, drop: false },
            { c: 1, r: 0, drop: true },
            { c: 1, r: 1, drop: false },
            { c: 1, r: 2, drop: false },
            { c: 2, r: 0, drop: false },
            { c: 2, r: 1, drop: false },
            { c: 2, r: 2, drop: true },
          ].map((n, i) => (
            <g key={i}>
              <circle
                cx={375 + n.c * 72}
                cy={62 + n.r * 30}
                r="9"
                className={n.drop ? "fill-none stroke-neutral-400 dark:stroke-neutral-600" : BOX_INV}
                strokeWidth="1.4"
                strokeDasharray={n.drop ? "2 2" : undefined}
              />
              {n.drop && (
                <text x={375 + n.c * 72} y={66 + n.r * 30} textAnchor="middle" className={`${TXT_MUTED} text-[11px] font-mono font-bold`}>×</text>
              )}
            </g>
          ))}
        </svg>
      );

    case "recursive-tree":
      return (
        <svg viewBox="0 0 600 175" className={frameCls}>
          <rect x="235" y="14" width="130" height="32" rx="6" className={BOX_INV} strokeWidth="1.2" />
          <text x="300" y="34" textAnchor="middle" className={`${TXT_INV} text-[11px] font-mono font-bold`}>Root (Sentence)</text>
          <line x1="275" y1="46" x2="180" y2="74" className={LINE} strokeWidth="1.3" />
          <line x1="325" y1="46" x2="420" y2="74" className={LINE} strokeWidth="1.3" />
          <rect x="130" y="74" width="100" height="30" rx="6" className={BOX_ALT} strokeWidth="1.2" />
          <text x="180" y="93" textAnchor="middle" className={`${TXT} text-[11px] font-mono font-bold`}>NP (Phrase)</text>
          <rect x="370" y="74" width="100" height="30" rx="6" className={BOX_ALT} strokeWidth="1.2" />
          <text x="420" y="93" textAnchor="middle" className={`${TXT} text-[11px] font-mono font-bold`}>VP (Phrase)</text>
          <line x1="160" y1="104" x2="105" y2="128" className={LINE} strokeWidth="1.2" />
          <line x1="200" y1="104" x2="255" y2="128" className={LINE} strokeWidth="1.2" />
          <line x1="400" y1="104" x2="355" y2="128" className={LINE} strokeWidth="1.2" />
          <line x1="440" y1="104" x2="495" y2="128" className={LINE} strokeWidth="1.2" />
          {[
            { x: 65, w: 80, t: "The" },
            { x: 215, w: 80, t: "cat" },
            { x: 315, w: 80, t: "sat" },
            { x: 455, w: 80, t: "on mat" },
          ].map((b, i) => (
            <g key={i}>
              <rect x={b.x} y="128" width={b.w} height="28" rx="6" className={BOX} strokeWidth="1.2" />
              <text x={b.x + b.w / 2} y="146" textAnchor="middle" className={`${TXT} text-[11px] font-mono`}>{b.t}</text>
            </g>
          ))}
        </svg>
      );

    case "seq2seq-ed":
      return (
        <svg viewBox="0 0 640 160" className={frameCls}>
          <text x="16" y="22" className={`${TXT_MUTED} text-[10px] font-mono font-bold`}>ENCODER–DECODER (SEQ2SEQ) + ATTENTION</text>
          <rect x="16" y="48" width="195" height="72" rx="6" className={BOX} strokeWidth="1.2" />
          <text x="113" y="76" textAnchor="middle" className={`${TXT} text-[11px] font-semibold`}>Encoder LSTM</text>
          <text x="113" y="96" textAnchor="middle" className={`${TXT_MUTED} text-[10px] font-mono`}>x₁ → x₂ → x₃</text>
          <line x1="211" y1="84" x2="254" y2="84" className={LINE} strokeWidth="1.5" />
          <rect x="254" y="54" width="120" height="60" rx="6" className={BOX_INV} strokeWidth="1.2" />
          <text x="314" y="80" textAnchor="middle" className={`${TXT_INV} text-[11px] font-bold`}>Context / Attn</text>
          <text x="314" y="98" textAnchor="middle" className={`${TXT_INV} text-[9.5px] font-mono`}>c_t = Σ α_ti h_i</text>
          <line x1="374" y1="84" x2="417" y2="84" className={LINE} strokeWidth="1.5" />
          <rect x="417" y="48" width="205" height="72" rx="6" className={BOX_ALT} strokeWidth="1.2" />
          <text x="519" y="76" textAnchor="middle" className={`${TXT} text-[11px] font-semibold`}>Decoder LSTM + Softmax</text>
          <text x="519" y="96" textAnchor="middle" className={`${TXT_MUTED} text-[10px] font-mono`}>ŷ₁ → ŷ₂ → &lt;EOS&gt;</text>
        </svg>
      );

    case "self-driving":
      return (
        <svg viewBox="0 0 640 160" className={frameCls}>
          <text x="16" y="22" className={`${TXT_MUTED} text-[10px] font-mono font-bold`}>SELF-DRIVING CAR DEEP LEARNING PIPELINE</text>
          {[
            { x: 16, w: 105, t1: "Sensors", t2: "Cam · LiDAR", inv: false },
            { x: 138, w: 120, t1: "1. Perception", t2: "CNN (YOLO/U-Net)", inv: false },
            { x: 275, w: 120, t1: "2. Prediction", t2: "SLAM · RNN/LSTM", inv: false },
            { x: 412, w: 110, t1: "3. Planning", t2: "Deep RL Policy", inv: true },
            { x: 539, w: 85, t1: "4. Control", t2: "Steer/Brake", inv: false },
          ].map((b, i) => (
            <g key={i}>
              <rect x={b.x} y="44" width={b.w} height="78" rx="6" className={b.inv ? BOX_INV : BOX} strokeWidth="1.2" />
              <text x={b.x + b.w / 2} y="76" textAnchor="middle" className={`${b.inv ? TXT_INV : TXT} text-[10.5px] font-semibold`}>{b.t1}</text>
              <text x={b.x + b.w / 2} y="96" textAnchor="middle" className={`${b.inv ? TXT_INV : TXT_MUTED} text-[9px] font-mono`}>{b.t2}</text>
            </g>
          ))}
        </svg>
      );

    case "learning-system":
      return (
        <svg viewBox="0 0 640 190" className={frameCls}>
          <text x="16" y="22" className={`${TXT_MUTED} text-[10px] font-mono font-bold`}>
            DESIGNING A LEARNING SYSTEM (4 CORE MODULES — MITCHELL FIG 1.1)
          </text>
          <rect x="20" y="42" width="128" height="54" rx="6" className={BOX} strokeWidth="1.2" />
          <text x="84" y="65" textAnchor="middle" className={`${TXT} text-[11px] font-semibold`}>Performance Sys</text>
          <text x="84" y="81" textAnchor="middle" className={`${TXT_MUTED} text-[9.5px] font-mono`}>Plays using V̂(b)</text>
          <line x1="148" y1="69" x2="178" y2="69" className={LINE} strokeWidth="1.3" />
          <text x="163" y="61" textAnchor="middle" className={`${TXT_MUTED} text-[9px] font-mono`}>Trace</text>

          <rect x="178" y="42" width="126" height="54" rx="6" className={BOX_ALT} strokeWidth="1.2" />
          <text x="241" y="65" textAnchor="middle" className={`${TXT} text-[11px] font-semibold`}>Critic</text>
          <text x="241" y="81" textAnchor="middle" className={`${TXT_MUTED} text-[9.5px] font-mono`}>&lt;b, V_train(b)&gt;</text>
          <line x1="304" y1="69" x2="334" y2="69" className={LINE} strokeWidth="1.3" />

          <rect x="334" y="42" width="136" height="54" rx="6" className={BOX} strokeWidth="1.2" />
          <text x="402" y="65" textAnchor="middle" className={`${TXT} text-[11px] font-semibold`}>Generalizer</text>
          <text x="402" y="81" textAnchor="middle" className={`${TXT_MUTED} text-[9.5px] font-mono`}>LMS Weight Update</text>
          <line x1="470" y1="69" x2="500" y2="69" className={LINE} strokeWidth="1.3" />

          <rect x="500" y="42" width="120" height="54" rx="6" className={BOX_INV} strokeWidth="1.2" />
          <text x="560" y="65" textAnchor="middle" className={`${TXT_INV} text-[11px] font-semibold`}>Hypothesis V̂</text>
          <text x="560" y="81" textAnchor="middle" className={`${TXT_INV} text-[9.5px] font-mono`}>w₀ + Σ wᵢxᵢ</text>

          <rect x="210" y="128" width="220" height="44" rx="6" className={BOX_ALT} strokeWidth="1.2" strokeDasharray="4 3" />
          <text x="320" y="148" textAnchor="middle" className={`${TXT} text-[11px] font-semibold`}>Experiment Generator</text>
          <text x="320" y="163" textAnchor="middle" className={`${TXT_MUTED} text-[9.5px] font-mono`}>Proposes New Board State / Problem</text>
          <line x1="210" y1="150" x2="84" y2="96" className={LINE} strokeWidth="1.2" strokeDasharray="4 3" />
          <line x1="560" y1="96" x2="430" y2="150" className={LINE} strokeWidth="1.2" strokeDasharray="4 3" />
        </svg>
      );

    case "version-space":
      return (
        <svg viewBox="0 0 640 195" className={frameCls}>
          <text x="16" y="20" className={`${TXT_MUTED} text-[10px] font-mono font-bold`}>
            CANDIDATE ELIMINATION VERSION SPACE LATTICE (ENJOYSPORT)
          </text>
          <rect x="145" y="30" width="350" height="32" rx="6" className={BOX_INV} strokeWidth="1.2" />
          <text x="320" y="50" textAnchor="middle" className={`${TXT_INV} text-[10.5px] font-mono font-bold`}>
            G₄: &lt;Sunny, ?, ?, ?, ?, ?&gt;   |   &lt;?, Warm, ?, ?, ?, ?&gt;
          </text>
          {[
            { x: 24, t: "<Sunny, Warm, ?, ?, ?, ?>", lines: [[195, 62, 114, 88]] },
            { x: 224, t: "<Sunny, ?, ?, Strong, ?, ?>", lines: [[250, 62, 320, 88]] },
            { x: 424, t: "<?, Warm, ?, Strong, ?, ?>", lines: [[445, 62, 516, 88]] },
          ].map((b, i) => (
            <g key={i}>
              <rect x={b.x} y="88" width="190" height="32" rx="6" className={BOX} strokeWidth="1.2" />
              <text x={b.x + 95} y="108" textAnchor="middle" className={`${TXT} text-[10px] font-mono`}>{b.t}</text>
              <line x1={b.lines[0][0]} y1={b.lines[0][1]} x2={b.lines[0][2]} y2={b.lines[0][3]} className={LINE} strokeWidth="1.2" />
              <line x1={b.x + 95} y1="120" x2="320" y2="146" className={LINE} strokeWidth="1.2" />
            </g>
          ))}
          <rect x="175" y="146" width="290" height="34" rx="6" className={BOX_ALT} strokeWidth="1.4" />
          <text x="320" y="167" textAnchor="middle" className={`${TXT} text-[11px] font-mono font-bold`}>
            S₄: &lt;Sunny, Warm, ?, Strong, ?, ?&gt;
          </text>
        </svg>
      );

    case "seq-covering":
      return (
        <svg viewBox="0 0 640 155" className={frameCls}>
          <text x="16" y="22" className={`${TXT_MUTED} text-[10px] font-mono font-bold`}>
            SEQUENTIAL COVERING (SEPARATE-AND-CONQUER RULE INDUCTION)
          </text>
          {[
            { x: 18, w: 120, t1: "Training Set D", t2: "+ + + - - -", inv: false },
            { x: 162, w: 148, t1: "LEARN-ONE-RULE", t2: "Beam Search (k best)", inv: false },
            { x: 334, w: 146, t1: "Add Rᵢ & Remove", t2: "D ← D − Covered(+)", inv: true },
            { x: 504, w: 118, t1: "Rule Set", t2: "R₁ ∨ R₂ ∨ ... Rₙ", inv: false },
          ].map((b, i) => (
            <g key={i}>
              <rect x={b.x} y="46" width={b.w} height="66" rx="6" className={b.inv ? BOX_INV : BOX} strokeWidth="1.2" />
              <text x={b.x + b.w / 2} y="75" textAnchor="middle" className={`${b.inv ? TXT_INV : TXT} text-[11px] font-semibold`}>{b.t1}</text>
              <text x={b.x + b.w / 2} y="94" textAnchor="middle" className={`${b.inv ? TXT_INV : TXT_MUTED} text-[9.5px] font-mono`}>{b.t2}</text>
              {i < 3 && <line x1={b.x + b.w} y1="79" x2={b.x + b.w + 24} y2="79" className={LINE} strokeWidth="1.4" />}
            </g>
          ))}
          <path d="M407 112 L407 136 L236 136 L236 112" fill="none" className={LINE} strokeWidth="1.2" strokeDasharray="4 3" />
          <text x="321" y="131" textAnchor="middle" className={`${TXT_MUTED} text-[9.5px] font-mono`}>Repeat until D(+) = ∅</text>
        </svg>
      );

    case "prolog-ebg":
      return (
        <svg viewBox="0 0 640 190" className={frameCls}>
          <text x="16" y="20" className={`${TXT_MUTED} text-[10px] font-mono font-bold`}>
            PROLOG-EBG EXPLANATION PROOF TREE (SAFETOSTACK)
          </text>
          <rect x="215" y="28" width="210" height="30" rx="6" className={BOX_INV} strokeWidth="1.2" />
          <text x="320" y="47" textAnchor="middle" className={`${TXT_INV} text-[11px] font-mono font-bold`}>SafeToStack(Obj1, Obj2)</text>
          <line x1="320" y1="58" x2="320" y2="78" className={LINE} strokeWidth="1.4" />
          <rect x="225" y="78" width="190" height="30" rx="6" className={BOX_ALT} strokeWidth="1.2" />
          <text x="320" y="97" textAnchor="middle" className={`${TXT} text-[11px] font-mono font-semibold`}>Lighter(Obj1, Obj2)</text>
          <line x1="270" y1="108" x2="115" y2="134" className={LINE} strokeWidth="1.3" />
          <line x1="320" y1="108" x2="320" y2="134" className={LINE} strokeWidth="1.3" />
          <line x1="370" y1="108" x2="525" y2="134" className={LINE} strokeWidth="1.3" />
          {[
            { x: 20, t1: "Weight(Obj1, 0.6)", t2: "Volume(2) & Density(0.3)" },
            { x: 225, t1: "Weight(Obj2, 5)", t2: "Isa(Obj2, Endtable)" },
            { x: 430, t1: "LessThan(0.6, 5)", t2: "Drops Color(Red)" },
          ].map((b, i) => (
            <g key={i}>
              <rect x={b.x} y="134" width="190" height="40" rx="6" className={BOX} strokeWidth="1.2" />
              <text x={b.x + 95} y="152" textAnchor="middle" className={`${TXT} text-[10.5px] font-mono font-semibold`}>{b.t1}</text>
              <text x={b.x + 95} y="167" textAnchor="middle" className={`${TXT_MUTED} text-[9.5px] font-mono`}>{b.t2}</text>
            </g>
          ))}
        </svg>
      );

    case "adaboost-flow":
      return (
        <svg viewBox="0 0 640 170" className={frameCls}>
          <text x="16" y="22" className={`${TXT_MUTED} text-[10px] font-mono font-bold`}>
            ADABOOST SEQUENTIAL BOOSTING (RE-WEIGHTING HARD SAMPLES)
          </text>
          {[
            { x: 20, t: "Data (w₁=1/N)", sub: "Stump h₁(x), α₁" },
            { x: 180, t: "Re-weight w₂", sub: "Stump h₂(x), α₂" },
            { x: 340, t: "Re-weight w_T", sub: "Stump h_T(x), α_T" },
          ].map((b, i) => (
            <g key={i}>
              <rect x={b.x} y="48" width="132" height="62" rx="6" className={BOX} strokeWidth="1.2" />
              <text x={b.x + 66} y="74" textAnchor="middle" className={`${TXT} text-[11px] font-semibold`}>{b.t}</text>
              <text x={b.x + 66} y="93" textAnchor="middle" className={`${TXT_MUTED} text-[9.5px] font-mono`}>{b.sub}</text>
              <line x1={b.x + 132} y1="79" x2={b.x + 160} y2="79" className={LINE} strokeWidth="1.4" />
            </g>
          ))}
          <rect x="500" y="42" width="122" height="74" rx="6" className={BOX_INV} strokeWidth="1.2" />
          <text x="561" y="72" textAnchor="middle" className={`${TXT_INV} text-[11px] font-bold`}>Weighted Vote</text>
          <text x="561" y="92" textAnchor="middle" className={`${TXT_INV} text-[9.5px] font-mono`}>sign(Σ α_t h_t)</text>
          <text x="320" y="145" textAnchor="middle" className={`${TXT_MUTED} text-[10px] font-mono`}>
            α_t = ½ ln((1 − ε_t)/ε_t)   |   w_i ← w_i · exp(−α_t y_i h_t(x_i)) / Z_t
          </text>
        </svg>
      );

    case "random-forest":
      return (
        <svg viewBox="0 0 640 175" className={frameCls}>
          <text x="16" y="20" className={`${TXT_MUTED} text-[10px] font-mono font-bold`}>
            RANDOM FOREST: BOOTSTRAP SAMPLES + RANDOM FEATURE SUBSET (m ≈ √d)
          </text>
          <rect x="18" y="58" width="115" height="64" rx="6" className={BOX_ALT} strokeWidth="1.2" />
          <text x="75" y="86" textAnchor="middle" className={`${TXT} text-[11px] font-semibold`}>Training Data</text>
          <text x="75" y="102" textAnchor="middle" className={`${TXT_MUTED} text-[9.5px] font-mono`}>N points, d feats</text>

          {[
            { y: 34, t: "Tree 1 (Z₁, m feats)" },
            { y: 76, t: "Tree 2 (Z₂, m feats)" },
            { y: 118, t: "Tree B (Z_B, m feats)" },
          ].map((tr, i) => (
            <g key={i}>
              <line x1="133" y1="90" x2="205" y2={tr.y + 16} className={LINE} strokeWidth="1.2" />
              <rect x="205" y={tr.y} width="200" height="32" rx="6" className={BOX} strokeWidth="1.2" />
              <text x="305" y={tr.y + 20} textAnchor="middle" className={`${TXT} text-[10.5px] font-mono font-semibold`}>{tr.t}</text>
              <line x1="405" y1={tr.y + 16} x2="475" y2="90" className={LINE} strokeWidth="1.2" />
            </g>
          ))}

          <rect x="475" y="54" width="145" height="72" rx="6" className={BOX_INV} strokeWidth="1.2" />
          <text x="547" y="82" textAnchor="middle" className={`${TXT_INV} text-[11px] font-bold`}>Majority Vote</text>
          <text x="547" y="99" textAnchor="middle" className={`${TXT_INV} text-[9.5px] font-mono`}>Var = ρσ² + (1−ρ)σ²/B</text>
          <text x="547" y="114" textAnchor="middle" className={`${TXT_INV} text-[9px] font-mono`}>+ OOB Error (~36.8%)</text>
        </svg>
      );

    case "kmeans-clusters":
      return (
        <svg viewBox="0 0 600 175" className={frameCls}>
          <text x="16" y="20" className={`${TXT_MUTED} text-[10px] font-mono font-bold`}>
            K-MEANS CLUSTERING: ASSIGN TO NEAREST μ_k &amp; RECOMPUTE CENTROID
          </text>
          <rect x="24" y="34" width="245" height="122" rx="6" className={BOX} strokeWidth="1.2" />
          <line x1="145" y1="34" x2="145" y2="156" className={LINE} strokeWidth="1.2" strokeDasharray="4 3" />
          <circle cx="70" cy="75" r="4" className="fill-neutral-500" />
          <circle cx="92" cy="95" r="4" className="fill-neutral-500" />
          <circle cx="62" cy="110" r="4" className="fill-neutral-500" />
          <text x="82" y="96" textAnchor="middle" className={`${TXT} text-[13px] font-mono font-bold`}>✕ μ₁</text>
          <circle cx="195" cy="70" r="4" className="fill-neutral-500" />
          <circle cx="220" cy="95" r="4" className="fill-neutral-500" />
          <circle cx="205" cy="122" r="4" className="fill-neutral-500" />
          <text x="208" y="98" textAnchor="middle" className={`${TXT} text-[13px] font-mono font-bold`}>✕ μ₂</text>

          <rect x="295" y="34" width="280" height="122" rx="6" className={BOX_ALT} strokeWidth="1.2" />
          <text x="435" y="60" textAnchor="middle" className={`${TXT} text-[11px] font-mono font-bold`}>Minimize WCSS Objective J:</text>
          <text x="435" y="82" textAnchor="middle" className={`${TXT} text-[10.5px] font-mono`}>J = Σ_k Σ_(x ∈ C_k) ||x − μ_k||²</text>
          <text x="435" y="108" textAnchor="middle" className={`${TXT_MUTED} text-[10px] font-mono`}>1. Assign: c_i = argmin_k ||x_i − μ_k||²</text>
          <text x="435" y="128" textAnchor="middle" className={`${TXT_MUTED} text-[10px] font-mono`}>2. Update: μ_k = (1/|C_k|) Σ x_i</text>
          <text x="435" y="146" textAnchor="middle" className={`${TXT_MUTED} text-[9.5px] font-mono`}>Online form: w_k* ← w_k* + η(x − w_k*)</text>
        </svg>
      );

    case "vq-voronoi":
      return (
        <svg viewBox="0 0 600 175" className={frameCls}>
          <text x="16" y="20" className={`${TXT_MUTED} text-[10px] font-mono font-bold`}>
            VECTOR QUANTISATION &amp; VORONOI TESSELLATION
          </text>
          <rect x="20" y="34" width="250" height="124" rx="6" className={BOX} strokeWidth="1.2" />
          <line x1="130" y1="34" x2="105" y2="158" className={LINE} strokeWidth="1.3" />
          <line x1="118" y1="96" x2="270" y2="122" className={LINE} strokeWidth="1.3" />
          <text x="68" y="88" textAnchor="middle" className={`${TXT} text-[12px] font-mono font-bold`}>★ c₁</text>
          <text x="195" y="72" textAnchor="middle" className={`${TXT} text-[12px] font-mono font-bold`}>★ c₂</text>
          <text x="190" y="140" textAnchor="middle" className={`${TXT} text-[12px] font-mono font-bold`}>★ c₃</text>
          <text x="145" y="148" textAnchor="middle" className={`${TXT_MUTED} text-[9px] font-mono`}>V_k = {"{x : ||x−c_k|| ≤ ||x−c_j||}"}</text>

          <rect x="300" y="42" width="130" height="44" rx="6" className={BOX_ALT} strokeWidth="1.2" />
          <text x="365" y="68" textAnchor="middle" className={`${TXT} text-[11px] font-semibold`}>Encoder q(x)</text>
          <line x1="430" y1="64" x2="462" y2="64" className={LINE} strokeWidth="1.3" />
          <rect x="462" y="42" width="118" height="44" rx="6" className={BOX_INV} strokeWidth="1.2" />
          <text x="521" y="68" textAnchor="middle" className={`${TXT_INV} text-[11px] font-mono font-bold`}>Index (log₂ K bits)</text>
          <rect x="300" y="106" width="280" height="44" rx="6" className={BOX} strokeWidth="1.2" />
          <text x="440" y="126" textAnchor="middle" className={`${TXT} text-[10.5px] font-mono`}>Rate = (log₂ K) / d bits/sample</text>
          <text x="440" y="142" textAnchor="middle" className={`${TXT_MUTED} text-[9.5px] font-mono`}>Distortion D = (1/N) Σ ||x_i − q(x_i)||²</text>
        </svg>
      );

    case "som-lattice":
      return (
        <svg viewBox="0 0 640 175" className={frameCls}>
          <text x="16" y="20" className={`${TXT_MUTED} text-[10px] font-mono font-bold`}>
            SELF-ORGANISING FEATURE MAP (KOHONEN SOM — BMU + NEIGHBOURHOOD)
          </text>
          <rect x="20" y="54" width="110" height="68" rx="6" className={BOX} strokeWidth="1.2" />
          <text x="75" y="84" textAnchor="middle" className={`${TXT} text-[11px] font-semibold`}>Input x ∈ ℝᵈ</text>
          <text x="75" y="101" textAnchor="middle" className={`${TXT_MUTED} text-[9.5px] font-mono`}>(x₁, x₂, ..., x_d)</text>
          <line x1="130" y1="88" x2="180" y2="88" className={LINE} strokeWidth="1.4" />

          <rect x="180" y="34" width="190" height="122" rx="6" className={BOX_ALT} strokeWidth="1.2" />
          <text x="275" y="52" textAnchor="middle" className={`${TXT_MUTED} text-[9.5px] font-mono font-bold`}>2D Kohonen Grid</text>
          {[0, 1, 2].map((r) =>
            [0, 1, 2].map((c) => {
              const isBmu = r === 1 && c === 1;
              const isNbr = !isBmu && Math.abs(r - 1) + Math.abs(c - 1) === 1;
              return (
                <circle
                  key={`${r}-${c}`}
                  cx={225 + c * 50}
                  cy={74 + r * 30}
                  r={isBmu ? 11 : 8}
                  className={isBmu ? BOX_INV : isNbr ? BOX_ALT : BOX}
                  strokeWidth={isNbr ? "1.8" : "1.2"}
                />
              );
            })
          )}
          <text x="275" y="108" textAnchor="middle" className={`${TXT_INV} text-[8.5px] font-mono font-bold`}>BMU</text>

          <rect x="394" y="40" width="226" height="110" rx="6" className={BOX} strokeWidth="1.2" />
          <text x="507" y="64" textAnchor="middle" className={`${TXT} text-[10.5px] font-mono font-bold`}>1. Compete: c = argmin ||x − w_j||</text>
          <text x="507" y="88" textAnchor="middle" className={`${TXT} text-[10px] font-mono`}>2. h_cj(t) = exp(−d_cj² / 2σ(t)²)</text>
          <text x="507" y="112" textAnchor="middle" className={`${TXT} text-[10px] font-mono`}>3. w_j ← w_j + η·h_cj·(x − w_j)</text>
          <text x="507" y="136" textAnchor="middle" className={`${TXT_MUTED} text-[9px] font-mono`}>Preserves input topology</text>
        </svg>
      );

    case "mcmc-mh":
      return (
        <svg viewBox="0 0 640 165" className={frameCls}>
          <text x="16" y="20" className={`${TXT_MUTED} text-[10px] font-mono font-bold`}>
            METROPOLIS–HASTINGS MCMC CYCLE (STATIONARY TARGET p(x))
          </text>
          {[
            { x: 18, w: 120, t1: "Current x^(t)", t2: "Propose x* ~ q(x*|x)", inv: false },
            { x: 162, w: 196, t1: "Acceptance Ratio α", t2: "min(1, p̃(x*)q(x|x*) / p̃(x)q(x*|x))", inv: true },
            { x: 382, w: 120, t1: "Draw u ~ U(0,1)", t2: "If u < α: x^(t+1)=x*", inv: false },
            { x: 522, w: 100, t1: "Chain State", t2: "Drop burn-in", inv: false },
          ].map((b, i) => (
            <g key={i}>
              <rect x={b.x} y="44" width={b.w} height="68" rx="6" className={b.inv ? BOX_INV : BOX} strokeWidth="1.2" />
              <text x={b.x + b.w / 2} y="73" textAnchor="middle" className={`${b.inv ? TXT_INV : TXT} text-[10.5px] font-semibold`}>{b.t1}</text>
              <text x={b.x + b.w / 2} y="92" textAnchor="middle" className={`${b.inv ? TXT_INV : TXT_MUTED} text-[9px] font-mono`}>{b.t2}</text>
              {i < 3 && <line x1={b.x + b.w} y1="78" x2={b.x + b.w + 22} y2="78" className={LINE} strokeWidth="1.3" />}
            </g>
          ))}
          <text x="320" y="142" textAnchor="middle" className={`${TXT_MUTED} text-[10px] font-mono`}>
            Detailed Balance: p(x) T(x → x*) = p(x*) T(x* → x)   |   Symmetric q ⇒ α = min(1, p̃(x*)/p̃(x))
          </text>
        </svg>
      );

    case "bayesian-net":
      return (
        <svg viewBox="0 0 640 185" className={frameCls}>
          <text x="16" y="20" className={`${TXT_MUTED} text-[10px] font-mono font-bold`}>
            BAYESIAN NETWORK DAG &amp; FACTORIZATION (BURGLAR–ALARM EXAMPLE)
          </text>
          <ellipse cx="95" cy="56" rx="58" ry="20" className={BOX} strokeWidth="1.2" />
          <text x="95" y="60" textAnchor="middle" className={`${TXT} text-[11px] font-semibold`}>Burglary (B)</text>
          <ellipse cx="265" cy="56" rx="64" ry="20" className={BOX} strokeWidth="1.2" />
          <text x="265" y="60" textAnchor="middle" className={`${TXT} text-[11px] font-semibold`}>Earthquake (E)</text>

          <line x1="115" y1="74" x2="165" y2="102" className={LINE} strokeWidth="1.4" />
          <line x1="245" y1="74" x2="195" y2="102" className={LINE} strokeWidth="1.4" />

          <ellipse cx="180" cy="116" rx="54" ry="20" className={BOX_INV} strokeWidth="1.2" />
          <text x="180" y="120" textAnchor="middle" className={`${TXT_INV} text-[11px] font-bold`}>Alarm (A)</text>

          <line x1="150" y1="134" x2="105" y2="152" className={LINE} strokeWidth="1.4" />
          <line x1="210" y1="134" x2="255" y2="152" className={LINE} strokeWidth="1.4" />

          <ellipse cx="95" cy="162" rx="58" ry="17" className={BOX_ALT} strokeWidth="1.2" />
          <text x="95" y="166" textAnchor="middle" className={`${TXT} text-[10.5px] font-semibold`}>JohnCalls (J)</text>
          <ellipse cx="265" cy="162" rx="60" ry="17" className={BOX_ALT} strokeWidth="1.2" />
          <text x="265" y="166" textAnchor="middle" className={`${TXT} text-[10.5px] font-semibold`}>MaryCalls (M)</text>

          <rect x="355" y="42" width="265" height="122" rx="6" className={BOX_ALT} strokeWidth="1.2" />
          <text x="487" y="66" textAnchor="middle" className={`${TXT} text-[11px] font-mono font-bold`}>Joint Factorization</text>
          <text x="487" y="90" textAnchor="middle" className={`${TXT} text-[9.5px] font-mono`}>P(B,E,A,J,M) = P(B)·P(E)</text>
          <text x="487" y="108" textAnchor="middle" className={`${TXT} text-[9.5px] font-mono`}>× P(A|B,E)·P(J|A)·P(M|A)</text>
          <text x="487" y="136" textAnchor="middle" className={`${TXT_MUTED} text-[9.5px] font-mono`}>Parameters: 10 (vs 2⁵−1 = 31)</text>
        </svg>
      );

    case "viterbi-trellis":
      return (
        <svg viewBox="0 0 600 175" className={frameCls}>
          <text x="16" y="20" className={`${TXT_MUTED} text-[10px] font-mono font-bold`}>
            HMM VITERBI DECODING TRELLIS (MAX-PRODUCT + BACKTRACKING)
          </text>
          {[1, 2, 3].map((t, col) => {
            const x = 110 + col * 185;
            return (
              <g key={t}>
                <text x={x} y="42" textAnchor="middle" className={`${TXT_MUTED} text-[10px] font-mono`}>t = {t} (o_{t})</text>
                <circle cx={x} cy="72" r="18" className={col === 1 ? BOX : BOX_INV} strokeWidth="1.4" />
                <text x={x} y="76" textAnchor="middle" className={`${col === 1 ? TXT : TXT_INV} text-[10.5px] font-mono font-bold`}>s₁</text>
                <circle cx={x} cy="128" r="18" className={col === 1 ? BOX_INV : BOX} strokeWidth="1.4" />
                <text x={x} y="132" textAnchor="middle" className={`${col === 1 ? TXT_INV : TXT} text-[10.5px] font-mono font-bold`}>s₂</text>
              </g>
            );
          })}
          <line x1="128" y1="72" x2="277" y2="72" className="stroke-neutral-300 dark:stroke-neutral-700" strokeWidth="1" />
          <line x1="128" y1="128" x2="277" y2="128" className="stroke-neutral-300 dark:stroke-neutral-700" strokeWidth="1" />
          <line x1="128" y1="75" x2="277" y2="125" className="stroke-neutral-950 dark:stroke-white" strokeWidth="2.5" />
          <line x1="313" y1="125" x2="462" y2="75" className="stroke-neutral-950 dark:stroke-white" strokeWidth="2.5" />
          <text x="300" y="162" textAnchor="middle" className={`${TXT} text-[10px] font-mono font-bold`}>
            Best Path: s₁ → s₂ → s₁   |   δ_t(j) = max_i [δ_(t−1)(i) a_ij] · b_j(o_t)
          </text>
        </svg>
      );

    case "kalman-particle":
      return (
        <svg viewBox="0 0 640 175" className={frameCls}>
          <text x="16" y="20" className={`${TXT_MUTED} text-[10px] font-mono font-bold`}>
            RECURSIVE BAYESIAN TRACKING: KALMAN FILTER VS. PARTICLE FILTER
          </text>
          <rect x="18" y="38" width="286" height="120" rx="6" className={BOX} strokeWidth="1.2" />
          <text x="161" y="58" textAnchor="middle" className={`${TXT} text-[11px] font-mono font-bold`}>KALMAN FILTER (Linear-Gaussian)</text>
          <text x="161" y="82" textAnchor="middle" className={`${TXT_MUTED} text-[10px] font-mono`}>Predict: x̂⁻ = Fx̂,  P⁻ = FPFᵀ + Q</text>
          <text x="161" y="104" textAnchor="middle" className={`${TXT_MUTED} text-[10px] font-mono`}>Gain: K = P⁻Hᵀ (HP⁻Hᵀ + R)⁻¹</text>
          <text x="161" y="126" textAnchor="middle" className={`${TXT} text-[10px] font-mono font-semibold`}>Update: x̂ = x̂⁻ + K(z − Hx̂⁻)</text>
          <text x="161" y="146" textAnchor="middle" className={`${TXT_MUTED} text-[9px] font-mono`}>Exact unimodal Gaussian N(x̂, P)</text>

          <rect x="334" y="38" width="286" height="120" rx="6" className={BOX_ALT} strokeWidth="1.2" />
          <text x="477" y="58" textAnchor="middle" className={`${TXT} text-[11px] font-mono font-bold`}>PARTICLE FILTER (Non-Linear / Multi-Modal)</text>
          <text x="477" y="82" textAnchor="middle" className={`${TXT_MUTED} text-[10px] font-mono`}>1. Propagate: x_t^(i) ~ p(x_t | x_(t−1)^(i))</text>
          <text x="477" y="104" textAnchor="middle" className={`${TXT_MUTED} text-[10px] font-mono`}>2. Weight: w_t^(i) ∝ w_(t−1)^(i) p(z_t | x_t^(i))</text>
          <text x="477" y="126" textAnchor="middle" className={`${TXT} text-[10px] font-mono font-semibold`}>3. Resample when N_eff &lt; N/2</text>
          <text x="477" y="146" textAnchor="middle" className={`${TXT_MUTED} text-[9px] font-mono`}>p(x_t | z_1:t) ≈ Σ w_t^(i) δ(x_t − x_t^(i))</text>
        </svg>
      );

    case "netsec-model":
      return (
        <svg viewBox="0 0 640 205" className={frameCls}>
          <text x="16" y="20" className={`${TXT_MUTED} text-[10px] font-mono font-bold tracking-widest`}>
            MODEL FOR NETWORK SECURITY (STALLINGS FIG. 1.5)
          </text>
          <rect x="18" y="42" width="106" height="48" rx="6" className={BOX} strokeWidth="1.2" />
          <text x="71" y="63" textAnchor="middle" className={`${TXT} text-[11px] font-semibold`}>Sender</text>
          <text x="71" y="78" textAnchor="middle" className={`${TXT_MUTED} text-[9.5px] font-mono`}>Message X</text>
          <line x1="124" y1="66" x2="156" y2="66" className={LINE} strokeWidth="1.3" />
          <rect x="156" y="42" width="128" height="48" rx="6" className={BOX_ALT} strokeWidth="1.2" />
          <text x="220" y="61" textAnchor="middle" className={`${TXT} text-[10.5px] font-semibold`}>Security Transform</text>
          <text x="220" y="77" textAnchor="middle" className={`${TXT_MUTED} text-[9.5px] font-mono`}>Y = E(K, X)</text>
          <line x1="284" y1="66" x2="356" y2="66" className={LINE} strokeWidth="1.5" />
          <rect x="292" y="34" width="56" height="18" rx="4" className={BOX} strokeWidth="1" />
          <text x="320" y="46" textAnchor="middle" className={`${TXT_MUTED} text-[8.5px] font-mono`}>Channel</text>
          <rect x="356" y="42" width="128" height="48" rx="6" className={BOX_ALT} strokeWidth="1.2" />
          <text x="420" y="61" textAnchor="middle" className={`${TXT} text-[10.5px] font-semibold`}>Inverse Transform</text>
          <text x="420" y="77" textAnchor="middle" className={`${TXT_MUTED} text-[9.5px] font-mono`}>X = D(K, Y)</text>
          <line x1="484" y1="66" x2="516" y2="66" className={LINE} strokeWidth="1.3" />
          <rect x="516" y="42" width="106" height="48" rx="6" className={BOX_INV} strokeWidth="1.2" />
          <text x="569" y="63" textAnchor="middle" className={`${TXT_INV} text-[11px] font-semibold`}>Recipient</text>
          <text x="569" y="78" textAnchor="middle" className={`${TXT_INV} text-[9.5px] font-mono`}>Recovered X</text>

          <line x1="220" y1="90" x2="220" y2="128" strokeDasharray="4 3" className={LINE} strokeWidth="1.2" />
          <line x1="420" y1="90" x2="274" y2="146" strokeDasharray="4 3" className={LINE} strokeWidth="1.2" />
          <rect x="132" y="128" width="142" height="46" rx="6" className={BOX} strokeWidth="1.2" />
          <text x="203" y="148" textAnchor="middle" className={`${TXT} text-[10.5px] font-semibold`}>Trusted 3rd Party</text>
          <text x="203" y="163" textAnchor="middle" className={`${TXT_MUTED} text-[9px] font-mono`}>Key Distribution / Arbiter</text>

          <line x1="320" y1="66" x2="386" y2="128" strokeDasharray="3 3" className={LINE} strokeWidth="1.3" />
          <rect x="330" y="128" width="150" height="46" rx="6" className={BOX_ALT} strokeWidth="1.4" />
          <text x="405" y="148" textAnchor="middle" className={`${TXT} text-[10.5px] font-bold`}>Opponent</text>
          <text x="405" y="163" textAnchor="middle" className={`${TXT_MUTED} text-[9px] font-mono`}>Passive / Active Attacks</text>
          <text x="320" y="194" textAnchor="middle" className={`${TXT_MUTED} text-[9.5px] font-mono`}>
            4 Tasks: Transform Algo · Secret Info Generation · Distribution · Protocol
          </text>
        </svg>
      );

    case "feistel-des":
      return (
        <svg viewBox="0 0 640 205" className={frameCls}>
          <text x="16" y="20" className={`${TXT_MUTED} text-[10px] font-mono font-bold tracking-widest`}>
            DES FEISTEL ROUND i &amp; ROUND FUNCTION F(R_(i−1), K_i)
          </text>
          <rect x="20" y="34" width="290" height="154" rx="6" className={BOX} strokeWidth="1.2" />
          <text x="165" y="52" textAnchor="middle" className={`${TXT} text-[10.5px] font-mono font-bold`}>FEISTEL ROUND i (1..16)</text>
          <rect x="44" y="64" width="84" height="30" rx="4" className={BOX_ALT} strokeWidth="1.1" />
          <text x="86" y="83" textAnchor="middle" className={`${TXT} text-[10px] font-mono`}>L_(i−1) (32b)</text>
          <rect x="196" y="64" width="84" height="30" rx="4" className={BOX_ALT} strokeWidth="1.1" />
          <text x="238" y="83" textAnchor="middle" className={`${TXT} text-[10px] font-mono`}>R_(i−1) (32b)</text>
          <rect x="148" y="106" width="54" height="24" rx="4" className={BOX_INV} strokeWidth="1.1" />
          <text x="175" y="122" textAnchor="middle" className={`${TXT_INV} text-[10px] font-mono font-bold`}>F(K_i)</text>
          <circle cx="86" cy="118" r="10" className={BOX} strokeWidth="1.2" />
          <text x="86" y="122" textAnchor="middle" className={`${TXT} text-[12px] font-mono font-bold`}>⊕</text>
          <line x1="86" y1="94" x2="86" y2="108" className={LINE} strokeWidth="1.2" />
          <line x1="238" y1="94" x2="238" y2="118" className={LINE} strokeWidth="1.2" />
          <line x1="238" y1="118" x2="202" y2="118" className={LINE} strokeWidth="1.2" />
          <line x1="148" y1="118" x2="96" y2="118" className={LINE} strokeWidth="1.2" />
          <line x1="86" y1="128" x2="238" y2="152" className={LINE} strokeWidth="1.2" />
          <line x1="238" y1="118" x2="86" y2="152" className={LINE} strokeWidth="1.2" />
          <rect x="44" y="152" width="84" height="26" rx="4" className={BOX} strokeWidth="1.1" />
          <text x="86" y="169" textAnchor="middle" className={`${TXT} text-[9.5px] font-mono`}>L_i = R_(i−1)</text>
          <rect x="196" y="152" width="84" height="26" rx="4" className={BOX} strokeWidth="1.1" />
          <text x="238" y="169" textAnchor="middle" className={`${TXT} text-[9.5px] font-mono`}>R_i = L⊕F</text>

          <rect x="330" y="34" width="290" height="154" rx="6" className={BOX_ALT} strokeWidth="1.2" />
          <text x="475" y="52" textAnchor="middle" className={`${TXT} text-[10.5px] font-mono font-bold`}>DES F-FUNCTION &amp; KEY SCHEDULE</text>
          <rect x="348" y="68" width="112" height="28" rx="4" className={BOX} strokeWidth="1.1" />
          <text x="404" y="86" textAnchor="middle" className={`${TXT} text-[9.5px] font-mono`}>E-Box (32 → 48b)</text>
          <line x1="460" y1="82" x2="486" y2="82" className={LINE} strokeWidth="1.2" />
          <circle cx="496" cy="82" r="10" className={BOX} strokeWidth="1.2" />
          <text x="496" y="86" textAnchor="middle" className={`${TXT} text-[11px] font-mono font-bold`}>⊕</text>
          <text x="556" y="86" textAnchor="middle" className={`${TXT} text-[9.5px] font-mono`}>K_i (48b)</text>
          <line x1="506" y1="82" x2="526" y2="82" className={LINE} strokeWidth="1.2" />
          <line x1="496" y1="92" x2="496" y2="112" className={LINE} strokeWidth="1.2" />
          <rect x="368" y="112" width="214" height="28" rx="4" className={BOX_INV} strokeWidth="1.1" />
          <text x="475" y="130" textAnchor="middle" className={`${TXT_INV} text-[9.5px] font-mono font-semibold`}>8 S-Boxes (48 → 32b · Confusion)</text>
          <line x1="475" y1="140" x2="475" y2="152" className={LINE} strokeWidth="1.2" />
          <rect x="368" y="152" width="214" height="26" rx="4" className={BOX} strokeWidth="1.1" />
          <text x="475" y="169" textAnchor="middle" className={`${TXT} text-[9.5px] font-mono`}>P-Box Permutation (32b · Diffusion)</text>
        </svg>
      );

    case "pubkey-modes":
      return (
        <svg viewBox="0 0 640 190" className={frameCls}>
          <text x="16" y="20" className={`${TXT_MUTED} text-[10px] font-mono font-bold tracking-widest`}>
            PUBLIC-KEY CRYPTOSYSTEM MODES: SECRECY VS. AUTHENTICATION
          </text>
          <rect x="18" y="34" width="292" height="140" rx="6" className={BOX} strokeWidth="1.2" />
          <text x="164" y="54" textAnchor="middle" className={`${TXT} text-[10.5px] font-mono font-bold`}>1. SECRECY (Use Bob&apos;s Keys)</text>
          <rect x="30" y="72" width="64" height="36" rx="4" className={BOX_ALT} strokeWidth="1.1" />
          <text x="62" y="94" textAnchor="middle" className={`${TXT} text-[10px]`}>Alice (X)</text>
          <line x1="94" y1="90" x2="114" y2="90" className={LINE} strokeWidth="1.2" />
          <rect x="114" y="72" width="84" height="36" rx="4" className={BOX_INV} strokeWidth="1.1" />
          <text x="156" y="88" textAnchor="middle" className={`${TXT_INV} text-[9.5px] font-mono font-bold`}>Encrypt</text>
          <text x="156" y="101" textAnchor="middle" className={`${TXT_INV} text-[9px] font-mono`}>PU_b (Public)</text>
          <line x1="198" y1="90" x2="216" y2="90" className={LINE} strokeWidth="1.2" />
          <rect x="216" y="72" width="84" height="36" rx="4" className={BOX_ALT} strokeWidth="1.1" />
          <text x="258" y="88" textAnchor="middle" className={`${TXT} text-[9.5px] font-mono font-semibold`}>Decrypt</text>
          <text x="258" y="101" textAnchor="middle" className={`${TXT_MUTED} text-[9px] font-mono`}>PR_b (Private)</text>
          <text x="164" y="138" textAnchor="middle" className={`${TXT} text-[9.5px] font-mono`}>Y = E(PU_b, X) → X = D(PR_b, Y)</text>
          <text x="164" y="156" textAnchor="middle" className={`${TXT_MUTED} text-[9px]`}>Only Bob can decrypt → Confidentiality</text>

          <rect x="330" y="34" width="292" height="140" rx="6" className={BOX_ALT} strokeWidth="1.2" />
          <text x="476" y="54" textAnchor="middle" className={`${TXT} text-[10.5px] font-mono font-bold`}>2. AUTHENTICATION (Use Alice&apos;s Keys)</text>
          <rect x="342" y="72" width="64" height="36" rx="4" className={BOX} strokeWidth="1.1" />
          <text x="374" y="94" textAnchor="middle" className={`${TXT} text-[10px]`}>Alice (X)</text>
          <line x1="406" y1="90" x2="426" y2="90" className={LINE} strokeWidth="1.2" />
          <rect x="426" y="72" width="84" height="36" rx="4" className={BOX_INV} strokeWidth="1.1" />
          <text x="468" y="88" textAnchor="middle" className={`${TXT_INV} text-[9.5px] font-mono font-bold`}>Sign</text>
          <text x="468" y="101" textAnchor="middle" className={`${TXT_INV} text-[9px] font-mono`}>PR_a (Private)</text>
          <line x1="510" y1="90" x2="528" y2="90" className={LINE} strokeWidth="1.2" />
          <rect x="528" y="72" width="84" height="36" rx="4" className={BOX} strokeWidth="1.1" />
          <text x="570" y="88" textAnchor="middle" className={`${TXT} text-[9.5px] font-mono font-semibold`}>Verify</text>
          <text x="570" y="101" textAnchor="middle" className={`${TXT_MUTED} text-[9px] font-mono`}>PU_a (Public)</text>
          <text x="476" y="138" textAnchor="middle" className={`${TXT} text-[9.5px] font-mono`}>Y = E(PR_a, X) → X = D(PU_a, Y)</text>
          <text x="476" y="156" textAnchor="middle" className={`${TXT_MUTED} text-[9px]`}>Proves Alice sent X → Non-Repudiation</text>
        </svg>
      );

    case "dh-mitm":
      return (
        <svg viewBox="0 0 640 195" className={frameCls}>
          <text x="16" y="20" className={`${TXT_MUTED} text-[10px] font-mono font-bold tracking-widest`}>
            MAN-IN-THE-MIDDLE ATTACK ON UNAUTHENTICATED DIFFIE–HELLMAN
          </text>
          <rect x="26" y="34" width="110" height="30" rx="5" className={BOX} strokeWidth="1.2" />
          <text x="81" y="53" textAnchor="middle" className={`${TXT} text-[10.5px] font-mono font-bold`}>Alice (X_A)</text>
          <rect x="265" y="34" width="110" height="30" rx="5" className={BOX_INV} strokeWidth="1.2" />
          <text x="320" y="53" textAnchor="middle" className={`${TXT_INV} text-[10.5px] font-mono font-bold`}>Darth (X_D1, X_D2)</text>
          <rect x="504" y="34" width="110" height="30" rx="5" className={BOX} strokeWidth="1.2" />
          <text x="559" y="53" textAnchor="middle" className={`${TXT} text-[10.5px] font-mono font-bold`}>Bob (X_B)</text>

          <line x1="81" y1="64" x2="81" y2="174" strokeDasharray="3 3" className={LINE} strokeWidth="1.1" />
          <line x1="320" y1="64" x2="320" y2="174" strokeDasharray="3 3" className={LINE} strokeWidth="1.1" />
          <line x1="559" y1="64" x2="559" y2="174" strokeDasharray="3 3" className={LINE} strokeWidth="1.1" />

          <line x1="81" y1="84" x2="314" y2="84" className={LINE} strokeWidth="1.5" />
          <text x="198" y="79" textAnchor="middle" className={`${TXT} text-[9.5px] font-mono`}>Y_A = α^X_A mod q (intercepted)</text>
          <line x1="326" y1="96" x2="553" y2="96" className={LINE} strokeWidth="1.5" />
          <text x="440" y="91" textAnchor="middle" className={`${TXT} text-[9.5px] font-mono`}>Forwards Y_D1</text>

          <line x1="553" y1="118" x2="326" y2="118" className={LINE} strokeWidth="1.5" />
          <text x="440" y="113" textAnchor="middle" className={`${TXT} text-[9.5px] font-mono`}>Y_B = α^X_B mod q (intercepted)</text>
          <line x1="314" y1="130" x2="87" y2="130" className={LINE} strokeWidth="1.5" />
          <text x="198" y="125" textAnchor="middle" className={`${TXT} text-[9.5px] font-mono`}>Forwards Y_D2</text>

          <rect x="98" y="144" width="204" height="24" rx="4" className={BOX_ALT} strokeWidth="1.1" />
          <text x="200" y="160" textAnchor="middle" className={`${TXT} text-[9.5px] font-mono font-semibold`}>K2 = (Y_D2)^X_A = (Y_A)^X_D2</text>
          <rect x="338" y="144" width="204" height="24" rx="4" className={BOX_ALT} strokeWidth="1.1" />
          <text x="440" y="160" textAnchor="middle" className={`${TXT} text-[9.5px] font-mono font-semibold`}>K1 = (Y_D1)^X_B = (Y_B)^X_D1</text>
          <text x="320" y="186" textAnchor="middle" className={`${TXT_MUTED} text-[9.5px] font-mono`}>
            Mitigation: Sign DH public values with Digital Signatures &amp; X.509 Certificates (TLS / IKE)
          </text>
        </svg>
      );

    case "key-lifecycle":
      return (
        <svg viewBox="0 0 640 165" className={frameCls}>
          <text x="16" y="20" className={`${TXT_MUTED} text-[10px] font-mono font-bold tracking-widest`}>
            END-TO-END CRYPTOGRAPHIC KEY LIFECYCLE &amp; GOVERNANCE LAYER
          </text>
          {[
            { x: 16, t: "1. Generation", s: "TRNG / CSPRNG" },
            { x: 140, t: "2. Establishment", s: "KDC / DH / TLS" },
            { x: 264, t: "3. Storage", s: "HSM / Backup" },
            { x: 388, t: "4. Usage", s: "Key Separation" },
            { x: 512, t: "5. Destruction", s: "Zeroize / Archive" },
          ].map((b, i) => (
            <g key={b.t}>
              <rect x={b.x} y="42" width="112" height="52" rx="6" className={i === 2 ? BOX_INV : BOX} strokeWidth="1.2" />
              <text x={b.x + 56} y="63" textAnchor="middle" className={`${i === 2 ? TXT_INV : TXT} text-[10.5px] font-semibold`}>{b.t}</text>
              <text x={b.x + 56} y="80" textAnchor="middle" className={`${i === 2 ? TXT_INV : TXT_MUTED} text-[9px] font-mono`}>{b.s}</text>
              {i < 4 && <line x1={b.x + 112} y1="68" x2={b.x + 124} y2="68" className={LINE} strokeWidth="1.4" />}
            </g>
          ))}
          <rect x="64" y="112" width="512" height="32" rx="6" className={BOX_ALT} strokeWidth="1.2" />
          <text x="320" y="132" textAnchor="middle" className={`${TXT} text-[10px] font-mono font-semibold`}>
            Governance &amp; Core Requirements: Secrecy of Keys · Assurance of Purpose · Policies · Audit
          </text>
        </svg>
      );

    case "x509-lifecycle":
      return (
        <svg viewBox="0 0 640 165" className={frameCls}>
          <text x="16" y="20" className={`${TXT_MUTED} text-[10px] font-mono font-bold tracking-widest`}>
            X.509 PUBLIC-KEY CERTIFICATE LIFECYCLE
          </text>
          {[
            { x: 18, t: "1. CSR & RA Check", s: "Verify ID + PoP" },
            { x: 172, t: "2. CA Issuance", s: "Bind ID+PU, Sign" },
            { x: 326, t: "3. Active Validation", s: "Verify Sig + Dates" },
            { x: 480, t: "4. Revoke / Renew", s: "CRL / OCSP / Reissue" },
          ].map((b, i) => (
            <g key={b.t}>
              <rect x={b.x} y="44" width="138" height="56" rx="6" className={i === 1 ? BOX_INV : BOX} strokeWidth="1.2" />
              <text x={b.x + 69} y="66" textAnchor="middle" className={`${i === 1 ? TXT_INV : TXT} text-[10.5px] font-semibold`}>{b.t}</text>
              <text x={b.x + 69} y="84" textAnchor="middle" className={`${i === 1 ? TXT_INV : TXT_MUTED} text-[9px] font-mono`}>{b.s}</text>
              {i < 3 && <line x1={b.x + 138} y1="72" x2={b.x + 154} y2="72" className={LINE} strokeWidth="1.4" />}
            </g>
          ))}
          <text x="320" y="132" textAnchor="middle" className={`${TXT_MUTED} text-[9.5px] font-mono`}>
            X.509v3 Fields: Version · Serial No · Sig Algo · Issuer · Validity · Subject · Public Key · Extensions
          </text>
        </svg>
      );

    case "tls-handshake":
      return (
        <svg viewBox="0 0 640 195" className={frameCls}>
          <text x="16" y="20" className={`${TXT_MUTED} text-[10px] font-mono font-bold tracking-widest`}>
            TLS 4-PHASE HANDSHAKE &amp; RECORD PROTOCOL STACK
          </text>
          <rect x="20" y="34" width="166" height="146" rx="6" className={BOX_ALT} strokeWidth="1.2" />
          <text x="103" y="54" textAnchor="middle" className={`${TXT} text-[10.5px] font-mono font-bold`}>TLS STACK</text>
          <rect x="32" y="64" width="142" height="28" rx="4" className={BOX} strokeWidth="1" />
          <text x="103" y="82" textAnchor="middle" className={`${TXT} text-[9px] font-mono`}>Handshake · CCS · Alert</text>
          <rect x="32" y="98" width="142" height="28" rx="4" className={BOX_INV} strokeWidth="1" />
          <text x="103" y="116" textAnchor="middle" className={`${TXT_INV} text-[9.5px] font-mono font-bold`}>TLS Record Protocol</text>
          <rect x="32" y="132" width="142" height="34" rx="4" className={BOX} strokeWidth="1" />
          <text x="103" y="153" textAnchor="middle" className={`${TXT} text-[9.5px] font-mono`}>TCP → IP</text>

          <rect x="204" y="34" width="418" height="146" rx="6" className={BOX} strokeWidth="1.2" />
          <text x="413" y="54" textAnchor="middle" className={`${TXT} text-[10.5px] font-mono font-bold`}>4 HANDSHAKE PHASES (Client ↔ Server)</text>
          <text x="220" y="78" className={`${TXT} text-[9.5px] font-mono font-semibold`}>Phase 1:</text>
          <text x="282" y="78" className={`${TXT_MUTED} text-[9.5px] font-mono`}>client_hello ↔ server_hello (Version, Random, CipherSuite)</text>
          <text x="220" y="102" className={`${TXT} text-[9.5px] font-mono font-semibold`}>Phase 2:</text>
          <text x="282" y="102" className={`${TXT_MUTED} text-[9.5px] font-mono`}>Server certificate, server_key_exchange, server_hello_done</text>
          <text x="220" y="126" className={`${TXT} text-[9.5px] font-mono font-semibold`}>Phase 3:</text>
          <text x="282" y="126" className={`${TXT_MUTED} text-[9.5px] font-mono`}>client_key_exchange (pre-master / DH), optional cert_verify</text>
          <text x="220" y="150" className={`${TXT} text-[9.5px] font-mono font-semibold`}>Phase 4:</text>
          <text x="282" y="150" className={`${TXT_MUTED} text-[9.5px] font-mono`}>change_cipher_spec + finished ↔ change_cipher_spec + finished</text>
          <text x="413" y="170" textAnchor="middle" className={`${TXT} text-[9px] font-mono`}>Record Steps: Fragment (≤16KB) → Compress → HMAC → Encrypt → Header</text>
        </svg>
      );

    case "esp-modes":
      return (
        <svg viewBox="0 0 640 175" className={frameCls}>
          <text x="16" y="20" className={`${TXT_MUTED} text-[10px] font-mono font-bold tracking-widest`}>
            IPSEC ESP: TRANSPORT MODE VS. TUNNEL MODE (RFC 4303)
          </text>
          <text x="18" y="46" className={`${TXT} text-[10px] font-mono font-bold`}>1. Transport Mode (Host-to-Host):</text>
          <rect x="18" y="54" width="94" height="32" rx="3" className={BOX} strokeWidth="1.1" />
          <text x="65" y="74" textAnchor="middle" className={`${TXT} text-[9.5px] font-mono`}>Orig IP Hdr</text>
          <rect x="114" y="54" width="90" height="32" rx="3" className={BOX_ALT} strokeWidth="1.1" />
          <text x="159" y="74" textAnchor="middle" className={`${TXT} text-[9.5px] font-mono`}>ESP Hdr (SPI)</text>
          <rect x="206" y="54" width="210" height="32" rx="3" className={BOX_INV} strokeWidth="1.1" />
          <text x="311" y="74" textAnchor="middle" className={`${TXT_INV} text-[9.5px] font-mono font-bold`}>TCP/UDP + Data (Encrypted)</text>
          <rect x="418" y="54" width="90" height="32" rx="3" className={BOX_ALT} strokeWidth="1.1" />
          <text x="463" y="74" textAnchor="middle" className={`${TXT} text-[9.5px] font-mono`}>ESP Trailer</text>
          <rect x="510" y="54" width="110" height="32" rx="3" className={BOX} strokeWidth="1.1" />
          <text x="565" y="74" textAnchor="middle" className={`${TXT} text-[9.5px] font-mono`}>ESP ICV (Auth)</text>

          <text x="18" y="112" className={`${TXT} text-[10px] font-mono font-bold`}>2. Tunnel Mode (VPN Gateway-to-Gateway):</text>
          <rect x="18" y="120" width="82" height="32" rx="3" className={BOX} strokeWidth="1.1" />
          <text x="59" y="140" textAnchor="middle" className={`${TXT} text-[9px] font-mono`}>New IP Hdr</text>
          <rect x="102" y="120" width="76" height="32" rx="3" className={BOX_ALT} strokeWidth="1.1" />
          <text x="140" y="140" textAnchor="middle" className={`${TXT} text-[9px] font-mono`}>ESP Hdr</text>
          <rect x="180" y="120" width="84" height="32" rx="3" className={BOX_INV} strokeWidth="1.1" />
          <text x="222" y="140" textAnchor="middle" className={`${TXT_INV} text-[9px] font-mono`}>Orig IP Hdr</text>
          <rect x="266" y="120" width="166" height="32" rx="3" className={BOX_INV} strokeWidth="1.1" />
          <text x="349" y="140" textAnchor="middle" className={`${TXT_INV} text-[9px] font-mono font-bold`}>Payload (Encrypted)</text>
          <rect x="434" y="120" width="82" height="32" rx="3" className={BOX_ALT} strokeWidth="1.1" />
          <text x="475" y="140" textAnchor="middle" className={`${TXT} text-[9px] font-mono`}>ESP Trailer</text>
          <rect x="518" y="120" width="102" height="32" rx="3" className={BOX} strokeWidth="1.1" />
          <text x="569" y="140" textAnchor="middle" className={`${TXT} text-[9px] font-mono`}>ESP ICV</text>
        </svg>
      );

    case "stego-pipeline":
      return (
        <svg viewBox="0 0 640 165" className={frameCls}>
          <text x="16" y="20" className={`${TXT_MUTED} text-[10px] font-mono font-bold tracking-widest`}>
            DATA HIDING (STEGANOGRAPHY) EMBEDDING &amp; EXTRACTION PIPELINE
          </text>
          <rect x="16" y="42" width="112" height="58" rx="6" className={BOX} strokeWidth="1.2" />
          <text x="72" y="62" textAnchor="middle" className={`${TXT} text-[10px] font-semibold`}>Secret Data</text>
          <text x="72" y="77" textAnchor="middle" className={`${TXT_MUTED} text-[9px] font-mono`}>+ Cover Object</text>
          <text x="72" y="91" textAnchor="middle" className={`${TXT_MUTED} text-[8.5px] font-mono`}>(+ Stego-key)</text>
          <line x1="128" y1="71" x2="158" y2="71" className={LINE} strokeWidth="1.4" />
          <rect x="158" y="42" width="126" height="58" rx="6" className={BOX_INV} strokeWidth="1.2" />
          <text x="221" y="66" textAnchor="middle" className={`${TXT_INV} text-[10.5px] font-semibold`}>Encoding</text>
          <text x="221" y="82" textAnchor="middle" className={`${TXT_INV} text-[9px] font-mono`}>Hide in cover holes</text>
          <line x1="284" y1="71" x2="314" y2="71" className={LINE} strokeWidth="1.4" />
          <rect x="314" y="42" width="118" height="58" rx="6" className={BOX_ALT} strokeWidth="1.2" />
          <text x="373" y="66" textAnchor="middle" className={`${TXT} text-[10.5px] font-semibold`}>Stego Cover</text>
          <text x="373" y="82" textAnchor="middle" className={`${TXT_MUTED} text-[9px] font-mono`}>Same size, innocent</text>
          <line x1="432" y1="71" x2="462" y2="71" className={LINE} strokeWidth="1.4" />
          <rect x="462" y="42" width="160" height="58" rx="6" className={BOX} strokeWidth="1.2" />
          <text x="542" y="66" textAnchor="middle" className={`${TXT} text-[10.5px] font-semibold`}>Decoding + Key</text>
          <text x="542" y="82" textAnchor="middle" className={`${TXT_MUTED} text-[9px] font-mono`}>Secret Data (or Yes/No)</text>
          <text x="320" y="132" textAnchor="middle" className={`${TXT_MUTED} text-[9.5px] font-mono`}>
            Trade-off: Embedding Capacity (bpb) ↔ Invisibility / Undetectability ↔ Robustness
          </text>
        </svg>
      );

    case "mimic-cfg":
      return (
        <svg viewBox="0 0 640 165" className={frameCls}>
          <text x="16" y="20" className={`${TXT_MUTED} text-[10px] font-mono font-bold tracking-widest`}>
            MIMIC FUNCTION (CONTEXT-FREE GRAMMAR) TEXT STEGANOGRAPHY
          </text>
          <rect x="18" y="44" width="136" height="62" rx="6" className={BOX_ALT} strokeWidth="1.2" />
          <text x="86" y="67" textAnchor="middle" className={`${TXT} text-[10.5px] font-semibold`}>Secret Bits</text>
          <text x="86" y="86" textAnchor="middle" className={`${TXT} text-[11px] font-mono font-bold`}>0 | 10 | 01 | 1 | 0</text>
          <line x1="154" y1="75" x2="188" y2="75" className={LINE} strokeWidth="1.4" />
          <rect x="188" y="38" width="224" height="74" rx="6" className={BOX_INV} strokeWidth="1.2" />
          <text x="300" y="58" textAnchor="middle" className={`${TXT_INV} text-[10.5px] font-semibold`}>Mimic Function (Unambiguous CFG)</text>
          <text x="300" y="76" textAnchor="middle" className={`${TXT_INV} text-[9px] font-mono`}>0 → &quot;the size&quot; · 10 → &quot;large&quot; · 01 → &quot;ladder&quot;</text>
          <text x="300" y="94" textAnchor="middle" className={`${TXT_INV} text-[9px] font-mono`}>1 → &quot;was&quot; · 0 → &quot;waiting&quot;</text>
          <line x1="412" y1="75" x2="446" y2="75" className={LINE} strokeWidth="1.4" />
          <rect x="446" y="44" width="176" height="62" rx="6" className={BOX} strokeWidth="1.2" />
          <text x="534" y="67" textAnchor="middle" className={`${TXT} text-[10.5px] font-semibold`}>Innocuous Cover Text</text>
          <text x="534" y="86" textAnchor="middle" className={`${TXT_MUTED} text-[9px] font-mono`}>&quot;The large ladder was waiting.&quot;</text>
          <text x="320" y="140" textAnchor="middle" className={`${TXT_MUTED} text-[9.5px] font-mono`}>
            Decoder parses sentence back through CFG productions to recover exact secret bits
          </text>
        </svg>
      );

    default:
      return null;
  }
}
