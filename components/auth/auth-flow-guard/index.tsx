"use client";

import { useAuthFlowGuard } from "./use-auth-flow-guard";
import type React from "react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { UserRole } from "@/lib/enums";
import { logout } from "@/store/reducers/auth-slice";

interface AuthFlowGuardProps {
  children: React.ReactNode;
  allowedRoles?: UserRole[];
  requireAuthFlow?: boolean; // For pages that require being in auth flow (OTP, change password, etc.)
}

const AuthFlowGuard: React.FC<AuthFlowGuardProps> = ({ children, allowedRoles = [UserRole.CLIENT, UserRole.LAWYER], requireAuthFlow = false }) => {
  const { dispatch, router, pathname, searchParams, isAuthenticated, user, isLoading, showAlreadyLoggedInModal, setShowAlreadyLoggedInModal, roleParam, urlRole } = useAuthFlowGuard({ allowedRoles, requireAuthFlow });


  const handleLogout = async () => {
    try {
      await dispatch(logout()).unwrap();
      setShowAlreadyLoggedInModal(false);

      // If this was a protected auth flow page, redirect to signin
      if (requireAuthFlow) {
        router.push("/auth/sign-in");
      } else {
        // Otherwise redirect to home
        router.push("/");
      }
    } catch (error) {
      console.error("Logout failed:", error);
    }
  };

  const handleStayLoggedIn = () => {
    setShowAlreadyLoggedInModal(false);
    // User chooses to stay logged in, redirect them to their dashboard
    if (user?.role === UserRole.LAWYER) {
      router.push("/lawyer/dashboard");
    } else if (user?.role === UserRole.CLIENT) {
      router.push("/client/dashboard");
    } else {
      router.push("/");
    }
  };

  if (isLoading) {
    return <div className="flex items-center justify-center min-h-screen">Loading...</div>;
  }

  return (
    <>
      {children}

      {/* Already Logged In Modal */}
      <Dialog open={showAlreadyLoggedInModal} onOpenChange={setShowAlreadyLoggedInModal}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Already Logged In</DialogTitle>
            <DialogDescription>You are already logged in as a {user?.role?.toLowerCase()}. Would you like to logout and continue with this action, or go back to your dashboard?</DialogDescription>
          </DialogHeader>
          <DialogFooter className="flex-col sm:flex-row gap-2">
            <Button variant="outline" onClick={handleStayLoggedIn} className="w-full sm:w-auto">
              Go Back to Dashboard
            </Button>
            <Button variant="destructive" onClick={handleLogout} className="w-full sm:w-auto">
              Logout & Continue
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
};

export default AuthFlowGuard;
