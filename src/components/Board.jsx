import React, { useEffect, useRef } from "react";
import { getGuessAnalysis } from "../game/scoring";
import styles from "./Board.module.css";

const STATUS_LABEL = { good: "correct", near: "in word, wrong spot", miss: "not in word" };

const tileSizeClass = (numLetters) =>
  numLetters > 8 ? styles.small : numLetters > 6 ? styles.medium : styles.large;

const Row = React.forwardRef(({ numLetters, cells }, ref) => (
  <div
    ref={ref}
    className={styles.row}
    style={{
      gridTemplateColumns: `repeat(${numLetters}, minmax(0, 1fr))`,
      gap: numLetters > 8 ? 4 : 6,
    }}
  >
    {cells.map((cell, i) => (
      <div
        key={i}
        className={`${styles.tile} ${tileSizeClass(numLetters)} ${
          cell.status ? styles[cell.status] : cell.letter ? styles.filled : ""
        }`}
        aria-label={
          cell.letter
            ? `${cell.letter}${cell.status ? `, ${STATUS_LABEL[cell.status]}` : ""}`
            : "empty"
        }
      >
        {cell.letter}
      </div>
    ))}
  </div>
));

const Board = ({ guesses, currentGuess, word, numLetters, isPlaying }) => {
  const lastRowRef = useRef(null);

  const rows = guesses.map((guess) =>
    getGuessAnalysis(guess.split(""), word).map(({ value, status }) => ({
      letter: value,
      status,
    }))
  );
  if (isPlaying) {
    rows.push(
      Array.from({ length: numLetters }, (_, i) => ({ letter: currentGuess[i] || "" }))
    );
  }

  // Keep the active row in view as the board grows.
  useEffect(() => {
    if (lastRowRef.current && lastRowRef.current.scrollIntoView) {
      lastRowRef.current.scrollIntoView({ block: "nearest", behavior: "smooth" });
    }
  }, [guesses.length, isPlaying]);

  return (
    <div
      className={styles.board}
      style={{ maxWidth: Math.min(560, numLetters * 66 + 32) }}
      role="group"
      aria-label={`Guess board, ${guesses.length} ${guesses.length === 1 ? "guess" : "guesses"} so far`}
    >
      {rows.map((cells, i) => (
        <Row
          key={i}
          ref={i === rows.length - 1 ? lastRowRef : null}
          numLetters={numLetters}
          cells={cells}
        />
      ))}
    </div>
  );
};

export default Board;
