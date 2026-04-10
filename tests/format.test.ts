import { formatCurrency, formatDateTime, formatShortDate } from "@/utils/format";

describe("format utils", () => {
  it("formats currency and date values", () => {
    expect(formatCurrency(1234)).toContain("1,234");
    expect(formatDateTime("2026-04-10T10:00:00.000Z")).toBeTruthy();
    expect(formatShortDate("2026-04-10T10:00:00.000Z")).toBeTruthy();
  });
});
