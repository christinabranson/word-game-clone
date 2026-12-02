import React from "react";
import { VALID_NUM_LETTERS } from "../config";
import styles from "./LengthPicker.module.css";

const LengthPicker = ({ value, onChange, includeAll = false, label = "Word length" }) => {
  const options = includeAll ? ["all", ...VALID_NUM_LETTERS] : VALID_NUM_LETTERS;
  return (
    <div className={styles.picker} role="group" aria-label={label}>
      {options.map((option) => (
        <button
          key={option}
          type="button"
          className={`${styles.pill} ${option === value ? styles.active : ""}`}
          onClick={() => onChange(option)}
          aria-pressed={option === value}
          aria-label={option === "all" ? "All lengths" : `${option} letters`}
        >
          {option === "all" ? "All" : option}
        </button>
      ))}
    </div>
  );
};

export default LengthPicker;
