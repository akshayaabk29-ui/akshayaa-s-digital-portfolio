import { describe, expect, it } from "vitest";

import { nextTheme } from "@/routes/index";

describe("portfolio theme toggle", () => {
  it("switches between dark and light mode", () => {
    expect(nextTheme("dark")).toBe("light");
    expect(nextTheme("light")).toBe("dark");
  });
});