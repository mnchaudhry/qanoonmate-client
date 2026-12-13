"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { UserRole } from "@/lib/enums";
import type { AppDispatch, RootState } from "@/store/store";

export const useAuthFlowGuard = ({ allowedRoles = [UserRole.CLIENT, UserRole.LAWYER], requireAuthFlow }: { allowedRoles?: UserRole[]; requireAuthFlow?: boolean }) => {
const dispatch = useDispatch<AppDispatch>();
const router = useRouter();
const pathname = usePathname();
const searchParams = useSearchParams();
const { isAuthenticated, user, isLoading } = useSelector((state: RootState) => state.auth);
const [showAlreadyLoggedInModal, setShowAlreadyLoggedInModal] = useState(false);
const roleParam = searchParams.get("role");
const urlRole = Object.values(UserRole).includes(roleParam as UserRole) ? (roleParam as UserRole) : null;
useEffect(() => {
    if (isLoading) return;

    // If user is already authenticated and trying to access auth pages
    if (isAuthenticated && user && pathname.startsWith("/auth/")) {
      // Show modal for already logged in users
      setShowAlreadyLoggedInModal(true);
      return;
    }

    // For pages that require auth flow (OTP, change password, etc.)
    if (requireAuthFlow && !isAuthenticated) {
      // Check if user has OTP email in localStorage (indicating they're in signup flow)
      if (typeof window !== "undefined") {
        const otpEmail = localStorage.getItem("OTP_EMAIL");
        if (!otpEmail) {
          // No OTP email means they're trying to access directly, redirect to signin
          router.push("/auth/sign-in");
          return;
        }
      }
    }

    // If role is specified in URL and user is not authenticated, ensure role is valid
    if (urlRole && !allowedRoles.includes(urlRole)) {
      router.push("/auth/sign-in");
      return;
    }
  }, [isAuthenticated, user, isLoading, pathname, requireAuthFlow, allowedRoles, urlRole, router]);
  return { dispatch, router, pathname, searchParams, isAuthenticated, user, isLoading, showAlreadyLoggedInModal, setShowAlreadyLoggedInModal, roleParam, urlRole };
};
