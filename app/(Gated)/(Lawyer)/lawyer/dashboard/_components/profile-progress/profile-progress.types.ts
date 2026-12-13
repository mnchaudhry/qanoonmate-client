export interface ProgressStep {
  id: string;
  title: string;
  description: string;
  icon: React.ComponentType<any>;
  status: "completed" | "pending" | "current";
  action?: { href?: string; isExternal?: boolean; modalId?: string };
}
