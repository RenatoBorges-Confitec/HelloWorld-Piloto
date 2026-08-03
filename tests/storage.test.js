import { beforeEach, describe, expect, it } from "vitest";
import { STORAGE_KEY, loadStoredName, saveStoredName } from "../src/storage.js";

function createMemoryStorage() {
  const data = new Map();
  return {
    getItem(key) {
      return data.has(key) ? data.get(key) : null;
    },
    setItem(key, value) {
      data.set(key, String(value));
    },
    removeItem(key) {
      data.delete(key);
    },
  };
}

describe("STORAGE_KEY", () => {
  it('is "hello-piloto:name"', () => {
    expect(STORAGE_KEY).toBe("hello-piloto:name");
  });
});

describe("saveStoredName / loadStoredName", () => {
  beforeEach(() => {
    globalThis.localStorage = createMemoryStorage();
  });

  it("persists and restores a name", () => {
    saveStoredName("João");
    expect(loadStoredName()).toBe("João");
  });

  it("removes the key when saving null", () => {
    saveStoredName("João");
    saveStoredName(null);
    expect(loadStoredName()).toBe(null);
  });

  it("returns null when getItem throws", () => {
    globalThis.localStorage = {
      getItem() {
        throw new Error("blocked");
      },
      setItem() {},
      removeItem() {},
    };
    expect(loadStoredName()).toBe(null);
  });

  it("does not throw when setItem throws", () => {
    globalThis.localStorage = {
      getItem() {
        return null;
      },
      setItem() {
        throw new Error("quota");
      },
      removeItem() {},
    };
    expect(() => saveStoredName("x")).not.toThrow();
  });
});
