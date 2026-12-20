import type { Challenge } from "../models/Challenge";

export const challenges: Challenge[] = [
  {
    id: "perfect-competition-profit-max",
    title: "Find the Competitive Output",
    description:
      "Adjust production until price is approximately equal to marginal cost. In perfect competition, the profit-maximizing firm produces where P = MR = MC.",
    marketStructure: "Perfect Competition",
    status: "Not Started",
    successMessage:
      "Excellent. You found the competitive firm's profit-maximizing output where P ≈ MR ≈ MC.",
  },
  {
    id: "perfect-competition-positive-profit",
    title: "Operate Profitably as a Price Taker",
    description:
      "Earn a positive economic profit without changing the market price. Focus on choosing an efficient production level because a perfectly competitive firm is a price taker.",
    marketStructure: "Perfect Competition",
    status: "Not Started",
    successMessage:
      "You earned a positive profit while accepting the market price. In perfect competition, firms compete mainly through efficient production decisions rather than price-setting power.",
  },
  {
    id: "perfect-competition-avoid-overproduction",
    title: "Avoid Overproduction",
    description:
      "Choose production so that at least 90% of what you produce is sold while still earning a positive profit.",
    marketStructure: "Perfect Competition",
    status: "Not Started",
    successMessage:
      "You matched output closely to demand and remained profitable. Producing units that cannot be sold still creates costs, so efficient quantity decisions matter.",
  },

  {
    id: "monopolistic-brand-builder",
    title: "Build a Stronger Brand",
    description:
      "Use advertising to raise brand strength to at least 25 while keeping the firm profitable.",
    marketStructure: "Monopolistic Competition",
    status: "Not Started",
    successMessage:
      "Your advertising strengthened the brand while the firm remained profitable. Product differentiation can shift demand outward, but advertising must create enough value to justify its cost.",
  },
  {
    id: "monopolistic-entry",
    title: "Experience Market Entry",
    description:
      "Earn positive economic profit and observe how profits attract new differentiated competitors into the market.",
    marketStructure: "Monopolistic Competition",
    status: "Not Started",
    successMessage:
      "New competitors entered the market. Your economic profit attracted entry, increasing substitutes and shifting demand for your firm inward.",
  },
  {
    id: "monopolistic-profitable-differentiation",
    title: "Profit From Differentiation",
    description:
      "Earn a positive profit while maintaining brand strength above its baseline level of 20.",
    marketStructure: "Monopolistic Competition",
    status: "Not Started",
    successMessage:
      "You used product differentiation to support demand and still covered the cost of production and advertising. Differentiation creates some market power, but it is not free.",
  },

  {
    id: "oligopoly-stable-pricing",
    title: "Maintain Stable Rivalry",
    description:
      "Earn a positive profit while keeping price-war pressure at or below 0.5 and avoiding an aggressive rival reaction.",
    marketStructure: "Oligopoly",
    status: "Not Started",
    successMessage:
      "You remained profitable without destabilizing the market. Oligopoly firms must consider how rivals will react before making aggressive pricing moves.",
  },
  {
    id: "oligopoly-strategy",
    title: "Compete Without a Price War",
    description:
      "Create a positive price advantage over rivals while keeping price-war pressure below 2.0.",
    marketStructure: "Oligopoly",
    status: "Not Started",
    successMessage:
      "You gained a strategic price advantage without triggering a price war. Oligopoly decisions depend on how rival firms respond.",
  },
  {
    id: "oligopoly-calm-price-war",
    title: "Calm a Price War",
    description:
      "Reduce price-war pressure to 0.5 or lower while earning a positive profit. Sometimes the best strategic move is to stop escalating.",
    marketStructure: "Oligopoly",
    status: "Not Started",
    successMessage:
      "You reduced competitive escalation and returned the market toward stability. Strategic restraint can protect profits when repeated price cutting would hurt every firm.",
  },

  {
    id: "monopoly-profit-max",
    title: "Find the Monopoly Output",
    description:
      "Adjust production until marginal revenue is approximately equal to marginal cost.",
    marketStructure: "Monopoly",
    status: "Not Started",
    successMessage:
      "Excellent. You found the monopoly profit-maximizing output where MR ≈ MC. The corresponding price is determined from the market demand curve.",
  },
  {
    id: "monopoly-market-power",
    title: "Use Market Power Profitably",
    description:
      "Earn a positive profit while charging a price above the average market price and still selling output.",
    marketStructure: "Monopoly",
    status: "Not Started",
    successMessage:
      "You used monopoly market power to charge above the benchmark market price while still attracting buyers. Market power is constrained by the demand curve.",
  },
  {
    id: "monopoly-avoid-overproduction",
    title: "Match Monopoly Output to Demand",
    description:
      "Sell at least 90% of the quantity you produce while earning a positive profit.",
    marketStructure: "Monopoly",
    status: "Not Started",
    successMessage:
      "You avoided producing large quantities that consumers were unwilling to buy. Even a monopolist faces demand constraints and must choose output carefully.",
  },
];
