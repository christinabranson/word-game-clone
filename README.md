# Word Game Clone

## Just a clone of a popular word guessing game.

Built in React over a few hours (and improved over longer), because my dad didn't want to wait a whole day to play another round.

Play online at: https://christinabranson.github.io/word-game-clone/

![alt text](screenshot.png "Gameplay screenshot")

## The Code

The UI is build in React (*mental TODO to convert type a Typescript project?). Instead of the standard 5 letters that *other* word game has - *cough, cough* - players can choose up to 10 letters for added ~~difficulty~~ fun! And there's no six-guess limit: guess as many times as you like.

Styling is plain CSS: design tokens live in `src/styles/theme.css` (light and dark themes) and each component has its own CSS Module. The product name and localStorage keys are in `src/config.js`.

Game progress, stats (played, solved, streak, average guesses and a guess distribution, filterable by word length) and the theme are all saved locally in your browser.

The available words were generated with a small Python program located in `python-converter` which takes large lists of words for Scrabble tournament purposes, and creates files for various word lengths.

## Too hard? Cheat!

I've created a cheating tool ([Github](https://github.com/christinabranson/word-game-cheat)), available at https://christinabranson.github.io/word-game-cheat/

## Coming soon? Maybe? Who knows?

- Add the ability to share a particurly game (without giving the word away, obviously)