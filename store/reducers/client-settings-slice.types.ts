import type { ClientSettings } from "../types/client-settings.types";

export interface ClientSettingsState {
  selectedSettings: ClientSettings | null;
  loading: boolean;
  error: string | null;
}
