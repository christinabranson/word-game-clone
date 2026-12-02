import React from "react";
import styles from "./Actions.module.css";

const Actions = ({ isOver, onNewGame, onGiveUp, onShowResult }) => (
  <div className={styles.actions}>
    <button type="button" className="pill" onClick={onNewGame}>
      New game
    </button>
    {isOver ? (
      <button type="button" className="pill pill--muted" onClick={onShowResult}>
        View result
      </button>
    ) : (
      <button type="button" className="pill pill--muted" onClick={onGiveUp}>
        Give up
      </button>
    )}
  </div>
);

export default Actions;
