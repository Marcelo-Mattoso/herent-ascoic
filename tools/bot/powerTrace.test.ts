import { describe, expect, it } from "vitest";
import type { AbilityExecutionEvidence } from "@/core/abilities/trace";
import { newExecutedPowerTraces } from "./powerTrace";

const ev = (sequence: number, sourceCardId: string,
  outcome: AbilityExecutionEvidence["outcome"] = "executed"): AbilityExecutionEvidence => ({
  sequence, sourceCardId, outcome, abilityId: "power_supreme_rift_rune",
  grantId: sourceCardId + ":power_supreme_rift_rune",
  trigger: "evt_roll", targets: [], declaredKinds: ["i_set_die"], hpDelta: {},
});
describe("P0.3: proveniência de poderes", () => {
  it("seleciona somente eventos novos do herói, não os de artefatos", () => {
    const events = [ev(8, "hero_crimson_rune_mage"), ev(9, "artifact_lost_forge_hammer"),
      ev(10, "hero_crimson_rune_mage", "pending_choice"), ev(11, "hero_crimson_rune_mage")];
    expect(newExecutedPowerTraces(8, events).map(e => e.sequence)).toEqual([11]);
    expect(newExecutedPowerTraces(11, events)).toEqual([]);
  });
});
