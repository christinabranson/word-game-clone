import React from "react";
import Modal from "./Modal/Modal";
import styles from "./ResultModal.module.css";

const WIN_TITLES = ["Genius", "Magnificent", "Impressive", "Splendid", "Great", "Phew"];

export const getResultCopy = ({ status, guessCount }) => {
  if (status === "won") {
    return {
      kicker: `Solved in ${guessCount} ${guessCount === 1 ? "guess" : "guesses"}`,
      title: WIN_TITLES[guessCount - 1] || "Got there",
    };
  }
  return { kicker: "Better luck next time", title: "You gave up" };
};

const ResultModal = ({ status, guessCount, word, streak, onPlayAgain, onViewStats, onClose }) => {
  const { kicker, title } = getResultCopy({ status, guessCount });
  return (
    <Modal label="Game result" onClose={onClose} maxWidth={380} align="center">
      <div className="mono-label">{kicker}</div>
      <h2 className={styles.title}>{title}</h2>
      <p className={styles.word}>
        The word was <strong>{word.toUpperCase()}</strong>
      </p>
      <button type="button" className="btn-primary" onClick={onPlayAgain}>
        Play again
      </button>
      <div>
        <button type="button" className="btn-secondary" onClick={onViewStats}>
          View stats · streak {streak}
        </button>
      </div>
    </Modal>
  );
};

export default ResultModal;
