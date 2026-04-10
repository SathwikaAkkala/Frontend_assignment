import { buildAlertTimeline } from "@/features/alerts/selectors";
import { parseTransactionsFilters } from "@/features/transactions/selectors";

describe("feature selectors", () => {
  it("parses transaction filters from search params", () => {
    const params = new URLSearchParams({
      search: "olivia",
      minAmount: "500",
      status: "pending",
      page: "3",
      pageSize: "20",
    });

    const result = parseTransactionsFilters(params);

    expect(result.filters.search).toBe("olivia");
    expect(result.filters.minAmount).toBe(500);
    expect(result.filters.status).toBe("pending");
    expect(result.page).toBe(3);
    expect(result.pageSize).toBe(20);
  });

  it("builds alert timeline records", () => {
    const timeline = buildAlertTimeline([
      {
        transaction: {
          id: "txn_1",
          reference: "REF-100",
          accountId: "acc_001",
          accountName: "Olivia Reed",
          amount: 2000,
          currency: "USD",
          type: "debit",
          status: "completed",
          location: "New York",
          merchant: "Stripe Billing",
          timestamp: "2026-04-10T10:00:00.000Z",
          channel: "Card",
        },
        risk: {
          score: 81,
          level: "High",
          status: "Fraudulent",
          reasons: ["High amount"],
        },
      },
    ]);

    expect(timeline).toHaveLength(1);
    expect(timeline[0]?.title).toContain("High risk");
  });
});
