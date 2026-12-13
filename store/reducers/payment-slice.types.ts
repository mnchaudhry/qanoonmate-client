import type { IPayment, PaymentStats } from "../types/payments.types";

export interface PaymentsState {
  payments: IPayment[];
  currentPayment: IPayment | null;
  paymentStats: PaymentStats | null;
  loading: { payments: boolean; currentPayment: boolean; stats: boolean; create: boolean; process: boolean; cancel: boolean; retry: boolean; cleanup: boolean };
  error: string | null;
  pagination: { currentPage: number; totalPages: number; totalCount: number; limit: number };
}
