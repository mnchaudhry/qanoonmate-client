"use client";

import type React from "react";
import { createContext, type ReactNode, useContext, useEffect, useState } from "react";
import { OtpVerificationType } from "@/lib/enums";
import type { Summary } from "@/store/types/api.types";
import type { ILawyer } from "@/store/types/lawyer.types";
import type { IUser } from "@/store/types/user.types";
import type { StateContextType } from "./state-context.types";




const StateContext = createContext<StateContextType | undefined>(undefined);

export const ContextProvider: React.FC<{ children: ReactNode }> = ({ children }) => {

  const [isBetaUser, setIsBetaUser] = useState<boolean>(false);

  const [isScrolled, setIsScrolled] = useState(false);

  // For Auth Screens
  const [OTPType, setOTPType] = useState<OtpVerificationType>(OtpVerificationType.SIGNUP);
  // For Admin Screens
  const [selectedUser, setSelectedUser] = useState<IUser | null>(null);

  // For Admin Screens
  const [selectedLawyer, setSelectedLawyer] = useState<ILawyer | null>(null);
  const [selectedSummary, setSelectedSummary] = useState<Summary | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 80);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <StateContext.Provider
      value={{ isBetaUser, setIsBetaUser, OTPType, setOTPType, selectedUser, setSelectedUser, selectedLawyer, setSelectedLawyer, selectedSummary, setSelectedSummary, isScrolled, setIsScrolled }}
    >
      {children}
    </StateContext.Provider>
  );
};

export const useStateContext = (): StateContextType => {
  const context = useContext(StateContext);
  if (!context) {
    throw new Error("useStateContext must be used within a StateProvider");
  }
  return context;
};
