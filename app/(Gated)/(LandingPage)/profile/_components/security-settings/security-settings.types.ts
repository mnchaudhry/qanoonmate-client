export interface SecurityStatus {
  twoFactorEnabled: boolean;
  lastPasswordChange?: string;
  lastLogin?: string;
  failedLoginAttempts: number;
  accountLocked: boolean;
}
