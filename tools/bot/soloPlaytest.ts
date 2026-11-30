/** Resumo curto do playtest SOLO: observação, nunca aprovação/balanceamento automático. */
import type { DungeonReportData } from "./dungeonReportHtml";
import { classifyTrial } from "./dungeonBenchmark";

const names: Readonly<Record<string, string>> = {
  very_easy: "Muito Fácil", easy: "Fácil", normal: "Normal",
  hard: "Difícil", nightmare: "Pesadelo",
};

/** Uma célula por herói, dificuldade, expansão e perfil; impasse nunca vira derrota. */
export function renderSoloPlaytestMarkdown(report: DungeonReportData): string {
  const result = [
    "# Playtest rápido — heróis solo",
    "",
    "Objetivo: verificar jogabilidade básica. As metas são referências, não critérios de reprovação.",
    "V = vitórias; D = derrotas; I = impasses (investigações futuras).",
    "Todos os jogos são de UM herói; sem grupos, campanha ou ajustes de balanceamento.",
    "Execução: " + report.generatedAt + "; partidas: " + report.completed + "/" + report.expected + ".",
    "",
  ];
  const index = new Map(report.summaries.map(s => [
    [s.expansionId, s.profile, s.heroId, s.difficulty].join("|"), s,
  ] as const));
  for (const expansion of report.options.expansions) {
    for (const profile of report.options.profiles) {
      result.push("## " + (report.expansionNames?.[expansion] ?? expansion) +
        " — " + profile, "");
      result.push("| Herói | " + report.options.difficulties.map(d => names[d] ?? d).join(" | ") + " |");
      result.push("|---|" + report.options.difficulties.map(() => "---:|").join(""));
      for (const hero of report.options.heroes) {
        const cells = report.options.difficulties.map(difficulty => {
          const row = index.get([expansion, profile, hero, difficulty].join("|"));
          return row && row.games > 0
            ? row.victories + " V / " + row.defeats + " D / " + row.stalls +
              " I (" + row.games + ")"
            : "—";
        });
        const heroName = report.summaries.find(s => s.heroId === hero)?.heroName ?? hero;
        result.push("| " + heroName.replaceAll("|", "/") + " | " + cells.join(" | ") + " |");
      }
      result.push("");
    }
  }
  return result.join("\n") + "\n";
}
