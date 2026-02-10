import api from './api';
import type { OAuthProvider, AuthResponse, TOTPSetupResponse, User } from '../types';

interface OAuthResponse {
  totpRequired?: boolean;
  totpSetupRequired?: boolean;
  totpSecret?: string;
  totpQrCode?: string;
  tempToken?: string;
  user?: User;
  accessToken?: string;
  refreshToken?: string;
}

class AuthService {
  async loginWithOAuth(provider: OAuthProvider, code: string): Promise<OAuthResponse> {
    const response = await api.post<OAuthResponse>(`/auth/oauth/${provider}`, { code });

    // If login is complete (no TOTP required), store tokens
    if (response.data.accessToken && response.data.refreshToken) {
      localStorage.setItem('accessToken', response.data.accessToken);
      localStorage.setItem('refreshToken', response.data.refreshToken);
    }

    // Store temp token for TOTP verification
    if (response.data.tempToken) {
      localStorage.setItem('tempToken', response.data.tempToken);
    }

    return response.data;
  }

  async verifyTOTP(code: string, tempToken: string): Promise<AuthResponse> {
    const response = await api.post<AuthResponse>('/auth/totp/verify', {
      code,
      tempToken,
    });

    localStorage.setItem('accessToken', response.data.accessToken);
    localStorage.setItem('refreshToken', response.data.refreshToken);
    localStorage.removeItem('tempToken');

    return response.data;
  }

  async setupTOTP(code: string, tempToken: string): Promise<AuthResponse> {
    const response = await api.post<AuthResponse>('/auth/totp/setup', {
      code,
      tempToken,
    });

    localStorage.setItem('accessToken', response.data.accessToken);
    localStorage.setItem('refreshToken', response.data.refreshToken);
    localStorage.removeItem('tempToken');

    return response.data;
  }

  async getTOTPSetup(tempToken: string): Promise<TOTPSetupResponse> {
    const response = await api.get<TOTPSetupResponse>('/auth/totp/setup', {
      params: { tempToken },
    });
    return response.data;
  }

  async refreshToken(): Promise<AuthResponse> {
    const refreshToken = localStorage.getItem('refreshToken');
    if (!refreshToken) {
      throw new Error('No refresh token available');
    }

    const response = await api.post<AuthResponse>('/auth/refresh', { refreshToken });

    localStorage.setItem('accessToken', response.data.accessToken);
    localStorage.setItem('refreshToken', response.data.refreshToken);

    return response.data;
  }

  async logout(): Promise<void> {
    try {
      await api.post('/auth/logout');
    } finally {
      localStorage.removeItem('accessToken');
      localStorage.removeItem('refreshToken');
      localStorage.removeItem('tempToken');
    }
  }

  async getCurrentUser(): Promise<User> {
    const response = await api.get<User>('/auth/me');
    return response.data;
  }

  getGoogleAuthUrl(): string {
    const clientId = import.meta.env.VITE_GOOGLE_CLIENT_ID;
    const redirectUri = `${window.location.origin}/auth/callback/google`;
    const scope = 'email profile';
    const responseType = 'code';

    return `https://accounts.google.com/o/oauth2/v2/auth?client_id=${clientId}&redirect_uri=${encodeURIComponent(redirectUri)}&scope=${encodeURIComponent(scope)}&response_type=${responseType}`;
  }

  getMicrosoftAuthUrl(): string {
    const clientId = import.meta.env.VITE_MICROSOFT_CLIENT_ID;
    const redirectUri = `${window.location.origin}/auth/callback/microsoft`;
    const scope = 'user.read email profile openid';
    const responseType = 'code';

    return `https://login.microsoftonline.com/common/oauth2/v2.0/authorize?client_id=${clientId}&redirect_uri=${encodeURIComponent(redirectUri)}&scope=${encodeURIComponent(scope)}&response_type=${responseType}`;
  }
}

export const authService = new AuthService();
