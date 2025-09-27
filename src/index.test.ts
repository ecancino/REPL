import { v4 as uuidv4 } from "uuid";
import { describe, it, expect } from "vitest";
import { string, minLength, maxLength } from "zod";

import { parseUser } from "./index";

describe("parseUser", () => {
  it("parses a valid user", () => {
    const id = uuidv4();
    const user = parseUser({ id, name: "Ada" });

    expect(user.id).toBe(id);
    expect(user.name).toBe("Ada");
  });

  it("throws on invalid user", () => {
    expect(() => parseUser({ id: "not-a-uuid", name: "" })).toThrowError();
  });
});

it("REPL", () => {
  const stringWithChecks = string().check(minLength(1), maxLength(10));

  stringWithChecks.parse("foo");

  const jwt = string().jwt();

  jwt.parse(
    "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxMjM0NTY3ODkwIiwibmFtZSI6IkpvaG4gRG9lIiwiaWF0IjoxNTE2MjM5MDIyfQ.SflKxwRJSMeKKF2QT4fwpMeJf36POk6yJV_adQssw5c"
  );
});
