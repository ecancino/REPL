import { describe, expect, it } from 'vitest';

import { regexToList, wordFreq } from './wordFreq';

describe('wordFreq', () => {
  it('counts word frequencies correctly', () => {
    const input = 'hello world hello';
    const result = wordFreq(input);

    expect(result.get('hello')).toBe(2);
    expect(result.get('world')).toBe(1);
    expect(result.size).toBe(2);
  });

  it('is case insensitive', () => {
    const input = 'Hello HELLO hello World WORLD';
    const result = wordFreq(input);

    expect(result.get('hello')).toBe(3);
    expect(result.get('world')).toBe(2);
    expect(result.size).toBe(2);
  });

  it('filters out common non-words', () => {
    const input = 'the quick brown fox and the lazy dog';
    const result = wordFreq(input);

    // Should not contain filtered words
    expect(result.has('the')).toBe(false);
    expect(result.has('and')).toBe(false);

    // Should contain content words
    expect(result.get('quick')).toBe(1);
    expect(result.get('brown')).toBe(1);
    expect(result.get('fox')).toBe(1);
    expect(result.get('lazy')).toBe(1);
    expect(result.get('dog')).toBe(1);
    expect(result.size).toBe(5);
  });

  it('handles punctuation and special characters', () => {
    const input = 'hello, world! test-case test_case';
    const result = wordFreq(input);

    expect(result.get('hello')).toBe(1);
    expect(result.get('world')).toBe(1);
    expect(result.get('test')).toBe(1); // only once from "test-case"
    expect(result.get('case')).toBe(1); // only once from "test-case"
    expect(result.get('test_case')).toBe(1); // underscore keeps it as one word
    expect(result.size).toBe(5);
  });

  it('returns empty map for empty string', () => {
    const input = '';
    const result = wordFreq(input);

    expect(result.size).toBe(0);
  });

  it('returns empty map when input contains only non-words', () => {
    const input = 'the and of to a i it in or is';
    const result = wordFreq(input);

    expect(result.size).toBe(0);
  });

  it('returns empty map for string with only punctuation', () => {
    const input = '!@#$%^&*()+-=[]{}|;:,.<>?'; // removed underscore
    const result = wordFreq(input);

    expect(result.size).toBe(0);
  });

  it('handles numbers as words', () => {
    const input = 'test 123 test 456 123';
    const result = wordFreq(input);

    expect(result.get('test')).toBe(2);
    expect(result.get('123')).toBe(2);
    expect(result.get('456')).toBe(1);
    expect(result.size).toBe(3);
  });

  it('handles mixed alphanumeric words', () => {
    const input = 'test123 abc456 test123';
    const result = wordFreq(input);

    expect(result.get('test123')).toBe(2);
    expect(result.get('abc456')).toBe(1);
    expect(result.size).toBe(2);
  });

  it('handles single character words that are not filtered', () => {
    const input = 'x y z x';
    const result = wordFreq(input);

    expect(result.get('x')).toBe(2);
    expect(result.get('y')).toBe(1);
    expect(result.get('z')).toBe(1);
    expect(result.size).toBe(3);
  });

  it('filters single character non-words', () => {
    const input = 'hello d s world i a';
    const result = wordFreq(input);

    // 'd', 's', 'i', 'a' should be filtered out
    expect(result.has('d')).toBe(false);
    expect(result.has('s')).toBe(false);
    expect(result.has('i')).toBe(false);
    expect(result.has('a')).toBe(false);

    // Content words should remain
    expect(result.get('hello')).toBe(1);
    expect(result.get('world')).toBe(1);
    expect(result.size).toBe(2);
  });

  it('handles complex sentence with mixed content', () => {
    const input =
      'The quick brown fox jumps over the lazy dog, but the dog is sleeping.';
    const result = wordFreq(input);

    // Filtered words should not appear
    expect(result.has('the')).toBe(false);
    expect(result.has('is')).toBe(false);
    expect(result.has('but')).toBe(false);

    // Content words should appear with correct frequency
    expect(result.get('quick')).toBe(1);
    expect(result.get('brown')).toBe(1);
    expect(result.get('fox')).toBe(1);
    expect(result.get('jumps')).toBe(1);
    expect(result.get('over')).toBe(1);
    expect(result.get('lazy')).toBe(1);
    expect(result.get('dog')).toBe(2); // appears twice
    expect(result.get('sleeping')).toBe(1);
  });

  it('handles words with apostrophes', () => {
    const input = "don't can't won't it's";
    const result = wordFreq(input);

    expect(result.get('don')).toBe(1);
    expect(result.get('t')).toBe(3);
    expect(result.get('can')).toBe(1);
    expect(result.get('won')).toBe(1);
    expect(result.has('it')).toBe(false); // 'it' is filtered as NON_WORD
    expect(result.has('s')).toBe(false); // 's' is filtered
  });

  it('handles whitespace variations', () => {
    const input = '  hello    world  \t\n  hello  ';
    const result = wordFreq(input);

    expect(result.get('hello')).toBe(2);
    expect(result.get('world')).toBe(1);
    expect(result.size).toBe(2);
  });

  it('treats underscore as part of words but hyphen as separator', () => {
    const input = 'snake_case kebab-case';
    const result = wordFreq(input);

    expect(result.get('snake_case')).toBe(1);
    expect(result.get('kebab')).toBe(1);
    expect(result.get('case')).toBe(1);
    expect(result.size).toBe(3);
  });

  it('handles string with only underscores and gets filtered', () => {
    const input = '___ _ __';
    const result = wordFreq(input);

    // All underscores should be treated as individual words but not filtered
    // since '_' is not in NON_WORDS, but '___' and '__' are valid words
    expect(result.has('___')).toBe(true);
    expect(result.has('_')).toBe(true);
    expect(result.has('__')).toBe(true);
  });

  it('handles long string', () => {
    const input = `Call me Ishmael. Some years ago--never mind how long precisely--having little or no money in my purse, and nothing particular to interest me on shore, I thought I would sail about a little and see the watery part of the world. It is a way I have of driving off the spleen and regulating the circulation. Whenever I find myself growing grim about the mouth; whenever it is a damp, drizzly November in my soul; whenever I find myself involuntarily pausing before coffin warehouses, and bringing up the rear of every funeral I meet; and especially whenever my hypos get such an upper hand of me, that it requires a strong moral principle to prevent me from deliberately stepping into the street, and methodically knocking people's hats off--then, I account it high time to get to sea as soon as I can. This is my substitute for pistol and ball. With a philosophical flourish Cato throws himself upon his sword; I quietly take to the ship. There is nothing surprising in this. If they but knew it, almost all men in their degree, some time or other, cherish very nearly the same feelings towards the ocean with me. There now is your insular city of the Manhattoes, belted round by wharves as Indian isles by coral reefs--commerce surrounds it with her surf. Right and left, the streets take you waterward. Its extreme downtown is the battery, where that noble mole is washed by waves, and cooled by breezes, which a few hours previous were out of sight of land. Look at the crowds of water-gazers there. Circumambulate the city of a dreamy Sabbath afternoon. Go from Corlears Hook to Coenties Slip, and from thence, by Whitehall, northward. What do you see?--Posted like silent sentinels all around the town, stand thousands upon thousands of mortal men fixed in ocean reveries. Some leaning against the spiles; some seated upon the pier-heads; some looking over the bulwarks of ships from China; some high aloft in the rigging, as if striving to get a still better seaward peep. But these are all landsmen; of week days pent up in lath and plaster--tied to counters, nailed to benches, clinched to desks. How then is this? Are the green fields gone? What do they here?`;
    const result = wordFreq(input);

    expect(result.get('ishmael')).toBe(1);
    expect(result.get('me')).toBe(5);
    expect(result.get('some')).toBe(6);
    expect(result.get('my')).toBe(4);
    expect(result.get('whenever')).toBe(4);
    expect(result.get('from')).toBe(4);
    expect(result.get('by')).toBe(5);

    expect(result.size).toBe(229);
  });
});

