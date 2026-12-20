import Dashboard from "./components/dashboard/Dashboard";
import { useState } from "react";
import {
  Alert,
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
import MacroChallengePanel from "./components/MacroChallengePanel";
import MacroLessonLibrary from "./components/MacroLessonLibrary";
import MacroGameModeDialog from "./components/MacroGameModeDialog";
import type { MacroGameMode } from "./models/MacroGameMode";
import { macroChallenges } from "./data/macroChallenges";
import { evaluateMacroChallenge } from "./engine/challenges/evaluateMacroChallenge";

import type { QuarterlyReport } from "./models/QuarterlyReport";
import {
  fetchMacroLeaderboard,
  submitMacroScore,
  type MacroLeaderboardEntry,
} from "./services/macroLeaderboard";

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

  const electionYear =
    gameState.politics.lastElectionYear;

  const [chartTab, setChartTab] = useState(0);

  const [quarterlyReport, setQuarterlyReport] =
    useState<QuarterlyReport | null>(null);

  const [reportOpen, setReportOpen] =
    useState(false);

  const [modeDialogOpen, setModeDialogOpen] =
    useState(true);

  const [gameMode, setGameMode] =
    useState<MacroGameMode>("Learning");

  const isTournamentMode =
    gameMode === "Tournament";

  const isLearningMode =
    gameMode === "Learning";

  const lostElection =
    isTournamentMode &&
    gameState.politics.lastElectionResult === "Lost";

  const [instructionsOpen, setInstructionsOpen] =
    useState(false);

  const [gameStarted, setGameStarted] =
    useState(false);

  const [playerName, setPlayerName] =
    useState("");

  const [scoreSubmitted, setScoreSubmitted] =
    useState(false);

  const [submissionStatus, setSubmissionStatus] =
    useState<
      "idle" | "submitting" | "success" | "error"
    >("idle");

  const [submissionMessage, setSubmissionMessage] =
    useState("");

  const [leaderboardOpen, setLeaderboardOpen] =
    useState(false);

  const [leaderboard, setLeaderboard] =
    useState<MacroLeaderboardEntry[]>([]);

  const [leaderboardLoading, setLeaderboardLoading] =
    useState(false);

  const [leaderboardError, setLeaderboardError] =
    useState("");

  const [activeChallengeId, setActiveChallengeId] =
    useState<string | null>(null);

  const [
    completedChallengeIds,
    setCompletedChallengeIds,
  ] = useState<string[]>([]);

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
    setInstructionsOpen(false);
    setModeDialogOpen(true);
    setGameMode("Learning");
    setPlayerName("");
    setScoreSubmitted(false);
    setSubmissionStatus("idle");
    setSubmissionMessage("");
    setLeaderboardOpen(false);
    setLeaderboard([]);
    setLeaderboardError("");
    setActiveChallengeId(null);
    setCompletedChallengeIds([]);

    setChartTab(0);
  };

  const handleSelectMode = (
    mode: MacroGameMode,
    tournamentName?: string,
  ) => {
    const freshState = createDefaultGameState();

    if (mode === "Learning") {
      freshState.politics.electionYear =
        Number.MAX_SAFE_INTEGER;
    }

    setGameState(freshState);
    setPolicies(createPolicies(freshState));
    setWorldCountries(
      createCountries("united-states"),
    );
    setGameMode(mode);
    setPlayerName(
      mode === "Tournament"
        ? tournamentName?.trim() ?? ""
        : "",
    );
    setScoreSubmitted(false);
    setSubmissionStatus("idle");
    setSubmissionMessage("");
    setActiveChallengeId(null);
    setCompletedChallengeIds([]);
    setQuarterlyReport(null);
    setReportOpen(false);
    setChartTab(0);
    setModeDialogOpen(false);
    setGameStarted(false);
    setInstructionsOpen(true);
  };

  const handleStartChallenge = (
    challengeId: string,
  ) => {
    if (
      completedChallengeIds.includes(
        challengeId,
      )
    ) {
      return;
    }

    setActiveChallengeId(challengeId);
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

    if (activeChallengeId) {
      const activeChallenge =
        macroChallenges.find(
          (challenge) =>
            challenge.id ===
            activeChallengeId,
        );

      if (
        activeChallenge &&
        evaluateMacroChallenge(
          activeChallenge,
          nextState,
        )
      ) {
        setCompletedChallengeIds(
          (current) =>
            current.includes(
              activeChallenge.id,
            )
              ? current
              : [
                  ...current,
                  activeChallenge.id,
                ],
        );
        setActiveChallengeId(null);
      }
    }

    setGameState(nextState);
    setWorldCountries(nextWorld);
    setQuarterlyReport(report);
    setReportOpen(true);
  };

  const loadLeaderboard = async () => {
    setLeaderboardLoading(true);
    setLeaderboardError("");

    try {
      setLeaderboard(
        await fetchMacroLeaderboard(),
      );
    } catch (error) {
      setLeaderboardError(
        error instanceof Error
          ? error.message
          : "Unable to load the leaderboard.",
      );
    } finally {
      setLeaderboardLoading(false);
    }
  };

  const handleOpenLeaderboard = async () => {
    setLeaderboardOpen(true);
    await loadLeaderboard();
  };

  const completedCampaign =
    isTournamentMode &&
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

  const handleSubmitScore = async () => {
    if (
      !isTournamentMode ||
      !completedCampaign ||
      playerName.trim().length < 2 ||
      scoreSubmitted
    ) {
      return;
    }

    setSubmissionStatus("submitting");
    setSubmissionMessage("");

    try {
      await submitMacroScore({
        player_name: playerName.trim(),
        score: legacyScore,
        total_gdp_growth: totalGdpGrowth,
        inflation: gameState.economy.inflation,
        unemployment:
          gameState.economy.unemployment,
        debt_to_gdp:
          gameState.treasury.debtToGdp,
        approval: gameState.politics.approval,
        world_rank: playerWorldRank,
      });

      setScoreSubmitted(true);
      setSubmissionStatus("success");
      setSubmissionMessage(
        "Legacy Score submitted to the class leaderboard.",
      );
      await loadLeaderboard();
    } catch (error) {
      setSubmissionStatus("error");
      setSubmissionMessage(
        error instanceof Error
          ? error.message
          : "Unable to submit your score.",
      );
    }
  };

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
              National Economic Strategy Simulator • {gameMode} Mode
            </Typography>
          </Box>

          <Stack
            direction="row"
            spacing={2}
            sx={{ alignItems: "center" }}
          >
            {isTournamentMode && (
              <Button
                color="inherit"
                variant="outlined"
                onClick={handleOpenLeaderboard}
              >
                Leaderboard
              </Button>
            )}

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
                {gameStarted && playerName
                  ? ` • ${playerName}`
                  : ""}
              </Typography>
            </Box>
          </Stack>
        </Toolbar>
      </AppBar>

      <Container maxWidth="xl" sx={{ py: 4 }}>
        <Stack spacing={3}>
          <Dashboard gameState={gameState} />

          {isLearningMode && (
            <MacroLessonLibrary />
          )}

          <MacroChallengePanel
            activeChallengeId={activeChallengeId}
            completedChallengeIds={
              completedChallengeIds
            }
            onStartChallenge={
              handleStartChallenge
            }
          />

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
                  (isTournamentMode &&
                    (lostElection ||
                      completedCampaign)) ||
                  !gameStarted
                }
              >
                {isTournamentMode &&
                completedCampaign
                  ? "Campaign Complete"
                  : "Advance Quarter"}
              </Button>
            </Stack>
          </Paper>
              </Stack>
            </Container>

      <MacroGameModeDialog
        open={modeDialogOpen}
        onSelectMode={handleSelectMode}
      />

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
            {isLearningMode
              ? "Explore macroeconomics with no time limit."
              : "Lead the national economy for 12 years."}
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
                {isLearningMode
                  ? "Experiment freely with fiscal, monetary, and trade policy. There is no election defeat and no final campaign deadline."
                  : "Win the elections in Years 4, 8, and 12. If voters remove you from office, your administration ends immediately."}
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
                {isLearningMode
                  ? "Learning Mode is practice-only. Complete Macro Learning Challenges and study the quarterly reports without worrying about leaderboard points."
                  : "Finish Year 12 to earn a score out of 1,000 based on GDP growth, inflation, unemployment, debt-to-GDP, public approval, and your final world GDP rank."}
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
          isTournamentMode &&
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

          <Typography
            sx={{
              mb: 3,
              fontWeight: 800,
            }}
          >
            Player: {playerName}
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

          {submissionStatus !== "idle" &&
            submissionMessage && (
              <Alert
                severity={
                  submissionStatus === "success"
                    ? "success"
                    : "error"
                }
                sx={{ mt: 3 }}
              >
                {submissionMessage}
              </Alert>
            )}
        </DialogContent>

        <DialogActions
          sx={{
            px: 3,
            pb: 3,
            flexWrap: "wrap",
          }}
        >
          <Button onClick={handleOpenLeaderboard}>
            View Leaderboard
          </Button>

          <Button
            variant="outlined"
            onClick={handleSubmitScore}
            disabled={
              scoreSubmitted ||
              submissionStatus === "submitting"
            }
          >
            {submissionStatus === "submitting"
              ? "Submitting..."
              : scoreSubmitted
                ? "Score Submitted"
                : "Submit Legacy Score"}
          </Button>

          <Button
            variant="contained"
            onClick={handleResetGame}
          >
            Start New Game
          </Button>
        </DialogActions>
      </Dialog>

      <Dialog
        open={leaderboardOpen}
        onClose={() => setLeaderboardOpen(false)}
        maxWidth="sm"
        fullWidth
      >
        <DialogTitle sx={{ fontWeight: 900 }}>
          Macro Empire Leaderboard
        </DialogTitle>

        <DialogContent>
          {leaderboardLoading && (
            <Typography color="text.secondary">
              Loading leaderboard...
            </Typography>
          )}

          {!leaderboardLoading &&
            leaderboardError && (
              <Alert severity="error">
                {leaderboardError}
              </Alert>
            )}

          {!leaderboardLoading &&
            !leaderboardError &&
            leaderboard.length === 0 && (
              <Typography color="text.secondary">
                No Legacy Scores have been submitted yet.
              </Typography>
            )}

          {!leaderboardLoading &&
            !leaderboardError &&
            leaderboard.length > 0 && (
              <Stack spacing={1.25}>
                {leaderboard.map(
                  (entry) => {
                    const rank =
                      leaderboard.findIndex(
                        (item) =>
                          item.score === entry.score,
                      ) + 1;

                    return (
                      <Paper
                        key={entry.id}
                        variant="outlined"
                        sx={{
                          p: 2,
                          display: "flex",
                          justifyContent:
                            "space-between",
                          alignItems: "center",
                          gap: 2,
                        }}
                      >
                        <Box>
                          <Typography
                            sx={{ fontWeight: 900 }}
                          >
                            #{rank} {entry.player_name}
                          </Typography>

                          <Typography
                            variant="body2"
                            color="text.secondary"
                          >
                            GDP Growth{" "}
                            {Number(
                              entry.total_gdp_growth,
                            ).toFixed(1)}
                            % • Inflation{" "}
                            {Number(
                              entry.inflation,
                            ).toFixed(1)}
                            % • Unemployment{" "}
                            {Number(
                              entry.unemployment,
                            ).toFixed(1)}
                            %
                          </Typography>

                          <Typography
                            variant="body2"
                            color="text.secondary"
                          >
                            Debt/GDP{" "}
                            {Number(
                              entry.debt_to_gdp,
                            ).toFixed(1)}
                            % • Approval{" "}
                            {Number(
                              entry.approval,
                            ).toFixed(0)}
                            % • World Rank #
                            {entry.world_rank}
                          </Typography>
                        </Box>

                        <Typography
                          variant="h6"
                          sx={{ fontWeight: 900 }}
                        >
                          {entry.score.toLocaleString()}
                        </Typography>
                      </Paper>
                    );
                  },
                )}
              </Stack>
            )}
        </DialogContent>

        <DialogActions sx={{ px: 3, pb: 3 }}>
          <Button onClick={loadLeaderboard}>
            Refresh
          </Button>
          <Button
            variant="contained"
            onClick={() =>
              setLeaderboardOpen(false)
            }
          >
            Close
          </Button>
        </DialogActions>
      </Dialog>

      <Dialog
  open={
    isTournamentMode &&
    lostElection &&
    !reportOpen
  }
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