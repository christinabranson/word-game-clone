import { GAME_ACTIONS, gameReducer, initialState, isOver } from "../game/reducer";
import { getResultCopy } from "../components/ResultModal";
import { getKeyStatuses } from "../game/scoring";

const start = (word = "cat") =>
  gameReducer(initialState, {
    type: GAME_ACTIONS.START,
    payload: { numLetters: word.length, word },
  });

describe("# gameReducer", () => {
  test("typing is capped at the word length and backspace removes a letter", () => {
    let state = start();
    "catx".split("").forEach((letter) => {
      state = gameReducer(state, { type: GAME_ACTIONS.TYPE_LETTER, payload: { letter } });
    });
    expect(state.currentGuess).toBe("cat");
    state = gameReducer(state, { type: GAME_ACTIONS.BACKSPACE });
    expect(state.currentGuess).toBe("ca");
  });

  test("guesses are unlimited until the word is found", () => {
    let state = start();
    for (let i = 0; i < 12; i++) {
      state = gameReducer(state, { type: GAME_ACTIONS.ADD_GUESS, payload: { guess: "dog" } });
    }
    expect(state.guesses).toHaveLength(12);
    expect(state.status).toBe("playing");
    state = gameReducer(state, { type: GAME_ACTIONS.ADD_GUESS, payload: { guess: "CAT" } });
    expect(state.status).toBe("won");
    expect(isOver(state)).toBe(true);
  });

  test("no input is accepted once the game is over", () => {
    let state = gameReducer(start(), { type: GAME_ACTIONS.GIVE_UP });
    expect(state.status).toBe("gave_up");
    state = gameReducer(state, { type: GAME_ACTIONS.TYPE_LETTER, payload: { letter: "a" } });
    state = gameReducer(state, { type: GAME_ACTIONS.ADD_GUESS, payload: { guess: "cat" } });
    expect(state.currentGuess).toBe("");
    expect(state.guesses).toEqual([]);
  });
});

describe("# getKeyStatuses", () => {
  test("keeps the best status per letter (good > near > miss)", () => {
    // "tact" vs "cat": guess1 "tac" -> t near, a good, c near; guess2 "cat" -> all good
    expect(getKeyStatuses(["tac"], "cat")).toEqual({ t: "near", a: "good", c: "near" });
    expect(getKeyStatuses(["tac", "cat"], "cat")).toEqual({ t: "good", a: "good", c: "good" });
  });
});

describe("# getResultCopy", () => {
  test("scales win titles with effort and handles giving up", () => {
    expect(getResultCopy({ status: "won", guessCount: 1 }).title).toBe("Genius");
    expect(getResultCopy({ status: "won", guessCount: 6 }).title).toBe("Phew");
    expect(getResultCopy({ status: "won", guessCount: 9 })).toEqual({
      kicker: "Solved in 9 guesses",
      title: "Got there",
    });
    expect(getResultCopy({ status: "gave_up", guessCount: 3 }).title).toBe("You gave up");
  });
});
