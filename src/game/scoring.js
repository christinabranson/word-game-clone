export const makeLowercased = (wordList) =>
  wordList.map((item) => item.toLowerCase());

const STATUS_RANK = { miss: 0, near: 1, good: 2 };

/**
 * Two-pass scoring: greens first, then yellows that respect letter counts.
 * Returns [{ value, status: "good" | "near" | "miss" }] for each letter of the guess.
 */
export const getGuessAnalysis = (guess, word) => {
  const loweredGuess = makeLowercased(guess);
  const loweredWord = makeLowercased(word.split(""));

  const remaining = loweredWord.map((letter, index) =>
    letter === loweredGuess[index] ? null : letter
  );

  return loweredGuess.map((guessLetter, index) => {
    if (loweredWord[index] === guessLetter) {
      return { value: guessLetter, status: "good" };
    }
    const remainingIndex = remaining.indexOf(guessLetter);
    if (remainingIndex > -1) {
      remaining[remainingIndex] = null;
      return { value: guessLetter, status: "near" };
    }
    return { value: guessLetter, status: "miss" };
  });
};

/** Best known status per letter across all guesses, for coloring the keyboard. */
export const getKeyStatuses = (guesses, word) => {
  const best = {};
  guesses.forEach((guess) => {
    getGuessAnalysis(guess.split(""), word).forEach(({ value, status }) => {
      if (best[value] === undefined || STATUS_RANK[status] > STATUS_RANK[best[value]]) {
        best[value] = status;
      }
    });
  });
  return best;
};
