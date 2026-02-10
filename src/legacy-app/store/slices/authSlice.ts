import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';
import type { AuthState, User, OAuthProvider } from '../../types';
import { authService } from '../../services/auth.service';

const initialState: AuthState = {
  user: null,
  isAuthenticated: false,
  isLoading: false,
  error: null,
  totpRequired: false,
  totpSetupRequired: false,
  totpSecret: undefined,
  totpQrCode: undefined,
};

// Async thunks
export const loginWithOAuth = createAsyncThunk(
  'auth/loginWithOAuth',
  async ({ provider, code }: { provider: OAuthProvider; code: string }, { rejectWithValue }) => {
    try {
      const response = await authService.loginWithOAuth(provider, code);
      return response;
    } catch (error: unknown) {
      const err = error as { response?: { data?: { message?: string } } };
      return rejectWithValue(err.response?.data?.message || 'Login failed');
    }
  }
);

export const verifyTOTP = createAsyncThunk(
  'auth/verifyTOTP',
  async ({ code, tempToken }: { code: string; tempToken: string }, { rejectWithValue }) => {
    try {
      const response = await authService.verifyTOTP(code, tempToken);
      return response;
    } catch (error: unknown) {
      const err = error as { response?: { data?: { message?: string } } };
      return rejectWithValue(err.response?.data?.message || 'TOTP verification failed');
    }
  }
);

export const setupTOTP = createAsyncThunk(
  'auth/setupTOTP',
  async ({ code, tempToken }: { code: string; tempToken: string }, { rejectWithValue }) => {
    try {
      const response = await authService.setupTOTP(code, tempToken);
      return response;
    } catch (error: unknown) {
      const err = error as { response?: { data?: { message?: string } } };
      return rejectWithValue(err.response?.data?.message || 'TOTP setup failed');
    }
  }
);

export const logout = createAsyncThunk('auth/logout', async () => {
  await authService.logout();
});

export const refreshToken = createAsyncThunk(
  'auth/refreshToken',
  async (_, { rejectWithValue }) => {
    try {
      const response = await authService.refreshToken();
      return response;
    } catch (error: unknown) {
      const err = error as { response?: { data?: { message?: string } } };
      return rejectWithValue(err.response?.data?.message || 'Token refresh failed');
    }
  }
);

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    clearError: (state) => {
      state.error = null;
    },
    setTOTPRequired: (state, action: PayloadAction<boolean>) => {
      state.totpRequired = action.payload;
    },
    setTOTPSetupRequired: (
      state,
      action: PayloadAction<{ required: boolean; secret?: string; qrCode?: string }>
    ) => {
      state.totpSetupRequired = action.payload.required;
      state.totpSecret = action.payload.secret;
      state.totpQrCode = action.payload.qrCode;
    },
    setUser: (state, action: PayloadAction<User>) => {
      state.user = action.payload;
      state.isAuthenticated = true;
    },
  },
  extraReducers: (builder) => {
    builder
      // Login with OAuth
      .addCase(loginWithOAuth.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(loginWithOAuth.fulfilled, (state, action) => {
        state.isLoading = false;
        if (action.payload.totpRequired) {
          state.totpRequired = true;
        } else if (action.payload.totpSetupRequired) {
          state.totpSetupRequired = true;
          state.totpSecret = action.payload.totpSecret;
          state.totpQrCode = action.payload.totpQrCode;
        } else {
          state.user = action.payload.user ?? null;
          state.isAuthenticated = true;
        }
      })
      .addCase(loginWithOAuth.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      })
      // Verify TOTP
      .addCase(verifyTOTP.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(verifyTOTP.fulfilled, (state, action) => {
        state.isLoading = false;
        state.totpRequired = false;
        state.user = action.payload.user;
        state.isAuthenticated = true;
      })
      .addCase(verifyTOTP.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      })
      // Setup TOTP
      .addCase(setupTOTP.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(setupTOTP.fulfilled, (state, action) => {
        state.isLoading = false;
        state.totpSetupRequired = false;
        state.totpSecret = undefined;
        state.totpQrCode = undefined;
        state.user = action.payload.user;
        state.isAuthenticated = true;
      })
      .addCase(setupTOTP.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      })
      // Logout
      .addCase(logout.fulfilled, (state) => {
        state.user = null;
        state.isAuthenticated = false;
        state.totpRequired = false;
        state.totpSetupRequired = false;
        state.totpSecret = undefined;
        state.totpQrCode = undefined;
      })
      // Refresh Token
      .addCase(refreshToken.fulfilled, (state, action) => {
        state.user = action.payload.user;
        state.isAuthenticated = true;
      })
      .addCase(refreshToken.rejected, (state) => {
        state.user = null;
        state.isAuthenticated = false;
      });
  },
});

export const { clearError, setTOTPRequired, setTOTPSetupRequired, setUser } = authSlice.actions;
export default authSlice.reducer;
