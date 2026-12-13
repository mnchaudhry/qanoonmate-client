import type { GetQCBalanceResponse, IQCPackage, IQCServiceRate, IQCTransaction, QCTransactionHistory, QCUsageAnalytics } from "../types/credits.types";

export interface CreditsState {
  balance: GetQCBalanceResponse["data"] | null;
  packages: IQCPackage[];
  serviceRates: IQCServiceRate[];
  transactions: IQCTransaction[];
  transactionHistory: QCTransactionHistory | null;
  analytics: QCUsageAnalytics | null;
  loading: { balance: boolean; packages: boolean; serviceRates: boolean; transactions: boolean; analytics: boolean; purchase: boolean; deduction: boolean; refund: boolean };
  error: string | null;
  lastUpdated: string | null;
}
