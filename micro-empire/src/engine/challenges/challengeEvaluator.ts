import type { GameState } from "../../models/GameState";
import type { Challenge } from "../../models/Challenge";

import { calculateCosts } from "../firm/calculateCosts";
import { calculateMarginalRevenue } from "../firm/calculateMarginalRevenue";

function soldShare(state: GameState): number {
  if (state.firm.production <= 0) {
    return 0;
  }

  return (
    state.firm.unitsSold /
    state.firm.production
  );
}

export function evaluateChallenge(
  challenge: Challenge,
  state: GameState,
): boolean {
  if (
    state.market.structure !==
    challenge.marketStructure
  ) {
    return false;
  }

  if (
    challenge.id ===
    "perfect-competition-profit-max"
  ) {
    const costs = calculateCosts(
      state.firm.production,
      state.firm.fixedCosts,
    );

    const difference = Math.abs(
      state.market.averageMarketPrice -
        costs.marginalCost,
    );

    return difference <= 0.15;
  }

  if (
    challenge.id ===
    "perfect-competition-positive-profit"
  ) {
    return (
      state.firm.profit > 0 &&
      state.firm.unitsSold > 0
    );
  }

  if (
    challenge.id ===
    "perfect-competition-avoid-overproduction"
  ) {
    return (
      state.firm.profit > 0 &&
      soldShare(state) >= 0.9
    );
  }

  if (
    challenge.id ===
    "monopolistic-brand-builder"
  ) {
    return (
      state.firm.brandStrength >= 25 &&
      state.firm.profit > 0
    );
  }

  if (
    challenge.id ===
    "monopolistic-entry"
  ) {
    return state.market.firmsEntered > 0;
  }

  if (
    challenge.id ===
    "monopolistic-profitable-differentiation"
  ) {
    return (
      state.firm.brandStrength > 20 &&
      state.firm.profit > 0
    );
  }

  if (
    challenge.id ===
    "oligopoly-stable-pricing"
  ) {
    return (
      state.firm.profit > 0 &&
      state.market.priceWarPressure <= 0.5 &&
      state.market.rivalReaction !==
        "Aggressive Match" &&
      state.market.rivalReaction !==
        "Price War"
    );
  }

  if (
    challenge.id ===
    "oligopoly-strategy"
  ) {
    const rivalPrice = Math.max(
      state.market.rivalPrice,
      0.01,
    );

    const playerPrice = Math.max(
      state.firm.price,
      0.01,
    );

    return (
      playerPrice < rivalPrice &&
      state.market.priceWarPressure < 2
    );
  }

  if (
    challenge.id ===
    "oligopoly-calm-price-war"
  ) {
    return (
      state.market.priceWarPressure <= 0.5 &&
      state.firm.profit > 0
    );
  }

  if (
    challenge.id ===
    "monopoly-profit-max"
  ) {
    const quantity =
      state.firm.production;

    const marginalRevenue =
      calculateMarginalRevenue(
        state,
        quantity,
      );

    const costs = calculateCosts(
      quantity,
      state.firm.fixedCosts,
    );

    return (
      Math.abs(
        marginalRevenue -
          costs.marginalCost,
      ) <= 0.15
    );
  }

  if (
    challenge.id ===
    "monopoly-market-power"
  ) {
    return (
      state.firm.profit > 0 &&
      state.firm.price >
        state.market.averageMarketPrice &&
      state.firm.unitsSold > 0
    );
  }

  if (
    challenge.id ===
    "monopoly-avoid-overproduction"
  ) {
    return (
      state.firm.profit > 0 &&
      soldShare(state) >= 0.9
    );
  }

  return false;
}
