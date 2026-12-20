import {
  Accordion,
  AccordionDetails,
  AccordionSummary,
  Box,
  Chip,
  Paper,
  Typography,
} from "@mui/material";

import { microLessons } from "../data/microLessons";

export default function MicroLessonLibrary() {
  return (
    <Paper sx={{ p: 3, borderRadius: 3 }}>
      <Typography
        variant="h5"
        sx={{ fontWeight: 800 }}
      >
        Micro Lesson Library
      </Typography>

      <Typography
        color="text.secondary"
        sx={{ mt: 0.5, mb: 3 }}
      >
        Learn the idea first, then apply it in the
        firm's decisions, graphs, and learning
        challenges.
      </Typography>

      <Box>
        {microLessons.map((lesson) => (
          <Accordion
            key={lesson.id}
            disableGutters
            sx={{
              mb: 1,
              border: "1px solid",
              borderColor: "divider",
              "&:before": { display: "none" },
            }}
          >
            <AccordionSummary
              expandIcon={
                <Typography
                  component="span"
                  aria-hidden="true"
                  sx={{ fontSize: "1.25rem" }}
                >
                  +
                </Typography>
              }
            >
              <Box sx={{ minWidth: 0 }}>
                <Typography sx={{ fontWeight: 800 }}>
                  {lesson.title}
                </Typography>
                <Typography
                  variant="body2"
                  color="text.secondary"
                >
                  {lesson.subtitle}
                </Typography>
              </Box>
            </AccordionSummary>

            <AccordionDetails>
              <Typography
                variant="overline"
                color="primary.main"
                sx={{ fontWeight: 800 }}
              >
                Core Idea
              </Typography>

              <Typography sx={{ mb: 2 }}>
                {lesson.coreIdea}
              </Typography>

              <Typography
                sx={{ fontWeight: 800, mb: 1 }}
              >
                Key Relationships
              </Typography>

              <Box
                component="ul"
                sx={{ mt: 0, pl: 3 }}
              >
                {lesson.keyRelationships.map(
                  (item) => (
                    <Typography
                      component="li"
                      key={item}
                      sx={{ mb: 0.75 }}
                    >
                      {item}
                    </Typography>
                  ),
                )}
              </Box>

              <Typography
                sx={{ fontWeight: 800, mb: 1 }}
              >
                Decision Rules
              </Typography>

              <Box
                sx={{
                  display: "flex",
                  flexWrap: "wrap",
                  gap: 1,
                  mb: 2,
                }}
              >
                {lesson.decisionRules.map(
                  (rule) => (
                    <Chip
                      key={rule}
                      label={rule}
                      variant="outlined"
                    />
                  ),
                )}
              </Box>

              <Paper
                variant="outlined"
                sx={{ p: 2, mb: 2 }}
              >
                <Typography
                  variant="body2"
                  sx={{ fontWeight: 800 }}
                >
                  Example
                </Typography>
                <Typography
                  variant="body2"
                  color="text.secondary"
                >
                  {lesson.example}
                </Typography>
              </Paper>

              <Paper
                variant="outlined"
                sx={{
                  p: 2,
                  bgcolor: "action.hover",
                }}
              >
                <Typography
                  variant="body2"
                  color="primary.main"
                  sx={{ fontWeight: 800 }}
                >
                  Try This Next
                </Typography>
                <Typography variant="body2">
                  {lesson.tryNext}
                </Typography>
              </Paper>
            </AccordionDetails>
          </Accordion>
        ))}
      </Box>
    </Paper>
  );
}
