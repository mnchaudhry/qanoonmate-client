export interface ActivityItem {
  id: string;
  type: "consultation" | "message" | "review" | "login" | "profile_update" | "document";
  title: string;
  description: string;
  timestamp: string;
  status?: string;
  icon: React.ReactNode;
  color: string;
}
