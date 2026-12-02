import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useReducer,
  useRef,
  useState,
} from "react";
import { DEFAULT_NUM_LETTERS, STORAGE_KEYS } from "../config";
import { getWord, validateWord } from "../dictionary/handleWords";
import { GAME_ACTIONS, gameReducer, initialState, isOver } from "./reducer";
import { loadStats, recordResult, saveStats } from "./stats";

const GameContext = createContext(null);

export const useGame = () => useContext(GameContext);

const loadSavedGame = () => {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEYS.game));
    if (
      saved &&
      typeof saved.word === "string" &&
      saved.word.length === saved.numLetters &&
      Array.isArray(saved.guesses)
    ) {
      return saved;
    }
  } catch (e) {
    /* ignore corrupt data */
  }
  return null;
};

export const GameProvider = ({ children }) => {
  const [state, dispatch] = useReducer(gameReducer, initialState);
  const [stats, setStats] = useState(loadStats);
  const [loadError, setLoadError] = useState(false);
  const stateRef = useRef(state);
  stateRef.current = state;
  const submitting = useRef(false);

  const startNewGame = useCallback(async (numLetters) => {
    try {
      const word = await getWord(numLetters);
      setLoadError(false);
      dispatch({ type: GAME_ACTIONS.START, payload: { numLetters, word } });
    } catch (e) {
      setLoadError(true);
    }
  }, []);

  // Resume the saved game, or start a fresh one.
  useEffect(() => {
    const saved = loadSavedGame();
    if (saved) {
      dispatch({ type: GAME_ACTIONS.RESTORE, payload: saved });
    } else {
      startNewGame(DEFAULT_NUM_LETTERS);
    }
  }, [startNewGame]);

  // Persist everything except the half-typed guess.
  useEffect(() => {
    if (state.status === "loading") return;
    const { currentGuess, ...toSave } = state;
    try {
      localStorage.setItem(STORAGE_KEYS.game, JSON.stringify(toSave));
    } catch (e) {
      /* storage unavailable */
    }
  }, [state]);

  // Record stats exactly once per finished game (even across reloads).
  useEffect(() => {
    if (!isOver(state) || state.statsRecorded) return;
    const next = recordResult(stats, {
      numLetters: state.numLetters,
      won: state.status === "won",
      guessCount: state.guesses.length,
    });
    saveStats(next);
    setStats(next);
    dispatch({ type: GAME_ACTIONS.MARK_RECORDED });
  }, [state, stats]);

  const typeLetter = useCallback((letter) => {
    dispatch({ type: GAME_ACTIONS.TYPE_LETTER, payload: { letter } });
  }, []);

  const backspace = useCallback(() => dispatch({ type: GAME_ACTIONS.BACKSPACE }), []);

  const giveUp = useCallback(() => dispatch({ type: GAME_ACTIONS.GIVE_UP }), []);

  /** Resolves to "ok" | "short" | "invalid" | "busy". */
  const submitGuess = useCallback(async () => {
    const current = stateRef.current;
    if (current.status !== "playing" || submitting.current) return "busy";
    if (current.currentGuess.length < current.numLetters) return "short";

    submitting.current = true;
    try {
      const guess = current.currentGuess;
      const isValid = await validateWord(guess, current.numLetters);
      if (!isValid) return "invalid";
      dispatch({ type: GAME_ACTIONS.ADD_GUESS, payload: { guess } });
      return "ok";
    } catch (e) {
      return "invalid";
    } finally {
      submitting.current = false;
    }
  }, []);

  const value = {
    state,
    stats,
    loadError,
    startNewGame,
    typeLetter,
    backspace,
    submitGuess,
    giveUp,
  };

  return <GameContext.Provider value={value}>{children}</GameContext.Provider>;
};
