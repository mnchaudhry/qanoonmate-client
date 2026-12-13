import type { ChatRoom, Message } from "../types/api.types";

export interface TypingUser {
  userId: string;
  roomId: string;
  timestamp: number;
}

export interface OnlineUser {
  userId: string;
  roomId: string;
  lastSeen: number;
}

export interface ChatState {
  rooms: ChatRoom[];
  messages: Record<string, Message[]>;
  currentRoom: ChatRoom | null;
  isLoading: boolean;
  error: string | null;
  unreadCounts: Record<string, number>;

  // Socket and real-time state
  typingUsers: TypingUser[];
  onlineUsers: OnlineUser[];

  // Room-specific state
  roomStates: Record<string, { isTyping: boolean; typingUsers: string[]; onlineUsers: string[]; unreadCount: number; lastActivity: number }>;

  // Recent messages
  recentMessages: Message[];
  isRecentLoading: boolean;
  recentError: string | null;

  // Files and Links per room
  roomFiles: Record<string, any[]>;
  roomLinks: Record<string, any[]>;
  filesLoading: Record<string, boolean>;
  linksLoading: Record<string, boolean>;
}
