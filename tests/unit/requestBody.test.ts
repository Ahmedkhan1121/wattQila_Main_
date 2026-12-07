import { describe, expect, it } from "vitest";
import { readJsonObject } from "@/lib/requestBody";

describe("readJsonObject", () => {
  it("accepts a bounded JSON object", async () => {
    const result = await readJsonObject(new Request("http://localhost", {
      method: "POST", body: JSON.stringify({ name: "Test" }),
    }), 100);
    expect(result).toEqual({ ok: true, body: { name: "Test" } });
  });

  it("rejects a body that exceeds its actual byte limit", async () => {
    const result = await readJsonObject(new Request("http://localhost", {
      method: "POST", body: JSON.stringify({ value: "x".repeat(50) }),
    }), 10);
    expect(result).toMatchObject({ ok: false, status: 413 });
  });

  it("rejects arrays and malformed JSON as non-object request bodies", async () => {
    const array = await readJsonObject(new Request("http://localhost", {
      method: "POST", body: "[]",
    }), 100);
    const malformed = await readJsonObject(new Request("http://localhost", {
      method: "POST", body: "{",
    }), 100);
    expect(array).toMatchObject({ ok: false, status: 400 });
    expect(malformed).toMatchObject({ ok: false, status: 400 });
  });
});
