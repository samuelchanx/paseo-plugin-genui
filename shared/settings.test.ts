import { describe, expect, it } from "vitest";
import { genuiSettings, resolveTableLayout } from "./settings";

describe("genuiSettings mobileTableLayout", () => {
  it("defaults mobileTableLayout to stack", () => {
    const parsed = genuiSettings.schema.parse({});
    expect(parsed.mobileTableLayout).toBe("stack");
  });

  it("accepts stack, wrap, and scroll values", () => {
    for (const mode of ["stack", "wrap", "scroll"] as const) {
      expect(genuiSettings.schema.parse({ mobileTableLayout: mode }).mobileTableLayout).toBe(mode);
    }
  });
});

describe("resolveTableLayout", () => {
  it("always uses horizontal scroll on wide (non-compact) screens", () => {
    expect(resolveTableLayout(false, "stack", 5)).toBe("scroll");
    expect(resolveTableLayout(false, "wrap", 2)).toBe("scroll");
  });

  it("wraps 1-2 column tables in place on compact screens in stack mode", () => {
    expect(resolveTableLayout(true, "stack", 1)).toBe("wrap");
    expect(resolveTableLayout(true, "stack", 2)).toBe("wrap");
    expect(resolveTableLayout(true, undefined, 2)).toBe("wrap");
  });

  it("stacks 3+ column tables as cards on compact screens in stack mode", () => {
    expect(resolveTableLayout(true, "stack", 3)).toBe("stack");
    expect(resolveTableLayout(true, "stack", 6)).toBe("stack");
  });

  it("respects explicit wrap and scroll preferences on compact screens", () => {
    expect(resolveTableLayout(true, "wrap", 5)).toBe("wrap");
    expect(resolveTableLayout(true, "scroll", 2)).toBe("scroll");
    expect(resolveTableLayout(true, "scroll", 5)).toBe("scroll");
  });
});
