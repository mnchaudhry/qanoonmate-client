export interface AuthRequiredAction {
  action: () => void;
  serviceName: string;
  cost?: number;
  customMessage?: string;
}
