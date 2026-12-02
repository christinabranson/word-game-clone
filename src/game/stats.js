import { STORAGE_KEYS, VALID_NUM_LETTERS } from "../config";

// Unlimited guesses, so the distribution is bucketed rather than one row per guess.
export const DIST_BUCKETS = ["1–2", "3", "4", "5", "6", "7–8", "9–10", "11+"];

export const bucketIndex = (guessCount) => {
  if (guessCount <= 2) return 0;
  if (guessCount <= 6) return guessCount - 2;
  if (guessCount <= 8) return 5;
  if (guessCount <= 10) return 6;
  return 7;
};

const emptyLength = () => ({
  played: 0,
  wins: 0,
  totalGuesses: 0,
  dist: DIST_BUCKETS.map(() => 0),
});

export const emptyStats = () => ({
  streak: 0,
  maxStreak: 0,
  byLength: {},
});

export const loadStats = () => {
  try {
    const parsed = JSON.parse(localStorage.getItem(STORAGE_KEYS.stats));
    if (parsed && parsed.byLength) return parsed;
  } catch (e) {
    /* fall through */
  }
  return emptyStats();
};

export const saveStats = (stats) => {
  try {
    localStorage.setItem(STORAGE_KEYS.stats, JSON.stringify(stats));
  } catch (e) {
    /* storage unavailable; stats just won't persist */
  }
};

/** Pure: returns new stats after a finished game. Giving up counts as a loss. */
export const recordResult = (stats, { numLetters, won, guessCount }) => {
  const previous = stats.byLength[numLetters] || emptyLength();
  const entry = { ...previous, dist: [...previous.dist], played: previous.played + 1 };
  let streak = 0;
  if (won) {
    entry.wins += 1;
    entry.totalGuesses += guessCount;
    entry.dist[bucketIndex(guessCount)] += 1;
    streak = stats.streak + 1;
  }
  return {
    streak,
    maxStreak: Math.max(stats.maxStreak, streak),
    byLength: { ...stats.byLength, [numLetters]: entry },
  };
};

/** Summary for one length, or all lengths when `numLetters` is "all". */
export const summarize = (stats, numLetters = "all") => {
  const lengths = numLetters === "all" ? VALID_NUM_LETTERS : [numLetters];
  const total = emptyLength();
  lengths.forEach((n) => {
    const entry = stats.byLength[n];
    if (!entry) return;
    total.played += entry.played;
    total.wins += entry.wins;
    total.totalGuesses += entry.totalGuesses;
    entry.dist.forEach((count, i) => {
      total.dist[i] += count;
    });
  });
  return {
    played: total.played,
    wins: total.wins,
    avgGuesses: total.wins ? total.totalGuesses / total.wins : 0,
    dist: total.dist,
  };
};
