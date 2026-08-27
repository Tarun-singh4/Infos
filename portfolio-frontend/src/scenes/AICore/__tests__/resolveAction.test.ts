import { describe, it, expect } from "vitest";
import { resolveAction } from "../../../lib/resolveAiAction";

describe("resolveAction", () => {
  it("resolves navigate_to_location to a known map location's route", () => {
    expect(resolveAction("navigate_to_location", "lab")).toBe("/lab");
    expect(resolveAction("navigate_to_location", "origin")).toBe("/origin");
  });

  it("returns null for navigate_to_location with an unknown target", () => {
    expect(resolveAction("navigate_to_location", "nonexistent-place")).toBeNull();
  });

  it("resolves open_project with a project id", () => {
    expect(resolveAction("open_project", "my-project")).toBe("/lab/my-project");
  });

  it("resolves open_project with no target to the Lab index", () => {
    expect(resolveAction("open_project", undefined)).toBe("/lab");
  });

  it("resolves the fixed-route actions regardless of target", () => {
    expect(resolveAction("open_timeline")).toBe("/journey");
    expect(resolveAction("open_contact")).toBe("/contact");
    expect(resolveAction("open_skills")).toBe("/mind");
  });

  it("returns null for any action name outside the whitelist", () => {
    expect(resolveAction("run_arbitrary_code")).toBeNull();
    expect(resolveAction("delete_everything")).toBeNull();
    expect(resolveAction("")).toBeNull();
  });
});