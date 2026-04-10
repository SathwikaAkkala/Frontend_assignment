import type { FraudAssessment, RiskLevel, Transaction } from "@/types/transaction";

const amountThreshold = Number(process.env.NEXT_PUBLIC_FRAUD_AMOUNT_THRESHOLD ?? "5000");

function clamp(value: number, min: number, max: number) {
  return Math.max(min, Math.min(max, value));
}

function getLevel(score: number): RiskLevel {
  if (score >= 75) return "High";
  if (score >= 45) return "Medium";
  return "Low";
}

export function assessFraudRisk(
  transaction: Transaction,
  relatedTransactions: Transaction[],
): FraudAssessment {
  let score = 8;
  const reasons: string[] = [];

  if (transaction.amount > amountThreshold) {
    const over = transaction.amount - amountThreshold;
    score += clamp(Math.round(over / 180), 15, 40);
    reasons.push(`High amount exceeds threshold ($${amountThreshold.toLocaleString()}).`);
  }

  const tenMinutes = 10 * 60 * 1000;
  const current = new Date(transaction.timestamp).getTime();
  const rapidCount = relatedTransactions.filter((txn) => {
    if (txn.id === transaction.id || txn.accountId !== transaction.accountId) {
      return false;
    }
    const diff = Math.abs(current - new Date(txn.timestamp).getTime());
    return diff <= tenMinutes;
  }).length;

  if (rapidCount >= 3) {
    score += 28;
    reasons.push("Multiple rapid transactions detected in a short interval.");
  }

  const sameAccount = relatedTransactions.filter((txn) => txn.accountId === transaction.accountId);
  const homeLocation = sameAccount[0]?.location;
  if (homeLocation && homeLocation !== transaction.location) {
    score += 18;
    reasons.push("Location differs from the account's typical transaction pattern.");
  }

  const hour = new Date(transaction.timestamp).getHours();
  if (hour <= 4 || hour >= 23) {
    score += 12;
    reasons.push("Activity occurred during atypical hours.");
  }

  if (transaction.status === "failed") {
    score += 10;
    reasons.push("Transaction status is failed, which can indicate risk attempts.");
  }

  score = clamp(score, 0, 100);

  const level = getLevel(score);
  const status = level === "High" ? "Fraudulent" : level === "Medium" ? "Suspicious" : "Safe";

  return {
    score,
    level,
    status,
    reasons,
  };
}

export function buildFraudSummary(transactions: Transaction[]) {
  const summary = {
    low: 0,
    medium: 0,
    high: 0,
  };

  transactions.forEach((txn, _, arr) => {
    const risk = assessFraudRisk(txn, arr);
    if (risk.level === "High") summary.high += 1;
    else if (risk.level === "Medium") summary.medium += 1;
    else summary.low += 1;
  });

  return summary;
}

export function extractAIInsights(transactions: Transaction[]): string[] {
  const insights: string[] = [];

  const highAmount = transactions.filter((txn) => txn.amount > amountThreshold);
  if (highAmount.length >= 10) {
    insights.push("Unusual spike detected in high-value transfers over the selected period.");
  }

  const failed = transactions.filter((txn) => txn.status === "failed");
  if (failed.length >= 8) {
    insights.push("Failed transaction attempts are elevated and may indicate probing behavior.");
  }

  const lateNight = transactions.filter((txn) => {
    const h = new Date(txn.timestamp).getHours();
    return h <= 4 || h >= 23;
  });

  if (lateNight.length >= 12) {
    insights.push("Late-night payment activity is higher than normal baseline.");
  }

  if (insights.length === 0) {
    insights.push("Transaction behavior is within expected baseline ranges.");
  }

  return insights;
}
