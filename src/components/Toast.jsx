import React from "react";
import styles from "./Toast.module.css";

// Always rendered so screen readers pick up changes to the live region.
const Toast = ({ message }) => (
  <div className={styles.toast} role="status" aria-live="polite">
    {message}
  </div>
);

export default Toast;
