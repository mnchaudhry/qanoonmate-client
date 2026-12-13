import { useAuthGuard } from "./use-auth-guard";
import type React from "react";
import { UserRole } from "@/lib/enums";

interface AuthGuardProps {
  children: React.ReactNode;
  requiredRole?: UserRole;
  redirectTo?: string;
  fallback?: React.ReactNode;
}

export const AuthGuard: React.FC<AuthGuardProps> = ({ children, requiredRole, redirectTo = "/auth/login", fallback = <div>Loading...</div> }) => {
  const { isAuthenticated, user, isLoading, router, pathname } = useAuthGuard({ requiredRole, redirectTo });


  if (isLoading || !isAuthenticated) {
    return <>{fallback}</>;
  }

  if (requiredRole && user?.role !== requiredRole) {
    return <>{fallback}</>;
  }

  return <>{children}</>;
};

export const ClietGuard: React.FC<Omit<AuthGuardProps, "requiredRole">> = (props) => <AuthGuard {...props} requiredRole={UserRole.CLIENT} />;

export const LawyerGuard: React.FC<Omit<AuthGuardProps, "requiredRole">> = (props) => <AuthGuard {...props} requiredRole={UserRole.LAWYER} />;

export const AdminGuard: React.FC<Omit<AuthGuardProps, "requiredRole">> = (props) => <AuthGuard {...props} requiredRole={UserRole.ADMIN} />;

export default AuthGuard;
