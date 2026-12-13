import { useHydrationProvider } from "./use-hydration-provider";
import { type ReactNode } from "react";


const HydrationProvider = ({ children }: { children: ReactNode }) => {
  const { dispatch, pathname, _isPublic } = useHydrationProvider();

  return <>{children}</>;
};

export default HydrationProvider;
