import { useTokenRefreshProvider } from "./use-token-refresh-provider";
import type { ReactNode } from "react";

const TokenRefreshProvider = ({ children }: { children: ReactNode }) => {
  useTokenRefreshProvider();
 // This will handle automatic token refresh
  return <>{children}</>;
};

export default TokenRefreshProvider;
