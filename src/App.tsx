import Dashboard from "./components/dashboard/Dashboard";
import { useState } from "react";
import {
  AppBar,
  Box,
  Button,
  Container,
  CssBaseline,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Paper,
  Stack,
  Tab,
  Tabs,
  ThemeProvider,
  Toolbar,
  Typography,
  createTheme,
} from "@mui/material";

import HistoryChart from "./components/HistoryChart";
import PolicyPanel, {
  type PolicyDraft,
} from "./components/PolicyPanel";
import StatCard from "./components/StatCard";
import { createDefaultGameState } from "./data/initialCountries";
import { advanceQuarter } from "./engine/advanceQuarter";
import type { GameState } from "./models/GameState";
import QuarterlyReportDialog from "./components/reports/QuarterlyReportDialog";
import { generateQuarterlyReport } from "./engine/reports/generateQuarterlyReport";
import { createCountries } from "./data/createCountries";
import { advanceWorld } from "./engine/world/advanceWorld";
import type { Country } from "./models/Country";
import WorldEconomyPanel from "./components/world/WorldEconomyPanel";

import type { QuarterlyReport } from "./models/QuarterlyReport";
const theme = createTheme({
  palette: {
    mode: "dark",
    background: {
      default: "#10141f",
      paper: "#1a2030",
    },
    primary: {
      main: "#6ea8fe",
    },
  },
});

function createPolicies(state: GameState): PolicyDraft {
  return {
    incomeTax: state.treasury.incomeTax,
    interestRate: state.economy.interestRate,
    tariffRate: state.policy.tariffRate,
    educationSpending: state.treasury.educationSpending,
    healthcareSpending: state.treasury.healthcareSpending,
    defenseSpending: state.treasury.defenseSpending,
    infrastructureSpending: state.treasury.infrastructureSpending,
    scienceSpending: state.treasury.scienceSpending,
  };
}

const money = (value: number): string =>
  new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 2,
  }).format(value);

const percent = (value: number): string =>
  `${value.toFixed(1)}%`;

const clamp = (
  value: number,
  minimum: number,
  maximum: number,
): number =>
  Math.min(Math.max(value, minimum), maximum);

