"use client";

import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useAuthGuard } from "@/hooks/use-auth-guard";
import { getQCBalance, getQCPackages, getQCTransactionHistory } from "@/store/reducers/credit-slice";
import type { AppDispatch, RootState } from "@/store/store";

export const useWalletPage = () => {
const dispatch = useDispatch<AppDispatch>();
const { balance, packages, transactionHistory, loading } = useSelector((state: RootState) => state.credits);
const { requireAuth, showSignInModal, modalConfig, handleSignInSuccess, handleSignInCancel } = useAuthGuard();
useEffect(() => {
    dispatch(getQCBalance());
    dispatch(getQCPackages());
    dispatch(getQCTransactionHistory({ limit: 20 }));
  }, [dispatch]);
  return { dispatch, balance, packages, transactionHistory, loading, requireAuth, showSignInModal, modalConfig, handleSignInSuccess, handleSignInCancel };
};
