import type { ClientResponse } from "../types/client.types";

export interface ClientState {
  clients: ClientResponse[];
  selectedClient: ClientResponse | null;
  loading: boolean;
  error: string | null;
  meta?: any;
}
