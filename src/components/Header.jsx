import React from "react";
import { APP_NAME } from "../config";
import styles from "./Header.module.css";

const Header = ({ subtitle, theme, onHelp, onStats, onToggleTheme }) => (
  <header className={styles.header}>
    <button type="button" className="icon-btn" onClick={onHelp} aria-label="How to play">
      ?
    </button>
    <div className={styles.title}>
      <h1>{APP_NAME}</h1>
      <div className="mono-label">{subtitle}</div>
    </div>
    <div className={styles.right}>
      <button type="button" className="icon-btn" onClick={onStats} aria-label="Statistics">
        ▥
      </button>
      <button
        type="button"
        className="icon-btn"
        onClick={onToggleTheme}
        aria-label={theme === "dark" ? "Switch to light theme" : "Switch to dark theme"}
      >
        {theme === "dark" ? "☀" : "☾"}
      </button>
    </div>
  </header>
);

export default Header;
