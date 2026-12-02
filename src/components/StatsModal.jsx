import React, { useState } from "react";
import { DIST_BUCKETS, summarize } from "../game/stats";
import LengthPicker from "./LengthPicker";
import Modal from "./Modal/Modal";
import styles from "./StatsModal.module.css";

const StatsModal = ({ stats, defaultLength, onClose }) => {
  const [length, setLength] = useState(defaultLength);
  const summary = summarize(stats, length);
  const maxCount = Math.max(1, ...summary.dist);

  const cells = [
    { value: summary.played, label: "Played" },
    { value: summary.wins, label: "Solved" },
    { value: stats.streak, label: "Streak" },
    { value: summary.wins ? summary.avgGuesses.toFixed(1) : "–", label: "Avg guesses" },
  ];

  return (
    <Modal label="Statistics" onClose={onClose} maxWidth={400}>
      <h2 className={styles.title}>Statistics</h2>
      <div className={styles.filter}>
        <LengthPicker value={length} onChange={setLength} includeAll label="Filter by length" />
      </div>
      <div className={styles.cells}>
        {cells.map((cell) => (
          <div key={cell.label} className={styles.cell}>
            <div className={styles.value}>{cell.value}</div>
            <div className="mono-label">{cell.label}</div>
          </div>
        ))}
      </div>
      <p className={`mono-label ${styles.best}`}>Best streak {stats.maxStreak}</p>

      <h3 className={`mono-label ${styles.distTitle}`}>Guesses to solve</h3>
      <ul className={styles.dist}>
        {DIST_BUCKETS.map((bucket, i) => {
          const count = summary.dist[i];
          return (
            <li key={bucket} className={styles.distRow}>
              <span className={`mono-label ${styles.bucket}`}>{bucket}</span>
              <span
                className={`${styles.bar} ${count ? styles.hasCount : ""}`}
                style={{ width: `${Math.max(8, (100 * count) / maxCount)}%` }}
                aria-label={`${count} solved in ${bucket} guesses`}
              >
                {count}
              </span>
            </li>
          );
        })}
      </ul>
      <button type="button" className={`btn-primary ${styles.close}`} onClick={onClose}>
        Close
      </button>
    </Modal>
  );
};

export default StatsModal;
