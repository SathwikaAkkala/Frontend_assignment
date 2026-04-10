import { buildFraudSummary, extractAIInsights } from "@/utils/fraud";
import type { Transaction } from "@/types/transaction";

export function buildDashboardInsights(transactions: Transaction[]) {
  const summary = buildFraudSummary(transactions);
  const aiInsights = extractAIInsights(transactions);

  return {
    summary,
    aiInsights,
  };
}
