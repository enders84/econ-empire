import type { GameState } from "../../models/GameState";
import type { MacroChallenge } from "../../models/MacroChallenge";

function latestGrowth(state: GameState): number {
  const latest =
    state.history[state.history.length - 1];

  return latest?.gdpGrowth ?? 0;
}

export function evaluateMacroChallenge(
  challenge: MacroChallenge,
  state: GameState,
): boolean {
  const growth = latestGrowth(state);

  switch (challenge.id) {
    case "fight-recession":
      return (
        growth > 0 &&
        state.economy.unemployment <= 7 &&
        state.economy.inflation < 5
      );

    case "control-inflation":
      return (
        state.economy.inflation <= 3 &&
        state.economy.unemployment < 8
      );

    case "full-employment":
      return (
        state.economy.unemployment <= 5 &&
        state.economy.inflation <= 4
      );

    case "balance-budget":
      return (
        state.treasury.budgetBalance >= 0 &&
        growth >= 0
      );

    case "debt-sustainability":
      return (
        state.treasury.debtToGdp <= 70 &&
        growth > 0
      );

    case "soft-landing":
      return (
        state.economy.inflation >= 1.5 &&
        state.economy.inflation <= 3.5 &&
        state.economy.unemployment <= 6 &&
        state.economy.businessCycle !== "Recession"
      );

    case "trade-balance":
      return (
        state.economy.exports >=
          state.economy.imports &&
        state.economy.inflation < 5
      );

    case "election-ready":
      return (
        state.politics.approval >= 55 &&
        growth > 0 &&
        state.economy.inflation < 5 &&
        state.economy.unemployment < 7
      );

    default:
      return false;
  }
}
