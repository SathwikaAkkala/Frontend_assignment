import { assessFraudRisk } from "@/utils/fraud";
import {
  applyTransactionFilters,
  getAllTransactions,
  getTransactionById,
  getTransactionTrends,
  paginateTransactions,
} from "@/utils/mock-data";
import type { TransactionsFilters } from "@/types/transaction";

export async function fetchTransactions(filters: TransactionsFilters, page: number, pageSize: number) {
  const all = getAllTransactions();
  const filtered = applyTransactionFilters(all, filters);
  return paginateTransactions(filtered, page, pageSize);
}

export async function fetchDashboardData() {
  const transactions = getAllTransactions();
  const flagged = transactions.filter((txn) => {
    const risk = assessFraudRisk(txn, transactions);
    return risk.level !== "Low";
  });

  const totalBalance = transactions.reduce((acc, txn) => {
    const multiplier = txn.type === "credit" ? 1 : -1;
    return acc + txn.amount * multiplier;
  }, 180000);

  return {
    transactions,
    trends: getTransactionTrends(transactions),
    totalTransactions: transactions.length,
    flaggedTransactions: flagged.length,
    totalBalance,
  };
}

export async function fetchTransactionDetail(id: string) {
  const all = getAllTransactions();
  const transaction = getTransactionById(id);
  if (!transaction) {
    return null;
  }

  const risk = assessFraudRisk(transaction, all);

  return {
    transaction,
    risk,
    related: all.filter((txn) => txn.accountId === transaction.accountId).slice(0, 8),
  };
}

export async function fetchFlaggedAlerts() {
  const all = getAllTransactions();
  return all
    .map((txn) => ({
      transaction: txn,
      risk: assessFraudRisk(txn, all),
    }))
    .filter((item) => item.risk.level !== "Low")
    .sort((a, b) => b.risk.score - a.risk.score)
    .slice(0, 50);
}
