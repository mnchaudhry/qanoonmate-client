import { useAuthProvider } from "./use-auth-provider";
import type React from "react";

const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const { dispatch, isAuthenticated } = useAuthProvider();


  return <>{children}</>;
};

export default AuthProvider;
