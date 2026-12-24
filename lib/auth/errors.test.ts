import { describe, expect, it } from "vitest";
import { friendlyAuthError, isValidEmail, validateCredentials } from "./errors";

describe("auth helpers", () => {
  it("maps common Supabase errors to friendly messages", () => {
    expect(friendlyAuthError({ message: "Invalid login credentials" })).toBe(
      "Email or password is incorrect.",
    );
    expect(friendlyAuthError({ message: "Email not confirmed" })).toContain(
      "confirm your email",
    );
    expect(friendlyAuthError({ message: "User already registered" })).toContain(
      "already exists",
    );
    expect(friendlyAuthError({ message: "Password should be at least 6 characters" })).toBe(
      "Password must be at least 6 characters.",
    );
    expect(friendlyAuthError({ message: "Rate limit exceeded", status: 429 })).toContain(
      "Too many attempts",
    );
    expect(friendlyAuthError({ message: "Unsupported provider: provider is not enabled" })).toContain(
      "provider",
    );
    expect(friendlyAuthError(null)).toBe(
      "Something went wrong with the account request. Please try again.",
    );
  });

  it("validates email and password input", () => {
    expect(isValidEmail("learner@example.com")).toBe(true);
    expect(isValidEmail("not-an-email")).toBe(false);
    expect(validateCredentials("bad", "secret1")).toBe("Enter a valid email address.");
    expect(validateCredentials("learner@example.com", "123")).toBe(
      "Password must be at least 6 characters.",
    );
    expect(validateCredentials("learner@example.com", "secret1")).toBeNull();
  });
});
