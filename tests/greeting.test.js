import { describe, expect, it } from "vitest";
import { formatGreeting, normalizeName } from "../src/greeting.js";

describe("formatGreeting", () => {
  it("returns default for null", () => {
    expect(formatGreeting(null)).toBe("Hello, World!");
  });

  it("returns default for undefined", () => {
    expect(formatGreeting(undefined)).toBe("Hello, World!");
  });

  it("returns default for empty string", () => {
    expect(formatGreeting("")).toBe("Hello, World!");
  });

  it('formats a valid name as "Hello, {name}!"', () => {
    expect(formatGreeting("Maria")).toBe("Hello, Maria!");
  });
});

describe("normalizeName", () => {
  it("trims surrounding spaces", () => {
    expect(normalizeName("  Ana  ")).toBe("Ana");
  });

  it("returns null for whitespace-only string", () => {
    expect(normalizeName("   ")).toBe(null);
  });

  it("returns null for empty string", () => {
    expect(normalizeName("")).toBe(null);
  });

  it("returns null for null", () => {
    expect(normalizeName(null)).toBe(null);
  });

  it("returns null for undefined", () => {
    expect(normalizeName(undefined)).toBe(null);
  });
});

describe("composition", () => {
  it("normalize then format yields personalized greeting", () => {
    expect(formatGreeting(normalizeName("  Ana  "))).toBe("Hello, Ana!");
  });

  it("normalize empty then format yields default", () => {
    expect(formatGreeting(normalizeName("   "))).toBe("Hello, World!");
  });
});
