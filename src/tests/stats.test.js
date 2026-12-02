import { bucketIndex, emptyStats, recordResult, summarize } from "../game/stats";

describe("# bucketIndex", () => {
  test.each([
    [1, 0], [2, 0], [3, 1], [6, 4], [7, 5], [8, 5], [9, 6], [10, 6], [11, 7], [40, 7],
  ])("%i guesses -> bucket %i", (count, bucket) => {
    expect(bucketIndex(count)).toBe(bucket);
  });
});

describe("# recordResult", () => {
  test("a win increments played, wins, streak and the distribution", () => {
    const stats = recordResult(emptyStats(), { numLetters: 5, won: true, guessCount: 4 });
    expect(stats.streak).toBe(1);
    expect(stats.maxStreak).toBe(1);
    expect(stats.byLength[5]).toMatchObject({ played: 1, wins: 1, totalGuesses: 4 });
    expect(stats.byLength[5].dist[bucketIndex(4)]).toBe(1);
  });

  test("giving up resets the streak but keeps the best streak", () => {
    let stats = emptyStats();
    stats = recordResult(stats, { numLetters: 5, won: true, guessCount: 3 });
    stats = recordResult(stats, { numLetters: 5, won: true, guessCount: 3 });
    stats = recordResult(stats, { numLetters: 5, won: false, guessCount: 2 });
    expect(stats.streak).toBe(0);
    expect(stats.maxStreak).toBe(2);
    expect(stats.byLength[5]).toMatchObject({ played: 3, wins: 2 });
  });

  test("does not mutate the previous stats", () => {
    const before = emptyStats();
    recordResult(before, { numLetters: 6, won: true, guessCount: 5 });
    expect(before.byLength).toEqual({});
  });
});

describe("# summarize", () => {
  test("aggregates across lengths and filters by length", () => {
    let stats = emptyStats();
    stats = recordResult(stats, { numLetters: 4, won: true, guessCount: 2 });
    stats = recordResult(stats, { numLetters: 8, won: true, guessCount: 8 });
    stats = recordResult(stats, { numLetters: 8, won: false, guessCount: 3 });

    const all = summarize(stats, "all");
    expect(all).toMatchObject({ played: 3, wins: 2, avgGuesses: 5 });
    expect(summarize(stats, 8)).toMatchObject({ played: 2, wins: 1, avgGuesses: 8 });
    expect(summarize(stats, 10)).toMatchObject({ played: 0, wins: 0, avgGuesses: 0 });
  });
});
