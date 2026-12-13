"use client";

import { createContext, type ReactNode, useContext, useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { updateConsultationSettings } from "@/store/reducers/lawyer-settings-slice";
import { updateMeLawyer } from "@/store/reducers/lawyer-slice";
import type { AppDispatch, RootState } from "@/store/store";
import type { ILawyer } from "@/store/types/lawyer.types";
import type { EditModalContextType } from "./edit-modal-context.types";




const EditModalContext = createContext<EditModalContextType | undefined>(undefined);

export function EditModalProvider({ children, lawyer }: { children: ReactNode; lawyer: ILawyer | null }) {
  const dispatch = useDispatch<AppDispatch>();
  const { user } = useSelector((state: RootState) => state.auth);
  const [currentLawyer, setCurrentLawyer] = useState<ILawyer | null>(lawyer);
  const [isOverviewModalOpen, setIsOverviewModalOpen] = useState(false);
  const [isExpertiseModalOpen, setIsExpertiseModalOpen] = useState(false);
  const [isCredentialsModalOpen, setIsCredentialsModalOpen] = useState(false);
  const [isPortfolioModalOpen, setIsPortfolioModalOpen] = useState(false);
  const [isTestimonialsModalOpen, setIsTestimonialsModalOpen] = useState(false);
  const [isContactModalOpen, setIsContactModalOpen] = useState(false);
  const [isAvailabilityModalOpen, setIsAvailabilityModalOpen] = useState(false);

  const openOverviewModal = () => setIsOverviewModalOpen(true);
  const openExpertiseModal = () => setIsExpertiseModalOpen(true);
  const openCredentialsModal = () => setIsCredentialsModalOpen(true);
  const openPortfolioModal = () => setIsPortfolioModalOpen(true);
  const openTestimonialsModal = () => setIsTestimonialsModalOpen(true);
  const openContactModal = () => setIsContactModalOpen(true);
  const openAvailabilityModal = () => setIsAvailabilityModalOpen(true);

  const closeAllModals = () => {
    setIsOverviewModalOpen(false);
    setIsExpertiseModalOpen(false);
    setIsCredentialsModalOpen(false);
    setIsPortfolioModalOpen(false);
    setIsTestimonialsModalOpen(false);
    setIsContactModalOpen(false);
    setIsAvailabilityModalOpen(false);
  };

  const setLawyer = (newLawyer: ILawyer | null) => {
    setCurrentLawyer(newLawyer);
  };

  // Update local state when lawyer prop changes
  useEffect(() => {
    setCurrentLawyer(lawyer);
  }, [lawyer]);

  // API functions using existing Redux actions
  const updateProfile = async (updates: any) => {
    if (!currentLawyer || !user) throw new Error("No lawyer profile or user available");

    try {
      // Use the existing updateMeLawyer action
      await dispatch(updateMeLawyer(updates)).unwrap();

      // Update local state with the changes
      setCurrentLawyer((prev) => (prev ? { ...prev, ...updates } : null));
    } catch (error) {
      console.error("Failed to update profile:", error);
      throw error;
    }
  };

  const updateSection = async (section: string, data: any) => {
    if (!currentLawyer || !user) throw new Error("No lawyer profile or user available");

    try {
      // Route to appropriate Redux action based on section
      switch (section) {
        case "consultation":
          await dispatch(updateConsultationSettings(data)).unwrap();
          break;
        default:
          // For other sections, use the general updateMeLawyer
          await dispatch(updateMeLawyer({ [section]: data })).unwrap();
      }

      // Update local state with the changes
      setCurrentLawyer((prev) => (prev ? { ...prev, [section]: data } : null));
    } catch (error) {
      console.error(`Failed to update ${section}:`, error);
      throw error;
    }
  };

  return (
    <EditModalContext.Provider
      value={{
        isOverviewModalOpen,
        isExpertiseModalOpen,
        isCredentialsModalOpen,
        isPortfolioModalOpen,
        isTestimonialsModalOpen,
        isContactModalOpen,
        isAvailabilityModalOpen,

        openOverviewModal,
        openExpertiseModal,
        openCredentialsModal,
        openPortfolioModal,
        openTestimonialsModal,
        openContactModal,
        openAvailabilityModal,

        closeAllModals,

        lawyer: currentLawyer,
        setLawyer,

        // API functions
        updateProfile,
        updateSection,
      }}
    >
      {children}
    </EditModalContext.Provider>
  );
}

export function useEditModal() {
  const context = useContext(EditModalContext);
  if (context === undefined) {
    throw new Error("useEditModal must be used within an EditModalProvider");
  }
  return context;
}
