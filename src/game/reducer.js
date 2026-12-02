import { DEFAULT_NUM_LETTERS } from "../config";

export const GAME_ACTIONS = {
  START: "game/start",
  RESTORE: "game/restore",
  TYPE_LETTER: "game/typeLetter",
  BACKSPACE: "game/backspace",
  ADD_GUESS: "game/addGuess",
  GIVE_UP: "game/giveUp",
  MARK_RECORDED: "game/markRecorded",
};

export const initialState = {
  numLetters: DEFAULT_NUM_LETTERS,
  word: null,
  guesses: [], // lowercase strings
  currentGuess: "",
  status: "loading", // loading | playing | won | gave_up
  statsRecorded: false,
};

export const isOver = (state) => state.status === "won" || state.status === "gave_up";

export const gameReducer = (state, action) => {
  switch (action.type) {
    case GAME_ACTIONS.START:
      return {
        ...initialState,
        numLetters: action.payload.numLetters,
        word: action.payload.word,
        status: "playing",
      };
    case GAME_ACTIONS.RESTORE:
      return { ...initialState, ...action.payload, currentGuess: "" };
    case GAME_ACTIONS.TYPE_LETTER:
      if (state.status !== "playing" || state.currentGuess.length >= state.numLetters) {
        return state;
      }
      return { ...state, currentGuess: state.currentGuess + action.payload.letter };
    case GAME_ACTIONS.BACKSPACE:
      if (state.status !== "playing") return state;
      return { ...state, currentGuess: state.currentGuess.slice(0, -1) };
    case GAME_ACTIONS.ADD_GUESS: {
      if (state.status !== "playing") return state;
      const guess = action.payload.guess.toLowerCase();
      return {
        ...state,
        guesses: [...state.guesses, guess],
        currentGuess: "",
        status: guess === state.word ? "won" : "playing",
      };
    }
    case GAME_ACTIONS.GIVE_UP:
      if (state.status !== "playing") return state;
      return { ...state, status: "gave_up" };
    case GAME_ACTIONS.MARK_RECORDED:
      return { ...state, statsRecorded: true };
    default:
      throw new Error(`Unhandled action type: ${action.type}`);
  }
};
