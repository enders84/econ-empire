import { useState } from "react";
import {
  Box,
  Button,
  Dialog,
  DialogContent,
  DialogTitle,
  Paper,
  TextField,
  Typography,
} from "@mui/material";

import type { MacroGameMode } from "../models/MacroGameMode";

interface MacroGameModeDialogProps {
  open: boolean;
  onSelectMode: (
    mode: MacroGameMode,
    playerName?: string,
  ) => void;
}

export default function MacroGameModeDialog({
  open,
  onSelectMode,
}: MacroGameModeDialogProps) {
  const [tournamentName, setTournamentName] =
    useState("");

  const validName =
    tournamentName.trim().length >= 2;

  return (
    <Dialog
      open={open}
      maxWidth="md"
      fullWidth
    >
      <DialogTitle
        sx={{
          fontWeight: 900,
          fontSize: "1.6rem",
        }}
      >
        Choose Game Mode
      </DialogTitle>

      <DialogContent>
        <Typography
          color="text.secondary"
          sx={{ mb: 3 }}
        >
          Choose whether you want to practice
          macroeconomics freely or play the scored
          12-year campaign.
        </Typography>

        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: {
              xs: "1fr",
              md: "1fr 1fr",
            },
            gap: 2,
          }}
        >
          <Paper
            variant="outlined"
            sx={{ p: 3 }}
          >
            <Typography
              variant="h5"
              sx={{ fontWeight: 900, mb: 1 }}
            >
              Learning Mode
            </Typography>

            <Typography
              color="text.secondary"
              sx={{ mb: 2 }}
            >
              Practice with no time limit and no
              election defeat. Experiment with taxes,
              interest rates, tariffs, and government
              spending while completing Macro Learning
              Challenges.
            </Typography>

            <Typography
              variant="body2"
              sx={{ mb: 3 }}
            >
              No leaderboard score is recorded. This
              mode is designed for exploration,
              discussion, and learning from policy
              tradeoffs.
            </Typography>

            <Button
              variant="contained"
              fullWidth
              onClick={() =>
                onSelectMode("Learning")
              }
            >
              Start Learning Mode
            </Button>
          </Paper>

          <Paper
            variant="outlined"
            sx={{ p: 3 }}
          >
            <Typography
              variant="h5"
              sx={{ fontWeight: 900, mb: 1 }}
            >
              Tournament Mode
            </Typography>

            <Typography
              color="text.secondary"
              sx={{ mb: 2 }}
            >
              Govern for 12 years, survive the
              elections in Years 4, 8, and 12, and
              earn an Economic Legacy Score out of
              1,000.
            </Typography>

            <TextField
              fullWidth
              label="Student name"
              value={tournamentName}
              onChange={(event) =>
                setTournamentName(
                  event.target.value,
                )
              }
              helperText="This name will be locked for the tournament and used on the leaderboard."
              slotProps={{
                htmlInput: { maxLength: 60 },
              }}
              sx={{ mb: 2 }}
            />

            <Button
              variant="outlined"
              fullWidth
              disabled={!validName}
              onClick={() =>
                onSelectMode(
                  "Tournament",
                  tournamentName.trim(),
                )
              }
            >
              Start Tournament
            </Button>
          </Paper>
        </Box>
      </DialogContent>
    </Dialog>
  );
}
