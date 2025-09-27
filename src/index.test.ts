import { v4 as uuidv4 } from 'uuid';
import { describe, expect, it } from 'vitest';
import { maxLength, minLength, string } from 'zod';

import { parseUser } from './index';

describe('parseUser', () => {
  it('parses a valid user', () => {
    const id = uuidv4();
    const user = parseUser({ id, name: 'Ada' });

    expect(user.id).toBe(id);
    expect(user.name).toBe('Ada');
  });

  it('throws on invalid user', () => {
    expect(() => parseUser({ id: 'not-a-uuid', name: '' })).toThrowError();
  });
});

it('REPL', () => {
  const stringWithChecks = string().check(minLength(1), maxLength(10));

  stringWithChecks.parse('foo');

  expect(() => stringWithChecks.parse('')).toThrowError();
  expect(() =>
    stringWithChecks.parse('this string is way too long')
  ).toThrowError();
});
