import type { ILawyerSettings } from "../types/lawyer-settings.types";

export interface LawyerSettingsState {
  selectedSettings: ILawyerSettings | null;
  loading: boolean;
  error: string | null;
}
