const wordListCache = {};

const readAllWordsIntoArray = (numLetters) => {
  if (!wordListCache[numLetters]) {
    const url = `${process.env.PUBLIC_URL}/words/${numLetters}.json`;
    wordListCache[numLetters] = fetch(url, {
      headers: { Accept: "application/json" },
    })
      .then((r) => r.json())
      .then((json) => ({ list: json.words, set: new Set(json.words) }))
      .catch((error) => {
        delete wordListCache[numLetters];
        throw error;
      });
  }
  return wordListCache[numLetters];
};

export const getWord = async (numLetters) => {
  const { list } = await readAllWordsIntoArray(numLetters);
  return list[Math.floor(Math.random() * list.length)];
};

export const validateWord = async (wordToCheck, numLetters) => {
  const { set } = await readAllWordsIntoArray(numLetters);
  return set.has(wordToCheck.toLowerCase());
};
