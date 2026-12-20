import type { MacroLesson } from "../models/MacroLesson";

export const macroLessons: MacroLesson[] = [
  {
    id: "gdp",
    title: "GDP and Aggregate Output",
    subtitle: "How economists measure total production",
    coreIdea:
      "Gross Domestic Product measures the market value of final goods and services produced within an economy. In this game, GDP follows the expenditure identity C + I + G + (X - M).",
    keyRelationships: [
      "Consumption, investment, government spending, and net exports all contribute to aggregate demand.",
      "GDP growth compares current output with previous output.",
      "Potential GDP represents the economy's sustainable productive capacity.",
      "A positive output gap can signal overheating; a negative gap can signal unused capacity.",
    ],
    policyTools: [
      "Government spending can directly raise aggregate demand.",
      "Interest rates influence investment and interest-sensitive spending.",
      "Taxes affect disposable income and consumption.",
      "Tariffs can affect imports, exports, prices, and net exports.",
    ],
    example:
      "If investment falls sharply during a slowdown, lower interest rates may support borrowing and investment, helping GDP recover.",
    tryNext:
      "Start the Fight a Recession challenge and try to restore positive GDP growth without creating excessive inflation.",
  },
  {
    id: "inflation",
    title: "Inflation and Price Stability",
    subtitle: "Why rising prices matter",
    coreIdea:
      "Inflation is the sustained increase in the overall price level. Moderate inflation is usually easier to manage than very high inflation, which reduces purchasing power and can destabilize planning.",
    keyRelationships: [
      "Strong aggregate demand can create demand-pull inflation.",
      "Supply disruptions can raise prices while also weakening output.",
      "Higher interest rates usually cool demand and reduce inflationary pressure.",
      "Very aggressive tightening can raise unemployment and slow GDP growth.",
    ],
    policyTools: [
      "Raise the central bank interest rate to slow demand.",
      "Reduce government spending or increase taxes to tighten fiscal policy.",
      "Avoid over-stimulating an economy that is already near capacity.",
    ],
    example:
      "If inflation rises above target while unemployment is already low, policymakers may raise interest rates to slow borrowing and spending.",
    tryNext:
      "Start the Control Inflation challenge and lower inflation without pushing unemployment too high.",
  },
  {
    id: "unemployment",
    title: "Unemployment and Full Employment",
    subtitle: "The labor-market side of the business cycle",
    coreIdea:
      "Unemployment rises when firms need fewer workers and falls when economic activity strengthens. Policymakers try to reduce cyclical unemployment without pushing demand so high that inflation accelerates.",
    keyRelationships: [
      "Weak GDP growth often increases unemployment.",
      "Expansionary policy can reduce cyclical unemployment.",
      "Very low unemployment can coincide with stronger wage and price pressures.",
      "The inflation-unemployment tradeoff is not fixed and can change with shocks and expectations.",
    ],
    policyTools: [
      "Lower interest rates to encourage investment and demand.",
      "Increase targeted government spending during downturns.",
      "Use fiscal stimulus carefully when inflation is already elevated.",
    ],
    example:
      "During a recession, infrastructure spending can support employment directly while also increasing aggregate demand.",
    tryNext:
      "Start the Approach Full Employment challenge and reduce unemployment while keeping inflation under control.",
  },
  {
    id: "fiscal-policy",
    title: "Fiscal Policy and the Budget",
    subtitle: "Taxes, spending, deficits, and surpluses",
    coreIdea:
      "Fiscal policy uses government spending and taxes to influence the economy. Expansionary fiscal policy can support growth, while contractionary fiscal policy can restrain demand.",
    keyRelationships: [
      "Higher government spending raises aggregate demand directly.",
      "Lower taxes can increase household disposable income and consumption.",
      "A deficit occurs when government expenses exceed revenue.",
      "Persistent deficits add to public debt over time.",
    ],
    policyTools: [
      "Adjust income tax rates.",
      "Change education, healthcare, infrastructure, defense, and science spending.",
      "Use temporary deficits during recessions, then improve the budget as conditions strengthen.",
    ],
    example:
      "A government may run a larger deficit during a recession to support demand, then reduce the deficit when growth returns.",
    tryNext:
      "Start the Balance the Budget challenge and reach balance or surplus without causing negative GDP growth.",
  },
  {
    id: "monetary-policy",
    title: "Monetary Policy and Interest Rates",
    subtitle: "How the central bank influences demand",
    coreIdea:
      "Monetary policy works mainly through interest rates. Lower rates tend to support borrowing, investment, and demand; higher rates tend to restrain them.",
    keyRelationships: [
      "Lower interest rates generally encourage investment.",
      "Higher rates can reduce inflationary pressure.",
      "Monetary policy affects the economy with tradeoffs and delays.",
      "Rates that are too low for too long can contribute to overheating.",
    ],
    policyTools: [
      "Lower the policy rate during weak growth or recession.",
      "Raise the rate when inflation becomes too high.",
      "Adjust gradually when trying to engineer a soft landing.",
    ],
    example:
      "If inflation is high but the economy is still growing, a moderate rate increase may cool demand without immediately causing recession.",
    tryNext:
      "Start the Engineer a Soft Landing challenge and bring inflation into a stable range while avoiding recession.",
  },
  {
    id: "business-cycle",
    title: "The Business Cycle",
    subtitle: "Expansion, boom, slowdown, recession, recovery",
    coreIdea:
      "Real economies fluctuate over time. The business cycle describes movements in output, employment, and spending around the economy's longer-run productive capacity.",
    keyRelationships: [
      "Expansion brings rising output and improving labor markets.",
      "Boom conditions can create inflation and positive output gaps.",
      "Slowdowns reduce growth before a possible recession.",
      "Recovery follows recession as output and employment begin improving.",
    ],
    policyTools: [
      "Use expansionary policy during recession or severe slowdown.",
      "Use tighter policy during overheating or high inflation.",
      "Avoid reacting too aggressively to one quarter of data.",
    ],
    example:
      "A government facing recession may lower rates and increase spending, but once recovery is established it may need to normalize policy.",
    tryNext:
      "Watch the business-cycle label in your quarterly reports and try to move the economy from weakness into a sustainable expansion.",
  },
  {
    id: "debt",
    title: "Debt and Debt-to-GDP",
    subtitle: "Why the size of the economy matters",
    coreIdea:
      "Public debt is the accumulation of past borrowing. Debt-to-GDP compares that debt with the size of the economy, making it a useful measure of fiscal burden.",
    keyRelationships: [
      "Budget deficits increase debt.",
      "Faster GDP growth can reduce debt-to-GDP even if nominal debt does not fall.",
      "Higher interest rates can increase government interest payments.",
      "Very high debt can reduce future fiscal flexibility.",
    ],
    policyTools: [
      "Reduce persistent deficits.",
      "Support sustainable long-run growth.",
      "Avoid unnecessary borrowing during strong economic conditions.",
    ],
    example:
      "If debt grows by 2% but GDP grows by 5%, debt-to-GDP can still improve because the denominator is growing faster.",
    tryNext:
      "Start the Protect Debt Sustainability challenge and combine positive growth with a manageable debt ratio.",
  },
  {
    id: "trade",
    title: "Trade, Tariffs, and Net Exports",
    subtitle: "How the international sector enters GDP",
    coreIdea:
      "Net exports equal exports minus imports and are part of aggregate demand. Trade policy can change import prices and trade flows, but tariffs also create domestic costs and possible retaliation.",
    keyRelationships: [
      "Exports add to domestic GDP.",
      "Imports are subtracted in the GDP expenditure identity because they are produced abroad.",
      "Tariffs can reduce imports but may also raise domestic prices.",
      "Trade outcomes depend on foreign demand, competitiveness, exchange conditions, and policy.",
    ],
    policyTools: [
      "Adjust tariffs cautiously.",
      "Support productivity and competitiveness rather than relying only on trade barriers.",
      "Watch inflation when using restrictive trade policy.",
    ],
    example:
      "A tariff may reduce some imports, but if it raises input costs, domestic prices can increase and exporters may also become less competitive.",
    tryNext:
      "Start the Improve the Trade Balance challenge and reach nonnegative net exports without letting inflation rise too far.",
  },
];
