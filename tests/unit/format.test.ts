import { describe, expect, it } from "vitest";
import { formatPKR } from "@/lib/format";

describe("formatPKR", () => {
  it("formats positive rupee amounts with grouping", () => {
    expect(formatPKR(125000)).toMatch(/^PKR\s*125,000$/);
  });

  it("rounds fractions and treats invalid numeric values as zero", () => {
    expect(formatPKR(99.6)).toMatch(/^PKR\s*100$/);
    expect(formatPKR(Number.NaN)).toMatch(/^PKR\s*0$/);
  });
});
