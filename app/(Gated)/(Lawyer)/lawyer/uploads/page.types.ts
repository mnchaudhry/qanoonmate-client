export interface FileItem {
  id: string;
  name: string;
  type: "file" | "folder";
  fileType?: string;
  size?: number;
  uploadedBy: string;
  uploadedAt: string;
  modifiedAt: string;
  path: string;
  visibility: string;
  tags: string[];
  notes?: string;
  parentId?: string;
  // Backend properties
  _id?: string;
  fileUrl?: string;
  consultationId?: string;
  directoryId?: string;
  metadata?: any;
  access?: any;
  ownerId?: string;
  ownerRole?: string;
}
