import { describe, expect, it } from "vitest";
import type { GameState } from "@/core/state/gameState";
import { zoneViolation } from "@/core/state/zones";
import { playGame, setupFromSeed } from "../bot/play";
import { checkZones } from "../bot/invariants";

function assertZones(state: GameState, where: string): void {
	expect(zoneViolation(state.engine), where).toBeNull();
}

// Seed 8 needs more than the default 15s on some V8 coverage runners (~12.6s best run).
// The 4,000-step budget and all invariant assertions remain unchanged.
// Validate live legal flows, not actions persisted under obsolete combat rules.
describe("instâncias em exatamente uma zona em partidas do bot", () => {
	for (const seed of Array.from({ length: 30 }, (_, i) => i + 1)) {
		it(`seed ${seed}`, () => {
			const result = playGame(setupFromSeed(seed), 4000, (state, action) =>
				assertZones(state, `seed ${seed} ${action.type}`),
			);
			expect(checkZones(result.final)).toBeNull();
		}, seed === 8 ? 45_000 : undefined);
	}
});
