import { z } from "zod";

export function parseUser(input: unknown) {
  const User = z.object({ id: z.string().uuid(), name: z.string().min(1) });
  return User.parse(input);
}