describe('regexToList', () => {
  it('extracts words using word boundary regex', () => {
    const input = 'Hello world! This is a test.';
    const result = regexToList(input, '\\w+');

    expect(result).toEqual(['Hello', 'world', 'This', 'is', 'a', 'test']);
  });

  it('extracts numbers using digit regex', () => {
    const input = 'There are 123 items and 456 more.';
    const result = regexToList(input, '\\d+');

    expect(result).toEqual(['123', '456']);
  });

  it('extracts specific patterns', () => {
    const input = 'Email me at test@example.com or user@domain.org';
    const result = regexToList(input, '\\w+@\\w+\\.\\w+');

    expect(result).toEqual(['test@example.com', 'user@domain.org']);
  });

  it('handles empty string', () => {
    const input = '';
    const result = regexToList(input, '\\w+');

    expect(result).toEqual([]);
  });

  it('handles no matches', () => {
    const input = '!@#$%^&*()';
    const result = regexToList(input, '\\w+');

    expect(result).toEqual([]);
  });

  it('extracts single characters', () => {
    const input = 'a b c d e';
    const result = regexToList(input, '\\w');

    expect(result).toEqual(['a', 'b', 'c', 'd', 'e']);
  });

  it('handles overlapping matches with global flag', () => {
    const input = 'aaabbb';
    const result = regexToList(input, 'a+');

    expect(result).toEqual(['aaa']);
  });

  it('extracts mixed alphanumeric patterns', () => {
    const input = 'var1 test_case snake_case kebab-case';
    const result = regexToList(input, '\\w+');

    expect(result).toEqual([
      'var1',
      'test_case',
      'snake_case',
      'kebab',
      'case',
    ]);
  });

  it('handles whitespace variations', () => {
    const input = '  hello    world  \t\n  test  ';
    const result = regexToList(input, '\\w+');

    expect(result).toEqual(['hello', 'world', 'test']);
  });

  it('extracts custom patterns', () => {
    const input = 'Price: $12.99, Tax: $1.50, Total: $14.49';
    const result = regexToList(input, '\\$\\d+\\.\\d+');

    expect(result).toEqual(['$12.99', '$1.50', '$14.49']);
  });

  it('handles repeated patterns', () => {
    const input = 'the the the quick quick brown';
    const result = regexToList(input, '\\w+');

    expect(result).toEqual(['the', 'the', 'the', 'quick', 'quick', 'brown']);
  });

  it('extracts from complex text with punctuation', () => {
    const input = "Hello, world! How are you? I'm fine.";
    const result = regexToList(input, '\\w+');

    expect(result).toEqual([
      'Hello',
      'world',
      'How',
      'are',
      'you',
      'I',
      'm',
      'fine',
    ]);
  });

  it('handles case sensitivity in regex', () => {
    const input = 'Hello HELLO hello World WORLD';
    const result = regexToList(input, '[a-z]+');

    expect(result).toEqual(['ello', 'hello', 'orld']);
  });

  it('extracts with custom boundary patterns', () => {
    const input = 'item1, item2; item3: item4';
    const result = regexToList(input, 'item\\d+');

    expect(result).toEqual(['item1', 'item2', 'item3', 'item4']);
  });

  it('handles regex with quantifiers', () => {
    const input = 'a aa aaa aaaa';
    const result = regexToList(input, 'a{2,3}');

    expect(result).toEqual(['aa', 'aaa', 'aaa']);
  });

  it('extracts unicode characters', () => {
    const input = 'café naïve résumé';
    const result = regexToList(input, '\\w+');

    expect(result).toEqual(['caf', 'na', 've', 'r', 'sum']);
  });
});
