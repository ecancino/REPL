import { describe, it, expect } from 'vitest';
import { parseUser } from './index';

describe('parseUser', () => {
  it('parses a valid user', () => {
    const user = parseUser({ id: '00000000-0000-0000-0000-000000000000', name: 'Ada' });
    expect(user.name).toBe('Ada');
  });

  it('throws on invalid user', () => {
    expect(() => parseUser({ id: 'not-a-uuid', name: '' })).toThrowError();
  });
});
