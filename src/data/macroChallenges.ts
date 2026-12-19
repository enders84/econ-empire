import type { MacroChallenge } from "../models/MacroChallenge";

export const macroChallenges: MacroChallenge[] = [
  {
    id: "fight-recession",
    title: "Fight a Recession",
    concept: "Expansionary Policy",
    lesson:
      "When aggregate demand is weak, lower interest rates or expansionary fiscal policy can support consumption, investment, and output. The tradeoff is that stronger demand can also increase inflation or debt.",
    goal:
      "Reach positive quarterly GDP growth while keeping unemployment at or below 7% and inflation below 5%.",
    successMessage:
      "You restored positive growth without allowing unemployment or inflation to move into dangerous territory. This demonstrates how expansionary policy can stabilize aggregate demand.",
  },
  {
    id: "control-inflation",
    title: "Control Inflation",
    concept: "Contractionary Policy",
    lesson:
      "High inflation reduces purchasing power. Higher interest rates or tighter fiscal policy can cool aggregate demand, but excessive tightening can weaken investment and employment.",
    goal:
      "Bring inflation to 3% or lower while keeping unemployment below 8%.",
    successMessage:
      "You reduced inflation while avoiding severe labor-market damage. That is the central challenge of contractionary stabilization policy.",
  },
  {
    id: "full-employment",
    title: "Approach Full Employment",
    concept: "Unemployment and the Business Cycle",
    lesson:
      "A healthy labor market has low unemployment without an overheating economy. Policies that raise aggregate demand can reduce cyclical unemployment, but too much demand may create inflation.",
    goal:
      "Reach unemployment of 5% or lower while keeping inflation at or below 4%.",
    successMessage:
      "You achieved a strong labor market without excessive inflation, illustrating the balance policymakers seek between employment and price stability.",
  },
  {
    id: "balance-budget",
    title: "Balance the Budget",
    concept: "Fiscal Policy",
    lesson:
      "Government deficits can support the economy during weak periods, but persistent deficits add to public debt. Taxes and spending both affect the budget balance and aggregate demand.",
    goal:
      "Produce a quarterly budget balance of zero or a surplus while keeping GDP growth nonnegative.",
    successMessage:
      "You reached budget balance without shrinking the economy that quarter. This shows the fiscal tradeoff between stabilization and government finances.",
  },
  {
    id: "debt-sustainability",
    title: "Protect Debt Sustainability",
    concept: "Debt-to-GDP",
    lesson:
      "Debt-to-GDP compares public debt with the economy's capacity to support it. Debt can become more manageable through stronger growth, smaller deficits, or both.",
    goal:
      "Keep debt-to-GDP at or below 70% while maintaining positive GDP growth.",
    successMessage:
      "You combined economic growth with a sustainable debt burden. Debt sustainability depends on both fiscal choices and the size of the economy.",
  },
  {
    id: "soft-landing",
    title: "Engineer a Soft Landing",
    concept: "Monetary Stabilization",
    lesson:
      "A soft landing occurs when policymakers cool inflation and an overheating economy without causing a recession. It requires careful adjustment rather than extreme policy moves.",
    goal:
      "Achieve inflation between 1.5% and 3.5%, unemployment at or below 6%, and a business cycle that is not in Recession.",
    successMessage:
      "You kept inflation near a stable range while preserving employment and avoiding recession—the basic idea behind a macroeconomic soft landing.",
  },
  {
    id: "trade-balance",
    title: "Improve the Trade Balance",
    concept: "Net Exports and Trade Policy",
    lesson:
      "Net exports equal exports minus imports and are part of GDP. Tariffs can alter trade flows, but they can also affect prices, efficiency, and international activity.",
    goal:
      "Reach exports greater than or equal to imports while keeping inflation below 5%.",
    successMessage:
      "You achieved nonnegative net exports without excessive inflation. The result highlights how trade policy can affect both GDP and domestic prices.",
  },
  {
    id: "election-ready",
    title: "Build an Election-Ready Economy",
    concept: "Economic Performance and Public Approval",
    lesson:
      "Voters often respond to growth, inflation, unemployment, and their overall perception of economic management. Economic stabilization therefore has political as well as economic consequences.",
    goal:
      "Reach approval of at least 55%, positive GDP growth, inflation below 5%, and unemployment below 7%.",
    successMessage:
      "You built a broadly healthy economy with strong public support. The challenge connects macroeconomic outcomes with political accountability.",
  },
];
