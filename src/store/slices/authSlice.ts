// src/features/auth/authSlice.ts
import { createSlice, createAsyncThunk, type PayloadAction } from '@reduxjs/toolkit';
import axios from 'axios';
import api, { setAccessToken } from '../../api/api';

export interface User {
  id: number;
  email: string;
  role: string;
}

interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  loading: boolean;
  error: string | null;
}

interface BackendErrorResponse {
  success?: boolean;
  message?: string;
  error?: string;
}

const initialState: AuthState = {
  user: null,
  isAuthenticated: false,
  loading: false,
  error: null,
};

// ── ASYNC THUNKS ─────────────────────────────────────────────────────────────

// 1. Post: /auth/register
export const registerAdmin = createAsyncThunk(
  'auth/register',
  async (userData: Record<string, string>, { rejectWithValue }) => {
    try {
      const res = await api.post('/auth/register', userData);
      if (res.data.accessToken) {
        setAccessToken(res.data.accessToken);
      }
      return res.data; 
    } catch (err: unknown) {
      if (axios.isAxiosError<BackendErrorResponse>(err)) {
        return rejectWithValue(err.response?.data?.message || 'Registration failed');
      }
      return rejectWithValue('An unexpected error occurred');
    }
  }
);

// 2. Post: /auth/login
export const loginAdmin = createAsyncThunk(
  'auth/login',
  async (credentials: Record<string, string>, { rejectWithValue }) => {
    try {
      const res = await api.post('/auth/login', credentials);
      if (res.data.accessToken) {
        setAccessToken(res.data.accessToken);
      }
      return res.data; 
    } catch (err: unknown) {
      if (axios.isAxiosError<BackendErrorResponse>(err)) {
        return rejectWithValue(err.response?.data?.message || 'Login failed');
      }
      return rejectWithValue('An unexpected error occurred');
    }
  }
);

// 3. Post: /auth/refresh
export const refreshAdminToken = createAsyncThunk(
  'auth/refresh',
  async (_, { rejectWithValue }) => {
    try {
      const res = await api.post('/auth/refresh');
      if (res.data.accessToken) {
        setAccessToken(res.data.accessToken);
      }
      return res.data; 
    } catch (err: unknown) {
      setAccessToken(null);
      if (axios.isAxiosError<BackendErrorResponse>(err)) {
        return rejectWithValue(err.response?.data?.message || 'Failed to rotate token');
      }
      return rejectWithValue('Session refresh failure');
    }
  }
);

// 4. Post: /auth/logout
export const logoutAdmin = createAsyncThunk(
  'auth/logout',
  async (_, { rejectWithValue }) => {
    try {
      await api.post('/auth/logout');
      setAccessToken(null);
    } catch (err: unknown) {
      if (axios.isAxiosError<BackendErrorResponse>(err)) {
        return rejectWithValue(err.response?.data?.message || 'Logout failed');
      }
      return rejectWithValue('An unexpected error occurred during logout');
    }
  }
);

// 5. Get: /auth/me
export const fetchCurrentUser = createAsyncThunk(
  'auth/getMe',
  async (_, { rejectWithValue }) => {
    try {
      const res = await api.get('/auth/me');
      return res.data; 
    } catch (err: unknown) {
      if (axios.isAxiosError<BackendErrorResponse>(err)) {
        return rejectWithValue(err.response?.data?.message || 'Failed to fetch user profiles');
      }
      return rejectWithValue('Authentication data retrieval failed');
    }
  }
);

// 6. Unified App Initialization Sequence
export const checkAuthSession = createAsyncThunk(
  'auth/checkSession',
  async (_, { dispatch, rejectWithValue }) => {
    try {
      await dispatch(refreshAdminToken()).unwrap();
      return await dispatch(fetchCurrentUser()).unwrap();
    } catch {
      setAccessToken(null);
      return rejectWithValue('Verification session sequence expired');
    }
  }
);

// ── SLICE CONFIGURATION ───────────────────────────────────────────────────────

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    clearAuthError: (state) => {
      state.error = null;
    }
  },
  extraReducers: (builder) => {
    builder
      // Register Actions
      .addCase(registerAdmin.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(registerAdmin.fulfilled, (state, action: PayloadAction<{ user: User }>) => {
        state.user = action.payload.user;
        state.isAuthenticated = true;
        state.loading = false;
      })
      .addCase(registerAdmin.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })

      // Login Actions
      .addCase(loginAdmin.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(loginAdmin.fulfilled, (state, action: PayloadAction<{ user: User }>) => {
        state.user = action.payload.user;
        state.isAuthenticated = true;
        state.loading = false;
      })
      .addCase(loginAdmin.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })

      // Direct Token Refresh Action Sync
      .addCase(refreshAdminToken.fulfilled, (state, action: PayloadAction<{ user: User }>) => {
        state.user = action.payload.user;
        state.isAuthenticated = true;
      })

      // Fetch Current Profile Actions
      .addCase(fetchCurrentUser.fulfilled, (state, action: PayloadAction<{ user: User }>) => {
        state.user = action.payload.user;
        state.isAuthenticated = true;
      })

      // Integrated App Session Check Lifecycle
      .addCase(checkAuthSession.pending, (state) => {
        state.loading = true;
      })
      .addCase(checkAuthSession.fulfilled, (state, action: PayloadAction<{ user: User }>) => {
        state.user = action.payload.user;
        state.isAuthenticated = true;
        state.loading = false;
      })
      .addCase(checkAuthSession.rejected, (state) => {
        state.user = null;
        state.isAuthenticated = false;
        state.loading = false;
      })

      // Logout Action Execution
      .addCase(logoutAdmin.fulfilled, (state) => {
        state.user = null;
        state.isAuthenticated = false;
        state.error = null;
      });
  },
});

export const { clearAuthError } = authSlice.actions;
export default authSlice.reducer;