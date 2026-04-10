import { useTransactionStore } from "@/store/transactions-store";
import type { Transaction } from "@/types/transaction";

const transactions: Transaction[] = [
  {
    id: "txn_1",
    reference: "REF-100",
    accountId: "acc_001",
    accountName: "Olivia Reed",
    amount: 8000,
    currency: "USD",
    type: "debit",
    status: "completed",
    location: "Dubai",
    merchant: "Stripe Billing",
    timestamp: "2026-04-10T01:00:00.000Z",
    channel: "Wire",
  },
  {
    id: "txn_2",
    reference: "REF-101",
    accountId: "acc_001",
    accountName: "Olivia Reed",
    amount: 100,
    currency: "USD",
    type: "credit",
    status: "completed",
    location: "Dubai",
    merchant: "AWS",
    timestamp: "2026-04-10T02:00:00.000Z",
    channel: "Card",
  },
];

describe("transaction store", () => {
  beforeEach(() => {
    useTransactionStore.setState({
      transactions: [],
      filtered: [],
      alerts: [],
      filters: { search: "", status: "all" },
      ui: { isLoading: false, error: null, page: 1, pageSize: 12 },
      initialize: useTransactionStore.getState().initialize,
      fetchTransactions: useTransactionStore.getState().fetchTransactions,
      setFilters: useTransactionStore.getState().setFilters,
      setPage: useTransactionStore.getState().setPage,
      resetFilters: useTransactionStore.getState().resetFilters,
    });
  });

  it("initializes and filters data", () => {
    const store = useTransactionStore.getState();
    store.initialize(transactions);

    expect(useTransactionStore.getState().transactions).toHaveLength(2);

    useTransactionStore.getState().setFilters({ search: "AWS" });
    expect(useTransactionStore.getState().filtered).toHaveLength(1);
  });

  it("fetches transactions asynchronously", async () => {
    const mockResponse = {
      ok: true,
      json: async () => ({ items: transactions }),
    } as Response;

    global.fetch = jest.fn(async () => mockResponse) as jest.Mock;
    await useTransactionStore.getState().fetchTransactions();

    expect(useTransactionStore.getState().transactions).toHaveLength(2);
    expect(useTransactionStore.getState().ui.error).toBeNull();
  });
});
