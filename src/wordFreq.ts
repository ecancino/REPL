const NON_WORDS: Set<string> = new Set([
  'the',
  'and',
  'of',
  'to',
  'a',
  'i',
  'it',
  'in',
  'or',
  'is',
  'd',
  's',
  'as',
  'so',
  'but',
  'be',
]);

/**
 * Counts the frequency of each word in the input string, ignoring common non-words.
 * @param words The input string to analyze for word frequency.
 * @returns A map where keys are words and values are their frequencies.
 */
export const wordFreq = (words: string): Map<string, number> => {
  const wordMap: Map<string, number> = new Map<string, number>();

  const regex = /\w+/g;
  let match: RegExpExecArray | null;

  while ((match = regex.exec(words)) !== null) {
    const word = match[0].toLowerCase();
    if (!NON_WORDS.has(word)) {
      if (!wordMap.has(word)) {
        wordMap.set(word, 1);
      } else {
        wordMap.set(word, (wordMap.get(word) ?? 0) + 1);
      }
    }
  }

  return wordMap;
};
