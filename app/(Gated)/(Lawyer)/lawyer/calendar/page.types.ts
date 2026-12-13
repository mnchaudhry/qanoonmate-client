import type { ConsultationStatus } from "@/lib/enums";
import type { IConsultation } from "@/store/types/consultation.types";

export interface CalendarEvent {
  id: string;
  title: string;
  startTime: string;
  endTime: string;
  date: string;
  location: string;
  type: "case" | "consultation" | "review";
  status?: ConsultationStatus;
  tags: string[];
  notes: string;
  clientName?: string;
  judgeName?: string;
  venue?: string;
  consultation?: IConsultation;
}

export type CalendarView = "timeGridDay" | "timeGridWeek" | "dayGridMonth";