function App() {
  const [gameState, setGameState] = useState(() =>
    createDefaultGameState(),
  );
  const [worldCountries, setWorldCountries] =
  useState<Country[]>(() =>
    createCountries("united-states"),
  );
  const [policies, setPolicies] = useState(() =>
    createPolicies(createDefaultGameState()),
  );

  const lostElection =
    gameState.politics.lastElectionResult === "Lost";

  const electionYear =
    gameState.politics.lastElectionYear;

  const [chartTab, setChartTab] = useState(0);

  const [quarterlyReport, setQuarterlyReport] =
    useState<QuarterlyReport | null>(null);

  const [reportOpen, setReportOpen] =
    useState(false);

  const [instructionsOpen, setInstructionsOpen] =
    useState(true);

  const [gameStarted, setGameStarted] =
    useState(false);

  const handlePolicyChange = (
    policy: keyof PolicyDraft,
    value: number,
  ) => {
    setPolicies((current) => ({
      ...current,
      [policy]: value,
    }));
  };

  const handleResetGame = () => {
    const freshState = createDefaultGameState();

    setGameState(freshState);
    setPolicies(createPolicies(freshState));
     setWorldCountries(
    createCountries("united-states"),
  );
    setQuarterlyReport(null);
    setReportOpen(false);
    setGameStarted(false);
    setInstructionsOpen(true);

    setChartTab(0);
  };

  const handleNextQuarter = () => {
    const stateWithPolicies: GameState = {
      ...gameState,

      policy: {
        incomeTaxRate: policies.incomeTax,
        tariffRate: policies.tariffRate,
        educationBudget:
          policies.educationSpending,
        healthcareBudget:
          policies.healthcareSpending,
        defenseBudget:
          policies.defenseSpending,
        infrastructureBudget:
          policies.infrastructureSpending,
        scienceBudget:
          policies.scienceSpending,
        
        policyInterestRate:
          policies.interestRate,
      },

      economy: {
        ...gameState.economy,
        interestRate:
          policies.interestRate,
      },

      treasury: {
        ...gameState.treasury,
        incomeTax:
          policies.incomeTax,
        educationSpending:
          policies.educationSpending,
        healthcareSpending:
          policies.healthcareSpending,
        defenseSpending:
          policies.defenseSpending,
        infrastructureSpending:
          policies.infrastructureSpending,
        scienceSpending:
          policies.scienceSpending,
      },
    };

    const nextState =
      advanceQuarter(stateWithPolicies);
    const worldWithPlayerUpdated =
  worldCountries.map((country) =>
    country.isPlayerControlled
      ? {
          ...country,
          economy: nextState,
        }
      : country,
  );

    const nextWorld =
  advanceWorld(worldWithPlayerUpdated);
    const report =
      generateQuarterlyReport(
        gameState,
        nextState,
      );

    setGameState(nextState);
    setWorldCountries(nextWorld);
    setQuarterlyReport(report);
    setReportOpen(true);
  };

  const completedCampaign =
    gameState.politics.currentYear === 12 &&
    gameState.quarter === 4 &&
    gameState.politics.lastElectionYear === 12 &&
    gameState.politics.lastElectionResult === "Won";

  const initialGdp =
    gameState.history[0]?.gdp ?? 1000;

  const totalGdpGrowth =
    ((gameState.economy.gdp - initialGdp) /
      Math.max(initialGdp, 1)) *
    100;

  const gdpGrowthScore = clamp(
    totalGdpGrowth * 5,
    0,
    200,
  );

  const inflationScore = clamp(
    175 -
      Math.abs(gameState.economy.inflation - 2) *
        35,
    0,
    175,
  );

  const unemploymentScore = clamp(
    175 -
      Math.max(
        0,
        gameState.economy.unemployment - 4,
      ) *
        35,
    0,
    175,
  );

  const debtScore = clamp(
    150 -
      Math.max(
        0,
        gameState.treasury.debtToGdp - 60,
      ) *
        3,
    0,
    150,
  );

  const approvalScore = clamp(
    gameState.politics.approval * 2,
    0,
    200,
  );

  const gdpRankings = [...worldCountries].sort(
    (a, b) =>
      b.economy.economy.gdp -
      a.economy.economy.gdp,
  );

  const playerRankIndex =
    gdpRankings.findIndex(
      (country) => country.isPlayerControlled,
    );

  const playerWorldRank =
    playerRankIndex >= 0
      ? playerRankIndex + 1
      : worldCountries.length;

  const worldRankScore =
    worldCountries.length > 1
      ? clamp(
          ((worldCountries.length -
            playerWorldRank) /
            (worldCountries.length - 1)) *
            100,
          0,
          100,
        )
      : 100;

  const legacyScore = Math.round(
    gdpGrowthScore +
      inflationScore +
      unemploymentScore +
      debtScore +
      approvalScore +
      worldRankScore,
  );

  const legacyRating =
    legacyScore >= 850
      ? "Exceptional Economic Legacy"
      : legacyScore >= 700
        ? "Strong Economic Legacy"
        : legacyScore >= 550
          ? "Mixed Economic Legacy"
          : "Fragile Economic Legacy";

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />

      <AppBar position="static">
        <Toolbar>
          <Box sx={{ flexGrow: 1 }}>
            <Typography variant="h5" sx={{ fontWeight: 800 }}>
              Econ Empire
            </Typography>

            <Typography variant="body2">
              National Economic Strategy Simulator
            </Typography>
          </Box>

          <Stack
            direction="row"
            spacing={2}
            sx={{ alignItems: "center" }}
          >
            <Button
              color="inherit"
              variant="outlined"
              onClick={() => setInstructionsOpen(true)}
            >
              How to Play
            </Button>

            <Box sx={{ textAlign: "right" }}>
              <Typography variant="h6">
                Year {gameState.politics.currentYear}, Quarter{" "}
                {gameState.quarter}
              </Typography>

              <Typography variant="body2">
                Approval: {percent(gameState.politics.approval)}
              </Typography>
            </Box>
          </Stack>
        </Toolbar>
      </AppBar>

      <Container maxWidth="xl" sx={{ py: 4 }}>
        <Stack spacing={3}>
          <Dashboard gameState={gameState} />
          {/* GDP components */}
          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: {
                xs: "1fr",
                sm: "repeat(2, 1fr)",
                md: "repeat(5, 1fr)",
              },
              gap: 2,
            }}
          >
            <StatCard
              title="Consumption"
              value={money(gameState.economy.consumption)}
            />

            <StatCard
              title="Investment"
              value={money(gameState.economy.investment)}
            />

            <StatCard
              title="Government"
              value={money(
                gameState.economy.governmentSpending,
              )}
            />

            <StatCard
              title="Exports"
              value={money(gameState.economy.exports)}
            />

            <StatCard
              title="Imports"
              value={money(gameState.economy.imports)}
            />
          </Box>

          {/* GDP formula */}
          <Paper sx={{ p: 2 }}>
            <Typography
              variant="body1"
              sx={{ fontWeight: 700 }}
            >
              GDP Check
            </Typography>

            <Typography sx={{ color: "text.secondary" }}>
              {money(gameState.economy.consumption)} +{" "}
              {money(gameState.economy.investment)} +{" "}
              {money(gameState.economy.governmentSpending)} + ({" "}
              {money(gameState.economy.exports)} −{" "}
              {money(gameState.economy.imports)} ) ={" "}
              {money(gameState.economy.gdp)}
            </Typography>
          </Paper>

          {/* Treasury details */}
          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: {
                xs: "1fr",
                sm: "repeat(2, 1fr)",
                md: "repeat(4, 1fr)",
              },
              gap: 2,
            }}
          >
            <StatCard
              title="Tax Revenue"
              value={money(gameState.treasury.revenue)}
            />

            <StatCard
              title="Total Expenses"
              value={money(gameState.treasury.expenses)}
            />

            <StatCard
              title="Interest Payments"
              value={money(
                gameState.treasury.interestPayments,
              )}
            />

            <StatCard
              title="Program Spending"
              value={money(
                gameState.economy.governmentSpending,
              )}
            />
          </Box>

          {/* Tabbed charts */}
          <Paper sx={{ overflow: "hidden" }}>
            <Tabs
              value={chartTab}
              onChange={(_, newValue: number) =>
                setChartTab(newValue)
              }
              variant="scrollable"
              scrollButtons="auto"
              sx={{
                borderBottom: 1,
                borderColor: "divider",
                px: 2,
              }}
            >
              <Tab label="Economy" />
              <Tab label="Growth" />
              <Tab label="Labor" />
              <Tab label="Treasury" />
              <Tab label="Politics" />
              <Tab label="News" />
              <Tab label="World Rankings" />
              </Tabs>

           <Box sx={{ p: 3 }}>
  {chartTab === 0 && (
    <HistoryChart
      title="GDP and Economic Capacity"
      data={gameState.history}
      lines={[
        {
          dataKey: "gdp",
          label: "Actual GDP",
        },
        {
          dataKey: "potentialGdp",
          label: "Potential GDP",
        },
      ]}
    />
  )}

  {chartTab === 1 && (
    <HistoryChart
      title="GDP Growth and Output Gap"
      data={gameState.history}
      lines={[
        {
          dataKey: "gdpGrowth",
          label: "GDP Growth",
        },
        {
          dataKey: "outputGap",
          label: "Output Gap",
        },
      ]}
    />
  )}

  {chartTab === 2 && (
    <HistoryChart
      title="Inflation and Unemployment"
      data={gameState.history}
      lines={[
        {
          dataKey: "inflation",
          label: "Inflation",
        },
        {
          dataKey: "unemployment",
          label: "Unemployment",
        },
      ]}
    />
  )}

  {chartTab === 3 && (
    <HistoryChart
      title="National Debt"
      data={gameState.history}
      lines={[
        {
          dataKey: "debt",
          label: "Debt",
        },
      ]}
    />
  )}

  {chartTab === 4 && (
    <HistoryChart
      title="Approval Rating"
      data={gameState.history}
      lines={[
        {
          dataKey: "approval",
          label: "Approval",
        },
      ]}
    />
  )}
  {chartTab === 5 && (
  <Box>
    <Typography
      variant="h6"
      sx={{
        fontWeight: 800,
        mb: 2,
      }}
    >
      Economic News
    </Typography>

    {gameState.news.length > 0 ? (
      <Stack spacing={2}>
        {[...gameState.news]
          .reverse()
          .map((item, index) => (
            <Paper
              key={`${item.year}-${item.quarter}-${index}`}
              variant="outlined"
              sx={{
                p: 2,
                backgroundColor:
                  "background.default",
              }}
            >
              <Typography
                variant="overline"
                sx={{
                  color: "primary.main",
                  fontWeight: 800,
                }}
              >
                Year {item.year} • Quarter{" "}
                {item.quarter}
              </Typography>

              <Typography
                variant="h6"
                sx={{
                  fontWeight: 800,
                  mt: 0.5,
                }}
              >
                {item.title}
              </Typography>

              <Typography
                sx={{
                  color: "text.secondary",
                  mt: 1,
                }}
              >
                {item.description}
              </Typography>
            </Paper>
          ))}
      </Stack>
    ) : (
      <Typography
        sx={{
          color: "text.secondary",
        }}
      >
        No major economic events have occurred yet.
      </Typography>
    )}
  </Box>
)}

