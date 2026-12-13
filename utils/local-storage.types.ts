export interface LocalStorageData {
  [key: string]: any;
}

export interface AuthData {
  user: { id: string; email: string; name: string; role: string; [key: string]: any };
  token: string;
  refreshToken?: string;
}

export interface LocalStorageConfig {
  prefix?: string;
  encryption?: boolean;
  compression?: boolean;
}
