// src/store/slices/contactSlice.ts
import { createSlice, createAsyncThunk, type PayloadAction } from '@reduxjs/toolkit';
import axios from 'axios';
import api from '../../api/api';

export interface ContactMessage {
  id: number;
  name: string;
  email: string;
  subject: string;
  message: string;
  isRead: boolean;
  createdAt: string;
  updatedAt: string;
}

interface ContactState {
  messages: ContactMessage[];
  currentMessage: ContactMessage | null;
  loading: boolean;
  actionLoading: boolean;
  error: string | null;
}

interface BackendErrorResponse {
  success?: boolean;
  message?: string;
  error?: string;
}

const initialState: ContactState = {
  messages: [],
  currentMessage: null,
  loading: false,
  actionLoading: false,
  error: null,
};

// ── ASYNC THUNKS ─────────────────────────────────────────────────────────────

// 1. Submit Contact Message (Public Form Delivery)
export const submitContactMessage = createAsyncThunk(
  'contact/submit',
  async (messageData: Record<string, string>, { rejectWithValue }) => {
    try {
      const res = await api.post('/contact', messageData);
      return res.data; // Expects { success: true, message: string, data: { id: number } }
    } catch (err: unknown) {
      if (axios.isAxiosError<BackendErrorResponse>(err)) {
        return rejectWithValue(err.response?.data?.message || 'Failed to dispatch message');
      }
      return rejectWithValue('An unexpected error occurred while delivering your message');
    }
  }
);

// 2. Get All Inbound Messages (Admin Only) - Supports filtering via unread query flag
export const fetchContactMessages = createAsyncThunk(
  'contact/fetchAll',
  async (unreadOnly: boolean | undefined, { rejectWithValue }) => {
    try {
      const url = unreadOnly ? '/contact?unread=true' : '/contact';
      const res = await api.get(url);
      return res.data; // Expects { success: true, count: number, data: ContactMessage[] }
    } catch (err: unknown) {
      if (axios.isAxiosError<BackendErrorResponse>(err)) {
        return rejectWithValue(err.response?.data?.message || 'Failed to retrieve inbox contents');
      }
      return rejectWithValue('An unexpected error occurred while fetching message threads');
    }
  }
);

// 3. Fetch Single Message Detail (Admin Only)
export const fetchMessageById = createAsyncThunk(
  'contact/fetchById',
  async (id: number, { rejectWithValue }) => {
    try {
      const res = await api.get(`/contact/${id}`);
      return res.data; // Expects { success: true, data: ContactMessage }
    } catch (err: unknown) {
      if (axios.isAxiosError<BackendErrorResponse>(err)) {
        return rejectWithValue(err.response?.data?.message || 'Message details could not be found');
      }
      return rejectWithValue('An unexpected error occurred while parsing the message payload');
    }
  }
);

// 4. Mark Message As Read (Admin Only)
export const markMessageAsRead = createAsyncThunk(
  'contact/markAsRead',
  async (id: number, { rejectWithValue }) => {
    try {
      const res = await api.put(`/contact/${id}/read`);
      return res.data; // Expects { success: true, message: string, data: ContactMessage }
    } catch (err: unknown) {
      if (axios.isAxiosError<BackendErrorResponse>(err)) {
        return rejectWithValue(err.response?.data?.message || 'Failed to flag message state update');
      }
      return rejectWithValue('An unexpected error occurred while marking the message as read');
    }
  }
);

// 5. Delete Message (Admin Only)
export const deleteContactMessage = createAsyncThunk(
  'contact/delete',
  async (id: number, { rejectWithValue }) => {
    try {
      await api.delete(`/contact/${id}`);
      return id; // Pass identity pointer forward to cleanly update local store layout via filter
    } catch (err: unknown) {
      if (axios.isAxiosError<BackendErrorResponse>(err)) {
        return rejectWithValue(err.response?.data?.message || 'Failed to purge message from server');
      }
      return rejectWithValue('An unexpected error occurred while deleting the communication record');
    }
  }
);

// ── SLICE CONFIGURATION ───────────────────────────────────────────────────────

const contactSlice = createSlice({
  name: 'contact',
  initialState,
  reducers: {
    clearContactError: (state) => {
      state.error = null;
    },
    clearCurrentMessage: (state) => {
      state.currentMessage = null;
    }
  },
  extraReducers: (builder) => {
    builder
      // Fetch All Messages Lifecycle
      .addCase(fetchContactMessages.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchContactMessages.fulfilled, (state, action: PayloadAction<{ data: ContactMessage[] }>) => {
        state.messages = action.payload.data;
        state.loading = false;
      })
      .addCase(fetchContactMessages.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })

      // Fetch Single Message Payload Lifecycle
      .addCase(fetchMessageById.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchMessageById.fulfilled, (state, action: PayloadAction<{ data: ContactMessage }>) => {
        state.currentMessage = action.payload.data;
        state.loading = false;
      })
      .addCase(fetchMessageById.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })

      // Mark Read Lifecycle Mutation
      .addCase(markMessageAsRead.pending, (state) => {
        state.actionLoading = true;
      })
      .addCase(markMessageAsRead.fulfilled, (state, action: PayloadAction<{ data: ContactMessage }>) => {
        const index = state.messages.findIndex((m) => m.id === action.payload.data.id);
        if (index !== -1) {
          state.messages[index] = action.payload.data;
        }
        if (state.currentMessage?.id === action.payload.data.id) {
          state.currentMessage = action.payload.data;
        }
        state.actionLoading = false;
      })
      .addCase(markMessageAsRead.rejected, (state, action) => {
        state.actionLoading = false;
        state.error = action.payload as string;
      })

      // Delete Message Lifecycle
      .addCase(deleteContactMessage.pending, (state) => {
        state.actionLoading = true;
      })
      .addCase(deleteContactMessage.fulfilled, (state, action: PayloadAction<number>) => {
        state.messages = state.messages.filter((m) => m.id !== action.payload);
        if (state.currentMessage?.id === action.payload) {
          state.currentMessage = null;
        }
        state.actionLoading = false;
      })
      .addCase(deleteContactMessage.rejected, (state, action) => {
        state.actionLoading = false;
        state.error = action.payload as string;
      });
  },
});

export const { clearContactError, clearCurrentMessage } = contactSlice.actions;
export default contactSlice.reducer;