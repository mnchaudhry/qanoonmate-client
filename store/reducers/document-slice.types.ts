import type { Directory, Document, GetDocumentsRequest, PaginationMeta } from "../types/api.types";

export interface DocumentState {
  documents: Document[];
  selectedDocument: Document | null;
  loading: boolean;
  error: string | null;
  meta?: PaginationMeta;
  filters?: GetDocumentsRequest;
  directories: Directory[];
  selectedDirectory: Directory | null;
  directoryLoading: boolean;
  directoryError: string | null;
  uploadLoading: boolean;
  uploadProgress: number;
  currentPath: string[];
  viewMode: "grid" | "list";
  sortBy: string;
  sortOrder: "asc" | "desc";
  searchQuery: string;
}
