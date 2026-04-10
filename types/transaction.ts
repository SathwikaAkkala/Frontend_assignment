export type TransactionType = "credit" | "debit";

export type TransactionStatus = "completed" | "pending" | "failed";

export type RiskLevel = "Low" | "Medium" | "High";

export type FraudStatus = "Safe" | "Suspicious" | "Fraudulent";

export interface Transaction {
  id: string;
  reference: string;
  accountId: string;
  accountName: string;
  amount: number;
  currency: "USD";
  type: TransactionType;
  status: TransactionStatus;
  location: string;
  merchant: string;
  timestamp: string;
  channel: "Card" | "Bank Transfer" | "UPI" | "Wire";
}

export interface FraudAssessment {
  score: number;
  level: RiskLevel;
  status: FraudStatus;
  reasons: string[];
}

export interface TransactionsFilters {
  search: string;
  dateFrom?: string;
  dateTo?: string;
  minAmount?: number;
  maxAmount?: number;
  status?: TransactionStatus | "all";
}

export interface PaginatedTransactions {
  items: Transaction[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
}
