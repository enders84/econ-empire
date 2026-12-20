import type { MicroLesson } from "../models/MicroLesson";

export const microLessons: MicroLesson[] = [
  {
    id: "demand",
    title: "Demand and Consumer Response",
    subtitle: "How price affects quantity demanded",
    coreIdea:
      "Demand shows the relationship between price and the quantity consumers are willing and able to buy. In most markets, a higher price reduces quantity demanded while a lower price increases it.",
    keyRelationships: [
      "Price and quantity demanded usually move in opposite directions.",
      "Market structure affects how much control a firm has over price.",
      "Advertising and product differentiation can shift demand for a firm's product.",
      "A firm must consider both price and expected sales when making decisions.",
    ],
    decisionRules: [
      "Do not choose price in isolation; watch how quantity demanded responds.",
      "Use the Demand graph to see how changes in price affect sales.",
      "Remember that perfect competitors are price takers.",
    ],
    example:
      "If a monopolist raises price too far, quantity demanded can fall enough that total revenue declines.",
    tryNext:
      "Open the Demand tab, then compare how demand behaves under Perfect Competition and Monopoly.",
  },
  {
    id: "revenue",
    title: "Total Revenue and Marginal Revenue",
    subtitle: "How firms earn money from sales",
    coreIdea:
      "Total revenue equals price times quantity sold. Marginal revenue measures the extra revenue from selling one more unit and is central to profit-maximizing decisions.",
    keyRelationships: [
      "Total Revenue = Price × Quantity.",
      "Marginal revenue can differ from price when a firm faces a downward-sloping demand curve.",
      "For a perfectly competitive firm, P = MR.",
      "For a monopolist, MR lies below price because selling more output usually requires a lower price.",
    ],
    decisionRules: [
      "Use the Revenue Analysis tab to compare total and marginal revenue.",
      "Do not assume the highest price produces the highest revenue.",
      "Profit maximization depends on MR relative to MC, not revenue alone.",
    ],
    example:
      "A monopoly may increase total revenue by lowering price if the resulting increase in quantity sold is large enough.",
    tryNext:
      "Open the Revenue tab, then switch between Perfect Competition and Monopoly and compare price with marginal revenue.",
  },
  {
    id: "costs",
    title: "Production Costs",
    subtitle: "Fixed, variable, average, and marginal cost",
    coreIdea:
      "Firms face fixed costs that do not change with output and variable costs that rise with production. Marginal cost measures the cost of producing one additional unit.",
    keyRelationships: [
      "Total Cost = Fixed Cost + Variable Cost.",
      "Average costs divide total costs by output.",
      "Marginal cost is the change in total cost from producing additional output.",
      "Marginal cost is especially important because profit maximization occurs where MR is approximately equal to MC.",
    ],
    decisionRules: [
      "Use the Cost Curves tab to see how costs change with production.",
      "Producing more is not always better if marginal cost rises too much.",
      "Compare MC with MR before increasing output.",
    ],
    example:
      "If producing another unit costs more than the revenue it generates, that extra unit reduces profit.",
    tryNext:
      "Open Cost Curves, change production, and watch how marginal cost changes.",
  },
  {
    id: "profit-max",
    title: "Profit Maximization",
    subtitle: "The MR = MC decision rule",
    coreIdea:
      "A profit-maximizing firm expands output while marginal revenue exceeds marginal cost and stops when MR is approximately equal to MC.",
    keyRelationships: [
      "If MR > MC, producing more can increase profit.",
      "If MR < MC, producing less can increase profit.",
      "The optimal output is near MR = MC.",
      "The market structure determines how price is chosen after the output decision.",
    ],
    decisionRules: [
      "Use the MR vs. MC tab before finalizing production.",
      "In perfect competition, P = MR = MC at the profit-maximizing quantity.",
      "In monopoly, choose output where MR = MC and then read price from demand.",
    ],
    example:
      "If MR is $6 and MC is $4, the firm should generally increase output because the next unit adds more revenue than cost.",
    tryNext:
      "Try the Perfect Competition or Monopoly profit-maximization challenge.",
  },
  {
    id: "perfect-competition",
    title: "Perfect Competition",
    subtitle: "Price-taking firms and market discipline",
    coreIdea:
      "Perfect competition has many firms selling identical products with very limited control over price. Individual firms take the market price as given.",
    keyRelationships: [
      "The firm is a price taker.",
      "Price equals marginal revenue for the individual firm.",
      "Profit-maximizing output occurs where P = MR = MC.",
      "Long-run economic profit tends to attract entry and economic losses encourage exit.",
    ],
    decisionRules: [
      "Focus on production, not price.",
      "Compare the market price with marginal cost.",
      "Increase production while price exceeds MC and reduce it when MC exceeds price.",
    ],
    example:
      "A wheat farmer cannot usually charge far above the market price because buyers can purchase an identical product from many other sellers.",
    tryNext:
      "Select Perfect Competition and complete Find the Competitive Output.",
  },
  {
    id: "monopolistic-competition",
    title: "Monopolistic Competition",
    subtitle: "Differentiation, advertising, and entry",
    coreIdea:
      "Monopolistic competition combines many firms with differentiated products. Firms have some price-setting power because their products are not perfect substitutes.",
    keyRelationships: [
      "Product differentiation creates some market power.",
      "Advertising can strengthen a brand and shift demand.",
      "Positive economic profit attracts new competitors.",
      "Entry creates more substitutes and can reduce an incumbent firm's demand.",
    ],
    decisionRules: [
      "Balance advertising costs against stronger demand.",
      "Watch brand strength and firm entry.",
      "Do not assume short-run profit will persist as competitors enter.",
    ],
    example:
      "A coffee shop can charge a slightly different price because location, branding, and product quality distinguish it from rivals.",
    tryNext:
      "Select Monopolistic Competition and complete Experience Market Entry.",
  },
  {
    id: "oligopoly",
    title: "Oligopoly and Strategic Behavior",
    subtitle: "When a few firms must react to each other",
    coreIdea:
      "An oligopoly contains a small number of major firms whose decisions are interdependent. A pricing decision by one firm can trigger responses from rivals.",
    keyRelationships: [
      "Firms must anticipate rival reactions.",
      "Aggressive price cuts can trigger a price war.",
      "Strategic advantages depend on relative price and competitor behavior.",
      "Market outcomes can differ even when costs and demand are similar.",
    ],
    decisionRules: [
      "Watch rival price before changing your own.",
      "Avoid unnecessary price wars.",
      "Think strategically rather than treating rival firms as passive.",
    ],
    example:
      "If one airline sharply cuts fares, competing airlines may match the cut, reducing profits across the market.",
    tryNext:
      "Select Oligopoly and complete Compete Without a Price War.",
  },
  {
    id: "monopoly",
    title: "Monopoly",
    subtitle: "Market power and a downward-sloping demand curve",
    coreIdea:
      "A monopoly is the sole seller of a product without close substitutes. Because the monopolist faces the market demand curve, selling more output generally requires accepting a lower price.",
    keyRelationships: [
      "The monopolist has price-setting power but is still constrained by demand.",
      "Marginal revenue is below price.",
      "Profit-maximizing output occurs where MR = MC.",
      "After choosing output, the monopolist charges the price consumers are willing to pay for that quantity.",
    ],
    decisionRules: [
      "Choose quantity first using MR = MC.",
      "Use the demand curve to determine the corresponding price.",
      "Do not simply select the highest possible price.",
    ],
    example:
      "A monopolist may prefer a smaller quantity at a higher price than a competitive market, but still cannot ignore consumer demand.",
    tryNext:
      "Select Monopoly and complete Find the Monopoly Output.",
  },
];
