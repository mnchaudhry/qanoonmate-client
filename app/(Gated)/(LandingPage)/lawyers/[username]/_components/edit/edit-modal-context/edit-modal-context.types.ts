import type { ILawyer } from "@/store/types/lawyer.types";

export interface EditModalContextType {
  isOverviewModalOpen: boolean;
  isExpertiseModalOpen: boolean;
  isCredentialsModalOpen: boolean;
  isPortfolioModalOpen: boolean;
  isTestimonialsModalOpen: boolean;
  isContactModalOpen: boolean;
  isAvailabilityModalOpen: boolean;

  openOverviewModal: () => void;
  openExpertiseModal: () => void;
  openCredentialsModal: () => void;
  openPortfolioModal: () => void;
  openTestimonialsModal: () => void;
  openContactModal: () => void;
  openAvailabilityModal: () => void;

  closeAllModals: () => void;

  lawyer: ILawyer | null;
  setLawyer: (lawyer: ILawyer | null) => void;

  // API functions
  updateProfile: (updates: any) => Promise<void>;
  updateSection: (section: string, data: any) => Promise<void>;
}
