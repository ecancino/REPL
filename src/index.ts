import { z } from "zod";

/**
 * Parses and validates user input using Zod schema.
 * @param input - The unknown input to parse and validate
 * @returns The parsed and validated user object
 */
export const parseUser = (input: unknown): { id: string; name: string } => {
  const User = z.object({
    id: z.uuid(),
    name: z.string().min(3),
  });
  return User.parse(input);
};
