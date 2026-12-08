import JSZip from "jszip";
import { PlanId, SubjectPack } from "@/types/study";

const LEVEL_RANK: Record<PlanId, number> = {
  "5h": 1,
  "12h": 2,
  "24h": 3,
};

export function isQuestionInLevel(qLevel: PlanId, selectedLevel: PlanId): boolean {
  return LEVEL_RANK[qLevel] <= LEVEL_RANK[selectedLevel];
}

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function highlightHtmlKeywords(text: string, keywords: string[]): string {
  let out = escapeHtml(text);
  const sorted = keywords.slice().sort((a, b) => b.length - a.length);
  for (const kw of sorted) {
    if (!kw.trim()) continue;
    const escaped = kw.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    const re = new RegExp(`(${escaped})`, "gi");
    out = out.replace(re, "<mark>$1</mark>");
  }
  return out;
}

export async function downloadModulesZip(
  pack: SubjectPack,
  selectedModules: number[],
  selectedLevel: PlanId
): Promise<void> {
  const zip = new JSZip();
  const mods = pack.modules.filter((m) => selectedModules.includes(m.id));
  const includedQuestions = pack.questions.filter(
    (q) => selectedModules.includes(q.module) && isQuestionInLevel(q.level, selectedLevel)
  );

  // 1. Summary README
  const summaryLines = [
    `${pack.code} — ${pack.title}`,
    `Level: ${selectedLevel.toUpperCase()} (${pack.plans[selectedLevel]?.targetScore || ""})`,
    `Selected Modules: ${mods.map((m) => `M${m.id} (${m.shortTitle})`).join(", ")}`,
    `Questions Included: ${includedQuestions.length}`,
    "",
    "VTU EVALUATOR 10-MARK RUBRIC:",
    "- Diagram / Architecture / Graph: 3–4 Marks",
    "- Core Definition & Working Steps: 2–3 Marks",
    "- Technical Keywords & Comparisons: 3–4 Marks",
  ];
  zip.file("00-STUDY-PLAN-SUMMARY.txt", summaryLines.join("\n"));

  // 2. Module Markdown + Printable HTML files
  const diagramFiles = new Set<string>();

  for (const mod of mods) {
    const modQs = includedQuestions
      .filter((q) => q.module === mod.id)
      .sort((a, b) => b.crossPaperCount - a.crossPaperCount);

    const mdLines = [
      `# Module ${mod.id}: ${mod.title}`,
      `Source: ${mod.textbookRef}`,
      mod.isEasyModule ? `Badge: EASY MODULE — ${mod.easyReason}` : "",
      "",
    ];

    const htmlSections: string[] = [];

    for (const q of modQs) {
      mdLines.push(`## [${q.crossPaperCount}/${q.totalPapersInDataset} Papers | ${q.marksRange}M] ${q.topic}`);
      mdLines.push(`**Question:** ${q.question}`);
      mdLines.push(`**Source:** ${q.textbookCitation}`);
      mdLines.push(`**Keywords:** ${q.keywords.join(", ")}`);
      if (q.crashFormula) mdLines.push(`**Formula:** \`${q.crashFormula}\``);
      mdLines.push("", "### 5h Crash Bullets");
      q.crashBullets.forEach((b, idx) => mdLines.push(`${idx + 1}. ${b}`));
      mdLines.push("", "### Full 10-Mark Answer");
      mdLines.push(q.fullAnswer.definition, "");
      q.fullAnswer.workingSteps.forEach((s) => mdLines.push(s));
      if (q.fullAnswer.mathOrCode) {
        mdLines.push("", "```", q.fullAnswer.mathOrCode, "```");
      }
      mdLines.push("", "---", "");

      for (const img of q.diagramImages || []) {
        diagramFiles.add(img.src);
      }

      htmlSections.push(`
        <article class="card">
          <div class="meta">M${q.module} · ${q.crossPaperCount}/${q.totalPapersInDataset} PAPERS · ${q.marksRange}M · ${escapeHtml(q.textbookCitation)}</div>
          <h2>${escapeHtml(q.topic)}</h2>
          <p class="q">${escapeHtml(q.question)}</p>
          ${q.crashFormula ? `<pre class="formula">${escapeHtml(q.crashFormula)}</pre>` : ""}
          <h3>5h Crash Points</h3>
          <ul>${q.crashBullets.map((b) => `<li>${highlightHtmlKeywords(b, q.keywords)}</li>`).join("")}</ul>
          <h3>Full 10-Mark Evaluator Format</h3>
          <p>${highlightHtmlKeywords(q.fullAnswer.definition, q.keywords)}</p>
          ${q.fullAnswer.workingSteps.map((s) => `<p>${highlightHtmlKeywords(s, q.keywords)}</p>`).join("")}
          ${q.fullAnswer.mathOrCode ? `<pre class="code">${escapeHtml(q.fullAnswer.mathOrCode)}</pre>` : ""}
          ${(q.diagramImages || [])
            .map(
              (d) =>
                `<figure><img src="diagrams/${d.src.split("/").pop()}" alt="${escapeHtml(d.caption)}" /><figcaption>${escapeHtml(d.caption)}</figcaption></figure>`
            )
            .join("")}
        </article>
      `);
    }

    zip.file(`Module-${mod.id}-${mod.shortTitle.replace(/[^a-zA-Z0-9]+/g, "-")}.md`, mdLines.join("\n"));
    zip.file(
      `Module-${mod.id}-${mod.shortTitle.replace(/[^a-zA-Z0-9]+/g, "-")}.html`,
      `<!doctype html><html><head><meta charset="utf-8"><title>${pack.code} M${mod.id}</title>
      <style>
        body{font-family:system-ui,sans-serif;max-width:960px;margin:32px auto;padding:0 20px;color:#0a0a0a;background:#fff;line-height:1.6}
        .card{border:1px solid #d4d4d4;border-radius:10px;padding:20px;margin:20px 0}
        .meta{font-family:monospace;font-size:12px;color:#525252;text-transform:uppercase}
        mark{background:#0a0a0a;color:#fff;padding:1px 5px;border-radius:3px;font-weight:600}
        pre{background:#f5f5f5;padding:12px;border-radius:6px;overflow-x:auto;font-size:12px}
        img{max-width:100%;border:1px solid #e5e5e5;border-radius:6px;margin-top:8px}
        figcaption{font-size:12px;color:#525252;margin-top:4px}
      </style></head><body>
      <h1>${pack.code} — Module ${mod.id}: ${escapeHtml(mod.title)}</h1>
      ${htmlSections.join("\n")}
      </body></html>`
    );
  }

  // 3. Fetch textbook diagram PNGs into diagrams/
  for (const src of diagramFiles) {
    try {
      const resp = await fetch(src);
      if (resp.ok) {
        const buf = await resp.arrayBuffer();
        const fname = src.split("/").pop() || "diagram.png";
        zip.file(`diagrams/${fname}`, buf);
      }
    } catch {
      // Skip unreachable diagram asset gracefully
    }
  }

  // 4. Past Papers markdown
  if (pack.papers.length > 0) {
    const pyqLines = [`# ${pack.code} — Verified Previous Year Papers (${pack.papers.length})`, ""];
    for (const p of pack.papers) {
      pyqLines.push(`## ${p.title} (${p.scheme})`);
      for (const fq of p.questions) {
        for (const sq of fq.subQuestions) {
          pyqLines.push(`- **${fq.qNo}(${sq.part}) [${sq.marks}M]:** ${sq.prompt}`);
        }
      }
      pyqLines.push("");
    }
    zip.file("PYQ-All-Papers.md", pyqLines.join("\n"));
  }

  const blob = await zip.generateAsync({ type: "blob" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `${pack.code}-${selectedLevel}-Modules-${selectedModules.join("_")}.zip`;
  a.click();
  URL.revokeObjectURL(url);
}
