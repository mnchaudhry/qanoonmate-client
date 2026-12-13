"use client";

import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import DashboardPageHeader from "@/components/dashboard-page-header";
import { getPaymentStats, getPayments } from "@/store/reducers/payment-slice";
import type { AppDispatch, RootState } from "@/store/store";
import type { IPayment } from "@/store/types/payments.types";
import InvoiceDrawer from "./_components/invoice-drawer";
import PaymentFilters from "./_components/payment-filters";
import PaymentSecurity from "./_components/payment-security";
import PaymentStats from "./_components/payment-stats";
import PaymentTable from "./_components/payment-table";

const PaymentPage = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { payments, paymentStats, loading, pagination } = useSelector((state: RootState) => state.payments);

  const [selectedTransaction, setSelectedTransaction] = useState<IPayment | null>(null);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [filters, setFilters] = useState({ dateFrom: undefined, dateTo: undefined, status: undefined, paymentMethod: undefined, search: "", page: 1, limit: 10 });

  useEffect(() => {
    const { page, limit, ...paymentFilters } = filters;
    // Convert date strings to Date objects if they exist
    const processedFilters = {
      ...paymentFilters,
      dateFrom: paymentFilters.dateFrom ? new Date(paymentFilters.dateFrom) : undefined,
      dateTo: paymentFilters.dateTo ? new Date(paymentFilters.dateTo) : undefined,
    };

    dispatch(getPayments({ filters: processedFilters, page, limit }));
    dispatch(getPaymentStats({}));
  }, [dispatch, filters]);

  const handleTransactionClick = (transaction: IPayment) => {
    setSelectedTransaction(transaction);
    setIsDrawerOpen(true);
  };

  const handleCloseDrawer = () => {
    setIsDrawerOpen(false);
    setSelectedTransaction(null);
  };

  const handleFiltersChange = (newFilters: any) => {
    setFilters((prev) => ({ ...prev, ...newFilters, page: 1 }));
  };

  const handlePageChange = (page: number) => {
    setFilters((prev) => ({ ...prev, page }));
  };

  return (
    <div className="w-full space-y-4">
      <InvoiceDrawer isOpen={isDrawerOpen} onClose={handleCloseDrawer} transaction={selectedTransaction} />

      <DashboardPageHeader title="Payment Overview" description="View your payment history and statistics." />

      <PaymentStats paymentStats={paymentStats} loading={loading.stats} />

      <PaymentFilters filters={filters} onFiltersChange={handleFiltersChange} />

      <PaymentTable payments={payments} onTransactionClick={handleTransactionClick} loading={loading.payments} pagination={pagination} onPageChange={handlePageChange} />

      <PaymentSecurity />
    </div>
  );
};

export default PaymentPage;
