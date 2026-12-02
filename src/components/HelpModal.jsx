import React from "react";
import { APP_NAME, LINKS } from "../config";
import Modal from "./Modal/Modal";
import styles from "./HelpModal.module.css";

const Swatch = ({ tone, letter }) => (
  <span className={`${styles.swatch} ${styles[tone]}`} aria-hidden="true">
    {letter}
  </span>
);

const HelpModal = ({ onClose }) => (
  <Modal label="How to play" onClose={onClose}>
    <h2 className={styles.title}>How to play</h2>
    <p>
      Guess the word. Guess as many times as you want. Pick 4–10 letters above, and every
      guess must be a real word that fills the row.
    </p>
    <ul className={styles.legend}>
      <li>
        <Swatch tone="good" letter="A" /> Right letter, right spot
      </li>
      <li>
        <Swatch tone="near" letter="B" /> Right letter, wrong spot
      </li>
      <li>
        <Swatch tone="miss" letter="C" /> Not in the word
      </li>
    </ul>
    <p>Stuck? Give up to reveal the word. That ends your streak, so no pressure.</p>
    <p>
      Too hard? Try the <a href={LINKS.cheat} target="_blank" rel="noreferrer">cheating tool</a>{" "}
      to narrow down the possibilities.
    </p>
    <div className={styles.about}>
      <p>
        {APP_NAME} is an open-source project. Check it out on{" "}
        <a href={LINKS.github} target="_blank" rel="noreferrer">GitHub</a> or{" "}
        <a href={LINKS.issues} target="_blank" rel="noreferrer">file an issue</a>.
      </p>
      <p>
        Words come from the Tournament Word &amp; ENABLE lists at{" "}
        <a href={LINKS.wordLists} target="_blank" rel="noreferrer">
          Natural Language Corpus Data: Beautiful Data
        </a>
        . Sorry in advance for any weirdness there.
      </p>
    </div>
    <button type="button" className="btn-primary" onClick={onClose}>
      Got it
    </button>
  </Modal>
);

export default HelpModal;
