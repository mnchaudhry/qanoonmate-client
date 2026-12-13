export interface TimelineEvent {
  id: string;
  icon: any;
  iconColor: string;
  iconBg: string;
  title: string;
  description: string;
  timestamp: Date | any;
  type: string;
  status?: string;
}
