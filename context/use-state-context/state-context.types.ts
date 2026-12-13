import type { Dispatch, SetStateAction } from "react";
import type { OtpVerificationType } from "@/lib/enums";
import type { Summary } from "@/store/types/api.types";
import type { ILawyer } from "@/store/types/lawyer.types";
import type { IUser } from "@/store/types/user.types";

export interface StateContextType {
  isBetaUser: boolean;
  setIsBetaUser: Dispatch<SetStateAction<boolean>>;
  OTPType: OtpVerificationType;
  setOTPType: (value: OtpVerificationType) => void;
  selectedUser: IUser | null;
  setSelectedUser: Dispatch<SetStateAction<IUser | null>>;
  selectedLawyer: ILawyer | null;
  setSelectedLawyer: Dispatch<SetStateAction<ILawyer | null>>;
  selectedSummary: Summary | null;
  setSelectedSummary: Dispatch<SetStateAction<Summary | null>>;
  isScrolled: boolean;
  setIsScrolled: Dispatch<SetStateAction<boolean>>;
}
