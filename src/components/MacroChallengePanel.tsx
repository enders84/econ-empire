import {
  Box,
  Button,
  Chip,
  Paper,
  Typography,
} from "@mui/material";

import { macroChallenges } from "../data/macroChallenges";

interface MacroChallengePanelProps {
  activeChallengeId: string | null;
  completedChallengeIds: string[];
  onStartChallenge: (challengeId: string) => void;
}

export default function MacroChallengePanel({
  activeChallengeId,
  completedChallengeIds,
  onStartChallenge,
}: MacroChallengePanelProps) {
  return (
    <Paper sx={{ p: 3 }}>
      <Typography
        variant="h5"
        sx={{ fontWeight: 900 }}
      >
        Macro Learning Challenges
      </Typography>

      <Typography
        color="text.secondary"
        sx={{ mt: 0.5, mb: 3 }}
      >
        Apply macroeconomic concepts to real policy
        tradeoffs. Start one challenge at a time, then
        advance quarters until you meet its target.
      </Typography>

      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: {
            xs: "1fr",
            lg: "repeat(2, 1fr)",
          },
          gap: 2,
        }}
      >
        {macroChallenges.map((challenge) => {
          const isActive =
            activeChallengeId === challenge.id;
          const isCompleted =
            completedChallengeIds.includes(
              challenge.id,
            );

          return (
            <Paper
              key={challenge.id}
              variant="outlined"
              sx={{
                p: 2.5,
                borderColor: isCompleted
                  ? "success.main"
                  : isActive
                    ? "primary.main"
                    : "divider",
              }}
            >
              <Box
                sx={{
                  display: "flex",
                  gap: 1,
                  alignItems: "center",
                  flexWrap: "wrap",
                  mb: 1,
                }}
              >
                <Typography
                  variant="h6"
                  sx={{ fontWeight: 900 }}
                >
                  {challenge.title}
                </Typography>

                <Chip
                  size="small"
                  label={challenge.concept}
                  variant="outlined"
                />

                {isCompleted && (
                  <Chip
                    size="small"
                    color="success"
                    label="Completed"
                  />
                )}

                {isActive && !isCompleted && (
                  <Chip
                    size="small"
                    color="primary"
                    label="In Progress"
                  />
                )}
              </Box>

              <Typography
                variant="body2"
                color="text.secondary"
              >
                {challenge.lesson}
              </Typography>

              <Box
                sx={{
                  mt: 2,
                  p: 1.5,
                  borderRadius: 1,
                  bgcolor: "action.hover",
                }}
              >
                <Typography
                  variant="body2"
                  sx={{ fontWeight: 900 }}
                >
                  Goal
                </Typography>
                <Typography variant="body2">
                  {challenge.goal}
                </Typography>
              </Box>

              {isCompleted ? (
                <Box
                  sx={{
                    mt: 2,
                    p: 1.5,
                    borderRadius: 1,
                    bgcolor:
                      "rgba(34, 197, 94, 0.08)",
                  }}
                >
                  <Typography
                    variant="body2"
                    sx={{ fontWeight: 900 }}
                  >
                    Why this matters
                  </Typography>
                  <Typography
                    variant="body2"
                    color="text.secondary"
                  >
                    {challenge.successMessage}
                  </Typography>
                </Box>
              ) : (
                <Button
                  variant={
                    isActive
                      ? "outlined"
                      : "contained"
                  }
                  sx={{ mt: 2 }}
                  disabled={isActive}
                  onClick={() =>
                    onStartChallenge(challenge.id)
                  }
                >
                  {isActive
                    ? "Challenge Active"
                    : "Start Challenge"}
                </Button>
              )}
            </Paper>
          );
        })}
      </Box>
    </Paper>
  );
}
