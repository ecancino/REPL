import { z } from 'zod';

const UserSchema = z.object({
  id: z.uuid(),
  name: z.string().min(3),
});

type User = z.infer<typeof UserSchema>;

/**
 * Parses and validates user input using Zod schema.
 * @param input - The unknown input to parse and validate
 * @returns The parsed and validated user object
 */
export const parseUser = (input: unknown): User => {
  return UserSchema.parse(input);
};
