import type { Socket } from "socket.io-client";

export interface SocketConnection {
  socket: Socket | null;
  isConnected: boolean;
  connectError: string | null;
  isAuthenticated: boolean;
  userId?: string;
}

export interface SocketContextType {
  // Default namespace connection
  defaultSocket: SocketConnection;
  // Namespace-specific connections
  getSocket: (namespace?: string) => SocketConnection;
  // Connect to a specific namespace
  connectToNamespace: (namespace: string) => SocketConnection;
  // Disconnect from a namespace
  disconnectFromNamespace: (namespace: string) => void;
  // Get all active connections
  getAllConnections: () => Record<string, SocketConnection>;
  // Authenticate socket with user ID
  authenticateSocket: (userId: string, namespace?: string) => void;
  connectAgain: () => Promise<boolean>;
  // Reconnect to default socket
  reconnect: () => Promise<boolean>;
}
