export interface NotificationSettings {
  email: { consultations: boolean; messages: boolean; updates: boolean; marketing: boolean };
  push: { consultations: boolean; messages: boolean; updates: boolean; reminders: boolean };
  sms: { consultations: boolean; reminders: boolean; updates: boolean };
  frequency: "immediate" | "daily" | "weekly";
  quietHours: { enabled: boolean; start: string; end: string };
}
