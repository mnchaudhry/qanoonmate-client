import type { AIChatMessage } from "@/lib/interfaces.types";
import type { AIChatSession } from "@/store/types/api.types";

export type ChatMode = "chat" | "summarizer" | "drafting";

export interface SessionState {
  aiConfidence: number;
  quickAction: string;
  references: string[];
  cases: string[];
  referencedLinks: string[];
  legalContext: string;
  sessions: AIChatSession[];
  sidebarSessions: SidebarChatItem[];
  currentSession: AIChatSession | null;
  currentSessionId: string | null;
  messages: AIChatMessage[];
  currentMessage: AIChatMessage | null;
  isLoading: boolean;
  isStreaming: boolean;
  isMetadataLoading: boolean;
  error: string | null;
  sessionMetadata: {
    interactionCount: number;
    lastModified: string; // Store as ISO string for serializability
    sessionDuration: number;
  };
  streamingMessage: AIChatMessage | null;
  regeneratingMessageId: string | null;
  chatMode: ChatMode;
}

export interface SidebarChatItem {
  section: string;
  items: AIChatSession[];
}
