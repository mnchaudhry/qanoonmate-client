import { usePathname, useRouter } from "next/navigation";
import { useEffect } from "react";
import { useSelector } from "react-redux";
import { UserRole } from "@/lib/enums";
import type { RootState } from "@/store/store";

export const useAuthGuard = ({ requiredRole, redirectTo = "/auth/login" }: { requiredRole?: UserRole; redirectTo?: string }) => {
const { isAuthenticated, user, isLoading } = useSelector((state: RootState) => state.auth);
const router = useRouter();
const pathname = usePathname();
useEffect(() => {
    if (isLoading) return;

    // Not authenticated or no user, always redirect to login
    if (!isAuthenticated || !user) {
      router.push(redirectTo);
      return;
    }

    // Role mismatch: only redirect if not already on correct role's section
    if (requiredRole && user.role !== requiredRole) {
      const path = pathname || "";
      if (user.role === UserRole.LAWYER && !path.startsWith("/lawyer")) {
        router.push("/lawyer/dashboard");
        return;
      }
      if (user.role === UserRole.CLIENT && !path.startsWith("/client")) {
        router.push("/client/dashboard");
        return;
      }
      if (user.role === UserRole.ADMIN && !path.startsWith("/admin")) {
        router.push("/admin/dashboard");
        return;
      }
      if (![UserRole.LAWYER, UserRole.CLIENT, UserRole.ADMIN].includes(user.role!)) {
        router.push("/");
        return;
      }
    }
  }, [isAuthenticated, user, requiredRole, redirectTo, router, isLoading, pathname]);
  return { isAuthenticated, user, isLoading, router, pathname };
};
