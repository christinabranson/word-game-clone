import React from "react";
import styles from "./Keyboard.module.css";

const ROWS = [
  "qwertyuiop".split(""),
  "asdfghjkl".split(""),
  ["enter", ..."zxcvbnm".split(""), "back"],
];

const STATUS_LABEL = { good: "correct", near: "in word", miss: "not in word" };

const Keyboard = ({ statuses, onKey }) => (
  <div className={styles.keyboard} role="group" aria-label="Keyboard">
    {ROWS.map((row, rowIndex) => (
      <div
        key={rowIndex}
        className={`${styles.row} ${rowIndex === 1 ? styles.indented : ""}`}
      >
        {row.map((key) => {
          const special = key.length > 1;
          const status = statuses[key];
          const label = key === "back" ? "Backspace" : key === "enter" ? "Enter" : key;
          return (
            <button
              key={key}
              type="button"
              data-key={key}
              className={`${styles.key} ${special ? styles.special : ""} ${
                status ? styles[status] : ""
              }`}
              onClick={() => onKey(key)}
              aria-label={status ? `${label}, ${STATUS_LABEL[status]}` : label}
            >
              {key === "back" ? "⌫" : key}
            </button>
          );
        })}
      </div>
    ))}
  </div>
);

export default Keyboard;
