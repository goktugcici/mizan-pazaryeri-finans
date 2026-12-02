import { describe, expect, it } from "vitest";
import { toCsv } from "./csv";

describe("toCsv formula injection protection", () => {
  it("neutralizes dangerous leading formula characters while keeping numeric signs", () => {
    const csv = toCsv([
      ["=CMD('calc')", "+SUM(1,1)", "-1+1", "@AVG(A1)", "  =1+1", "-125.50", "Normal Metin"],
    ]);

    expect(csv).toContain("\"'=CMD('calc')\"");
    expect(csv).toContain("\"'+SUM(1,1)\"");
    expect(csv).toContain("\"'-1+1\"");
    expect(csv).toContain("\"'@AVG(A1)\"");
    expect(csv).toContain("\"'  =1+1\"");
    expect(csv).toContain("\"-125.50\"");
    expect(csv).toContain("\"Normal Metin\"");
  });
});
