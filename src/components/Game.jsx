import React, { useCallback, useEffect, useRef, useState } from "react";
import { DEFAULT_NUM_LETTERS } from "../config";
import { isOver } from "../game/reducer";
import { useGame } from "../game/GameContext";
import { getKeyStatuses } from "../game/scoring";
import { useTheme } from "../hooks/useTheme";
import Actions from "./Actions";
import Board from "./Board";
import Header from "./Header";
import HelpModal from "./HelpModal";
import Keyboard from "./Keyboard";
import LengthPicker from "./LengthPicker";
import ResultModal from "./ResultModal";
import StatsModal from "./StatsModal";
import Toast from "./Toast";
import styles from "./Game.module.css";

const MESSAGES = { short: "Not enough letters", invalid: "Not a valid word" };
const RESULT_DELAY_MS = 700;

const Game = () => {
  const { state, stats, loadError, startNewGame, typeLetter, backspace, submitGuess, giveUp } =
    useGame();
  const { theme, toggleTheme } = useTheme();
  const [message, setMessage] = useState("");
  const [modal, setModal] = useState(null); // null | "help" | "stats" | "result"
  const messageTimer = useRef(null);
  const previousStatus = useRef(state.status);

  const isPlaying = state.status === "playing";
  const over = isOver(state);

  const flash = useCallback((text) => {
    setMessage(text);
    clearTimeout(messageTimer.current);
    messageTimer.current = setTimeout(() => setMessage(""), 1500);
  }, []);

  const handleKey = useCallback(
    async (key) => {
      if (modal) return;
      if (key === "back") return backspace();
      if (key === "enter") {
        const outcome = await submitGuess();
        if (MESSAGES[outcome]) flash(MESSAGES[outcome]);
        return;
      }
      typeLetter(key);
    },
    [modal, backspace, submitGuess, typeLetter, flash]
  );

  // Physical keyboard.
  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.metaKey || e.ctrlKey || e.altKey || modal) return;
      // Don't hijack Enter/Space on focused header or action buttons.
      if (e.target.tagName === "BUTTON" && !e.target.dataset.key) return;
      let key = null;
      if (e.key === "Enter") key = "enter";
      else if (e.key === "Backspace") key = "back";
      else if (/^[a-z]$/i.test(e.key)) key = e.key.toLowerCase();
      if (!key) return;
      e.preventDefault();
      handleKey(key);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [modal, handleKey]);

  // Open the result modal shortly after a game ends in this session
  // (not when restoring an already-finished game).
  useEffect(() => {
    const wasPlaying = previousStatus.current === "playing";
    previousStatus.current = state.status;
    if (!(wasPlaying && over)) return undefined;
    const timer = setTimeout(() => setModal("result"), RESULT_DELAY_MS);
    return () => clearTimeout(timer);
  }, [state.status, over]);

  useEffect(() => () => clearTimeout(messageTimer.current), []);

  const handleNewGame = (numLetters = state.numLetters) => {
    setModal(null);
    setMessage("");
    startNewGame(numLetters);
  };

  const handleChangeLength = (numLetters) => {
    if (numLetters !== state.numLetters) handleNewGame(numLetters);
  };

  const subtitle = `${state.numLetters} letters · ${state.guesses.length} ${
    state.guesses.length === 1 ? "guess" : "guesses"
  }`;
  const ready = state.word && state.status !== "loading";

  return (
    <div className={styles.app}>
      <Header
        subtitle={subtitle}
        theme={theme}
        onHelp={() => setModal("help")}
        onStats={() => setModal("stats")}
        onToggleTheme={toggleTheme}
      />
      <main className={styles.main}>
        <LengthPicker value={state.numLetters} onChange={handleChangeLength} />
        <Actions
          isOver={over}
          onNewGame={() => handleNewGame()}
          onGiveUp={giveUp}
          onShowResult={() => setModal("result")}
        />
        {loadError ? (
          <div className={styles.error} role="alert">
            Couldn’t load the word list.{" "}
            <button type="button" className="btn-secondary" onClick={() => handleNewGame()}>
              Try again
            </button>
          </div>
        ) : (
          <Toast message={message} />
        )}
        {ready && (
          <Board
            guesses={state.guesses}
            currentGuess={state.currentGuess}
            word={state.word}
            numLetters={state.numLetters}
            isPlaying={isPlaying}
          />
        )}
      </main>
      <Keyboard
        statuses={ready ? getKeyStatuses(state.guesses, state.word) : {}}
        onKey={handleKey}
      />

      {modal === "help" && <HelpModal onClose={() => setModal(null)} />}
      {modal === "stats" && (
        <StatsModal
          stats={stats}
          defaultLength={state.numLetters || DEFAULT_NUM_LETTERS}
          onClose={() => setModal(null)}
        />
      )}
      {modal === "result" && over && (
        <ResultModal
          status={state.status}
          guessCount={state.guesses.length}
          word={state.word}
          streak={stats.streak}
          onPlayAgain={() => handleNewGame()}
          onViewStats={() => setModal("stats")}
          onClose={() => setModal(null)}
        />
      )}
    </div>
  );
};

export default Game;
