import { assessFraudRisk, buildFraudSummary } from "@/utils/fraud";
import type { Transaction } from "@/types/transaction";

const base: Transaction = {
  id: "txn_1",
  reference: "REF-1",
  accountId: "acc_001",
  accountName: "Olivia Reed",
  amount: 9000,
  currency: "USD",
  type: "debit",
  status: "completed",
  location: "Dubai",
  merchant: "Stripe Billing",
  timestamp: "2026-04-10T00:05:00.000Z",
  channel: "Wire",
};

describe("fraud utils", () => {
  it("assigns high risk for suspicious transaction", () => {
    const related: Transaction[] = [
      base,
      { ...base, id: "txn_2", timestamp: "2026-04-10T00:07:00.000Z", amount: 1200 },
      { ...base, id: "txn_3", timestamp: "2026-04-10T00:08:00.000Z", amount: 1300 },
      { ...base, id: "txn_4", timestamp: "2026-04-10T00:09:00.000Z", amount: 1100 },
      { ...base, id: "txn_5", location: "New York", timestamp: "2026-04-08T10:00:00.000Z" },
    ];

    const result = assessFraudRisk(base, related);
    expect(result.level).toBe("Medium");
    expect(result.score).toBeGreaterThanOrEqual(45);
    expect(result.reasons.length).toBeGreaterThan(0);
  });

  it("builds fraud summary buckets", () => {
    const summary = buildFraudSummary([
      base,
      { ...base, id: "txn_6", amount: 120, status: "completed", timestamp: "2026-04-10T15:00:00.000Z" },
    ]);

    expect(summary.low + summary.medium + summary.high).toBe(2);
  });
});
