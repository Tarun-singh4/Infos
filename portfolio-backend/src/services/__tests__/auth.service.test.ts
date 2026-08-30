import { describe, it, expect } from "vitest";
import { generateResetToken, hashResetToken, resetTokenExpiry } from "../auth.service.js";

describe("password reset token helpers", () => {
  it("generates a sufficiently long random token each time", () => {
    const a = generateResetToken();
    const b = generateResetToken();
    expect(a).not.toBe(b);
    expect(a.length).toBeGreaterThanOrEqual(32);
  });

  it("hashes the same token to the same value deterministically", () => {
    const token = "fixed-token-for-testing";
    expect(hashResetToken(token)).toBe(hashResetToken(token));
  });

  it("produces different hashes for different tokens", () => {
    expect(hashResetToken("token-a")).not.toBe(hashResetToken("token-b"));
  });

  it("never stores the plaintext token in the hash", () => {
    const token = "super-secret-plaintext-token";
    expect(hashResetToken(token)).not.toContain(token);
  });

  it("sets an expiry roughly 30 minutes in the future", () => {
    const before = Date.now();
    const expiry = resetTokenExpiry();
    const diffMinutes = (expiry.getTime() - before) / 60000;
    expect(diffMinutes).toBeGreaterThan(29);
    expect(diffMinutes).toBeLessThanOrEqual(30);
  });
});