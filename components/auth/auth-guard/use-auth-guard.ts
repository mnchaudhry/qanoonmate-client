"use client";

import { useSelector } from "react-redux";
import { useAuthGuard as useSignInGate } from "@/hooks/use-auth-guard";
import type { RootState } from "@/store/store";

export const useAuthGuardView = () => {
  const { isAuthenticated, user } = useSelector((state: RootState) => state.auth);
  const { showSignInModal, modalConfig, handleSignInSuccess, handleSignInCancel } = useSignInGate();
  return { isAuthenticated, user, showSignInModal, modalConfig, handleSignInSuccess, handleSignInCancel };
};
