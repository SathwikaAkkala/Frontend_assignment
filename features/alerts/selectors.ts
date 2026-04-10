import type { FraudAssessment, Transaction } from "@/types/transaction";

export interface AlertItem {
  transaction: Transaction;
  risk: FraudAssessment;
}

export function buildAlertTimeline(alerts: AlertItem[]) {
  return alerts
    .slice(0, 10)
    .map((alert) => ({
      id: alert.transaction.id,
      title: `${alert.risk.level} risk detected`,
      detail: `${alert.transaction.reference} at ${alert.transaction.location}`,
      timestamp: alert.transaction.timestamp,
    }));
}
