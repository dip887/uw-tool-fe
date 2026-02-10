import type { UserRole } from './loan.types';

export type OAuthProvider = 'google' | 'microsoft';

export interface User {
  id: string;
  email: string;
  name: string;
  avatar?: string;
  role: UserRole;
  oauthProvider: OAuthProvider;
  totpEnabled: boolean;
  createdAt: string;
  lastLoginAt: string;
}

export interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  error: string | null;
  totpRequired: boolean;
  totpSetupRequired: boolean;
  totpSecret?: string;
  totpQrCode?: string;
}

export interface LoginRequest {
  provider: OAuthProvider;
  code: string;
}

export interface TOTPVerifyRequest {
  code: string;
  tempToken: string;
}

export interface TOTPSetupRequest {
  code: string;
  tempToken: string;
}

export interface AuthResponse {
  accessToken: string;
  refreshToken: string;
  user: User;
  expiresIn: number;
}

export interface TOTPSetupResponse {
  secret: string;
  qrCode: string;
  tempToken: string;
}
