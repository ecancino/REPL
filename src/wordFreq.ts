const NON_WORDS = new Set<string>([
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
 * Converts a string into a list of words based on the provided regex pattern.
 *
 * @example
 * const input = 'Hello world! This is a test. Hello again, world.';
 * const result = regexToList(input, '\\w+');
 * console.log(result); // ['Hello', 'world', 'This', 'is', 'a', 'test', 'Hello', 'again', 'world']
 *
 * @param words The input string to analyze for word frequency.
 * @param regex The regular expression pattern to match words.
 * @returns An array of matched words.
 */
export const regexToList = (words: string, regex: string): string[] => {
  const wordList: string[] = [];
  const pattern = new RegExp(regex, 'g');
  let match: RegExpExecArray | null;

  while ((match = pattern.exec(words)) !== null) {
    wordList.push(match[0]);
  }

  return wordList;
};

/**
 * Counts the frequency of each word in the input string, ignoring common non-words.
 * @example
 * const input = 'Hello world! This is a test. Hello again, world.';
 * const result = wordFreq(input);
 * console.log(result); // Map { 'hello' => 2, 'world' => 2, 'this' => 1, 'test' => 1, 'again' => 1 }
 *
 * @param words The input string to analyze for word frequency.
 * @returns A map where keys are words and values are their frequencies.
 */
export const wordFreq = (words: string): Map<string, number> => {
  const wordMap: Map<string, number> = new Map<string, number>();

  for (const w of regexToList(words, '\\w+')
    .map(w => w.toLowerCase())
    .filter(w => !NON_WORDS.has(w))) {
    wordMap.set(w, (wordMap.get(w) ?? 0) + 1);
  }

  return wordMap;
};
