import { render, screen } from "@testing-library/react";
import { TransactionsTable } from "@/components/ui/transactions-table";
import type { FraudAssessment, Transaction } from "@/types/transaction";

jest.mock("next/link", () => ({
  __esModule: true,
  default: ({ href, children }: { href: string; children: React.ReactNode }) => (
    <a href={href}>{children}</a>
  ),
}));

const tx: Transaction = {
  id: "txn_1",
  reference: "REF-100",
  accountId: "acc_001",
  accountName: "Olivia Reed",
  amount: 2490,
  currency: "USD",
  type: "debit",
  status: "completed",
  location: "New York",
  merchant: "Stripe Billing",
  timestamp: "2026-04-10T10:00:00.000Z",
  channel: "Card",
};

const risk: FraudAssessment = {
  score: 20,
  level: "Low",
  status: "Safe",
  reasons: [],
};

describe("TransactionsTable", () => {
  it("renders rows and detail link", () => {
    render(<TransactionsTable rows={[{ transaction: tx, risk }]} />);

    expect(screen.getByText("REF-100")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "REF-100" })).toHaveAttribute(
      "href",
      "/transactions/txn_1",
    );
  });
});
