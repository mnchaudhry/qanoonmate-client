"use client";

import { useStateProvider } from "./use-state-provider";

import { type ReactNode, Suspense } from "react";
import { Provider } from "react-redux";
import { PersistGate } from "redux-persist/integration/react";
import { SocketProvider } from "@/context/use-socket-context";
import { ContextProvider } from "@/context/use-state-context";
import store, { persistor } from "@/store/store";
import AuthProvider from "../auth-provider";
import HydrationProvider from "../hydration-provider";
import { ThemeProvider } from "../theme-provider";
import TokenRefreshProvider from "../token-refresh-provider";

const StateProvider = ({ children }: { children: ReactNode }) => {
  const { waitsForStoredState } = useStateProvider();

  return (
    <Provider store={store}>
      <HydrationProvider>
        <PersistGate loading={null} persistor={persistor}>
          {(bootstrapped) =>
            (bootstrapped || !waitsForStoredState) && (
              <AuthProvider>
                <ContextProvider>
                  <SocketProvider>
                    <TokenRefreshProvider>
                      <ThemeProvider attribute="class" defaultTheme="light" enableSystem disableTransitionOnChange>
                        <Suspense>{children}</Suspense>
                      </ThemeProvider>
                    </TokenRefreshProvider>
                  </SocketProvider>
                </ContextProvider>
              </AuthProvider>
            )
          }
        </PersistGate>
      </HydrationProvider>
    </Provider>
  );
};

export default StateProvider;