{chartTab === 6 && (
  <WorldEconomyPanel
    countries={worldCountries}
  />
)}
      </Box>
      </Paper>

<PolicyPanel
  policies={policies}
  onPolicyChange={handlePolicyChange}
/>

          <Paper sx={{ p: 3 }}>
            <Stack
              direction={{ xs: "column", sm: "row" }}
              spacing={2}
              sx={{
                alignItems: {
                  xs: "stretch",
                  sm: "center",
                },
                justifyContent: "space-between",
              }}
            >
              <Box>
                <Typography
                  variant="h6"
                  sx={{ fontWeight: 700 }}
                >
                  Advance the Simulation
                </Typography>

                <Typography sx={{ color: "text.secondary" }}>
                  Apply the selected policies and simulate the
                  next quarter.
                </Typography>
              </Box>

              <Button
                variant="contained"
                size="large"
                onClick={handleNextQuarter}
                disabled={
                  lostElection ||
                  completedCampaign ||
                  !gameStarted
                }
              >
                {completedCampaign
                  ? "Campaign Complete"
                  : "Advance Quarter"}
              </Button>
            </Stack>
          </Paper>
              </Stack>
            </Container>

      <Dialog
        open={instructionsOpen}
        onClose={() => {
          if (gameStarted) {
            setInstructionsOpen(false);
          }
        }}
        maxWidth="md"
        fullWidth
      >
        <DialogTitle sx={{ fontWeight: 900 }}>
          Econ Empire: How to Play
        </DialogTitle>

        <DialogContent>
          <Typography
            variant="h6"
            sx={{ fontWeight: 800, mb: 1 }}
          >
            Lead the national economy for 12 years.
          </Typography>

          <Typography
            sx={{
              color: "text.secondary",
              mb: 3,
            }}
          >
            You control taxes, the central bank interest
            rate, tariffs, and major government spending.
            Each time you advance a quarter, the economy,
            treasury, public approval, world economy, and
            random events respond to your choices.
          </Typography>

          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: {
                xs: "1fr",
                md: "repeat(2, 1fr)",
              },
              gap: 2,
            }}
          >
            <Paper variant="outlined" sx={{ p: 2 }}>
              <Typography
                variant="h6"
                sx={{ fontWeight: 800 }}
              >
                Your Objective
              </Typography>
              <Typography sx={{ mt: 1 }}>
                Win the elections in Years 4, 8, and 12.
                If voters remove you from office, your
                administration ends immediately.
              </Typography>
            </Paper>

            <Paper variant="outlined" sx={{ p: 2 }}>
              <Typography
                variant="h6"
                sx={{ fontWeight: 800 }}
              >
                Economic Legacy Score
              </Typography>
              <Typography sx={{ mt: 1 }}>
                Finish Year 12 to earn a score out of
                1,000 based on GDP growth, inflation,
                unemployment, debt-to-GDP, public
                approval, and your final world GDP rank.
              </Typography>
            </Paper>

            <Paper variant="outlined" sx={{ p: 2 }}>
              <Typography
                variant="h6"
                sx={{ fontWeight: 800 }}
              >
                Watch the Tradeoffs
              </Typography>
              <Typography sx={{ mt: 1 }}>
                Policies can solve one problem while
                creating another. Strong growth can raise
                inflation, high interest rates can slow
                investment, and heavy spending can raise
                debt.
              </Typography>
            </Paper>

            <Paper variant="outlined" sx={{ p: 2 }}>
              <Typography
                variant="h6"
                sx={{ fontWeight: 800 }}
              >
                Learn From Each Quarter
              </Typography>
              <Typography sx={{ mt: 1 }}>
                Use the quarterly report, historical
                charts, economic news, and world rankings
                to adjust your strategy before the next
                decision.
              </Typography>
            </Paper>
          </Box>
        </DialogContent>

        <DialogActions sx={{ px: 3, pb: 3 }}>
          <Button
            variant="contained"
            size="large"
            onClick={() => {
              setGameStarted(true);
              setInstructionsOpen(false);
            }}
          >
            {gameStarted
              ? "Return to Game"
              : "Start Governing"}
          </Button>
        </DialogActions>
      </Dialog>

      <QuarterlyReportDialog
        open={reportOpen}
        report={quarterlyReport}
        onClose={() => setReportOpen(false)}
      />
      <Dialog
        open={
          completedCampaign &&
          !reportOpen &&
          !instructionsOpen
        }
        maxWidth="md"
        fullWidth
      >
        <DialogTitle sx={{ fontWeight: 900 }}>
          Your 12-Year Economic Legacy
        </DialogTitle>

        <DialogContent>
          <Typography
            variant="h2"
            sx={{ fontWeight: 900 }}
          >
            {legacyScore.toLocaleString()} / 1,000
          </Typography>

          <Typography
            variant="h5"
            sx={{
              mt: 1,
              mb: 3,
              fontWeight: 800,
              color: "primary.main",
            }}
          >
            {legacyRating}
          </Typography>

          <Typography
            sx={{
              color: "text.secondary",
              mb: 3,
            }}
          >
            You survived all three national elections
            and completed the full 12-year campaign.
            Your score reflects both economic performance
            and political sustainability.
          </Typography>

          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: {
                xs: "1fr",
                sm: "repeat(2, 1fr)",
                md: "repeat(3, 1fr)",
              },
              gap: 2,
            }}
          >
            {[
              [
                "Total GDP Growth",
                `${totalGdpGrowth.toFixed(1)}%`,
                `${Math.round(gdpGrowthScore)} / 200`,
              ],
              [
                "Inflation",
                percent(gameState.economy.inflation),
                `${Math.round(inflationScore)} / 175`,
              ],
              [
                "Unemployment",
                percent(
                  gameState.economy.unemployment,
                ),
                `${Math.round(
                  unemploymentScore,
                )} / 175`,
              ],
              [
                "Debt-to-GDP",
                percent(
                  gameState.treasury.debtToGdp,
                ),
                `${Math.round(debtScore)} / 150`,
              ],
              [
                "Approval",
                percent(
                  gameState.politics.approval,
                ),
                `${Math.round(
                  approvalScore,
                )} / 200`,
              ],
              [
                "World GDP Rank",
                `#${playerWorldRank} of ${worldCountries.length}`,
                `${Math.round(
                  worldRankScore,
                )} / 100`,
              ],
            ].map(([label, value, points]) => (
              <Paper
                key={label}
                variant="outlined"
                sx={{ p: 2 }}
              >
                <Typography
                  color="text.secondary"
                >
                  {label}
                </Typography>
                <Typography
                  variant="h6"
                  sx={{ fontWeight: 900 }}
                >
                  {value}
                </Typography>
                <Typography
                  variant="body2"
                  color="primary.main"
                  sx={{ mt: 0.5, fontWeight: 800 }}
                >
                  {points} points
                </Typography>
              </Paper>
            ))}
          </Box>
        </DialogContent>

        <DialogActions sx={{ px: 3, pb: 3 }}>
          <Button
            variant="contained"
            onClick={handleResetGame}
          >
            Start New Game
          </Button>
        </DialogActions>
      </Dialog>

      <Dialog
  open={lostElection && !reportOpen}
  maxWidth="sm"
  fullWidth
>
  <DialogTitle>
    Election Defeat
  </DialogTitle>

  <DialogContent>
    <Typography
      variant="h5"
      sx={{
        fontWeight: 800,
        mb: 2,
      }}
    >
      Your Government Has Lost Re-Election
    </Typography>

    <Typography sx={{ color: "text.secondary" }}>
      Voters rejected the government in the Year{" "}
      {electionYear} election. Your administration
      has come to an end.
    </Typography>
  </DialogContent>

  <DialogActions
    sx={{
      px: 3,
      pb: 3,
    }}
  >
    <Button
      variant="contained"
      onClick={handleResetGame}
    >
      Start New Game
    </Button>
  </DialogActions>
</Dialog>
    </ThemeProvider>
  );
}

export default App;