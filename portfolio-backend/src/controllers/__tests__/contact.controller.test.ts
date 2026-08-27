import { describe, it, expect } from "vitest";
import { contactSchema } from "../contact.controller.js";

describe("contactSchema", () => {
  const validPayload = {
    name: "Test User",
    email: "test@example.com",
    subject: "Hello",
    message: "This is a properly long test message.",
  };

  it("accepts a fully valid payload", () => {
    const result = contactSchema.safeParse(validPayload);
    expect(result.success).toBe(true);
  });

  it("rejects a missing name", () => {
    const result = contactSchema.safeParse({ ...validPayload, name: "" });
    expect(result.success).toBe(false);
  });

  it("rejects malformed email addresses", () => {
    for (const badEmail of ["abc", "abc@", "@gmail.com", "test@gmail", "hello..world@gmail.com"]) {
      const result = contactSchema.safeParse({ ...validPayload, email: badEmail });
      expect(result.success, `expected "${badEmail}" to be rejected`).toBe(false);
    }
  });

  it("normalizes email casing and trims whitespace", () => {
    const result = contactSchema.safeParse({ ...validPayload, email: "  Test@Example.COM  " });
    expect(result.success).toBe(true);
    if (result.success) {
      expect(result.data.email).toBe("test@example.com");
    }
  });

  it("rejects a message that's too short", () => {
    const result = contactSchema.safeParse({ ...validPayload, message: "short" });
    expect(result.success).toBe(false);
  });

  it("accepts optional company and reason fields when present", () => {
    const result = contactSchema.safeParse({
      ...validPayload,
      company: "Acme Inc",
      reason: "Job opportunity",
    });
    expect(result.success).toBe(true);
  });

  it("accepts a payload with no optional fields", () => {
    const result = contactSchema.safeParse(validPayload);
    expect(result.success).toBe(true);
    if (result.success) {
      expect(result.data.company).toBeUndefined();
    }
  });
});