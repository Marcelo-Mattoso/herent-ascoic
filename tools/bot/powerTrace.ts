/** Eventos novos registrados no executor, nunca usados para decidir ações. */
import type { AbilityExecutionEvidence } from "@/core/abilities/trace";

/** A lista é limitada a 512 eventos. Percorrer só os novos evita custo quadrático. */
export function newExecutedPowerTraces(
  previousSequence: number, events: readonly AbilityExecutionEvidence[] | undefined,
): readonly AbilityExecutionEvidence[] {
  if (!events?.length) return [];
  const fresh: AbilityExecutionEvidence[] = [];
  for (let i = events.length - 1; i >= 0; i--) {
    const event = events[i]!;
    if (event.sequence <= previousSequence) break;
    // Não atribuir a um herói um poder homônimo concedido por artefato.
    if (event.sourceCardId.startsWith("hero_") && event.outcome !== "pending_choice")
      fresh.push(event);
  }
  return fresh.reverse();
}
