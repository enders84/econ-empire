const SUPABASE_URL = "https://mjjdkhfwgstyhaklrwbk.supabase.co";
const SUPABASE_PUBLISHABLE_KEY = "sb_publishable_Y4yJpBjvKz3NC2rizzdhJw_o9Ai2M_P";
const OFFLINE_CLASSROOM = import.meta.env.MODE === "offline";
const OFFLINE_STORAGE_KEY = "macroEmpireOfflineScores";

export interface MacroLeaderboardEntry {
  id: string;
  player_name: string;
  score: number;
  total_gdp_growth: number;
  inflation: number;
  unemployment: number;
  debt_to_gdp: number;
  approval: number;
  world_rank: number;
  created_at: string;
}

export interface MacroScoreSubmission {
  player_name: string;
  score: number;
  total_gdp_growth: number;
  inflation: number;
  unemployment: number;
  debt_to_gdp: number;
  approval: number;
  world_rank: number;
}

const headers = {
  apikey: SUPABASE_PUBLISHABLE_KEY,
  Authorization: `Bearer ${SUPABASE_PUBLISHABLE_KEY}`,
  "Content-Type": "application/json",
};

function readOfflineScores(): MacroLeaderboardEntry[] {
  try {
    const raw = localStorage.getItem(OFFLINE_STORAGE_KEY);
    if (!raw) return [];

    const parsed = JSON.parse(raw) as MacroLeaderboardEntry[];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function writeOfflineScores(rows: MacroLeaderboardEntry[]): void {
  try {
    localStorage.setItem(
      OFFLINE_STORAGE_KEY,
      JSON.stringify(rows),
    );
  } catch {
    // The simulator remains usable if managed
    // classroom browsers disable local storage.
  }
}

function bestScores(
  rows: MacroLeaderboardEntry[],
  limit: number,
): MacroLeaderboardEntry[] {
  const bestByPlayer =
    new Map<string, MacroLeaderboardEntry>();

  for (const row of rows) {
    const key = row.player_name.trim().toLowerCase();
    const currentBest = bestByPlayer.get(key);

    if (!currentBest || row.score > currentBest.score) {
      bestByPlayer.set(key, row);
    }
  }

  return [...bestByPlayer.values()]
    .sort((a, b) =>
      b.score !== a.score
        ? b.score - a.score
        : new Date(a.created_at).getTime() -
          new Date(b.created_at).getTime(),
    )
    .slice(0, limit);
}

export async function submitMacroScore(
  submission: MacroScoreSubmission,
): Promise<void> {
  if (OFFLINE_CLASSROOM) {
    const rows = readOfflineScores();
    const id =
      typeof crypto !== "undefined" &&
      "randomUUID" in crypto
        ? crypto.randomUUID()
        : `offline-${Date.now()}-${Math.random()}`;

    rows.push({
      id,
      ...submission,
      created_at: new Date().toISOString(),
    });

    writeOfflineScores(rows);
    return;
  }

  const response = await fetch(
    `${SUPABASE_URL}/rest/v1/macro_empire_scores`,
    {
      method: "POST",
      headers: {
        ...headers,
        Prefer: "return=minimal",
      },
      body: JSON.stringify(submission),
    },
  );

  if (!response.ok) {
    const message = await response.text();
    throw new Error(message || "Unable to submit score.");
  }
}

export async function fetchMacroLeaderboard(
  limit = 100,
): Promise<MacroLeaderboardEntry[]> {
  if (OFFLINE_CLASSROOM) {
    return bestScores(
      readOfflineScores(),
      Math.min(limit, 25),
    );
  }

  const response = await fetch(
    `${SUPABASE_URL}/rest/v1/macro_empire_scores?select=*&order=score.desc,created_at.asc&limit=${limit}`,
    { headers },
  );

  if (!response.ok) {
    const message = await response.text();
    throw new Error(message || "Unable to load leaderboard.");
  }

  const rows =
    (await response.json()) as MacroLeaderboardEntry[];

  return bestScores(rows, 25);
}
