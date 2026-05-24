// src/store/slices/skillSlice.ts
import { createSlice, createAsyncThunk, type PayloadAction } from '@reduxjs/toolkit';
import axios from 'axios';
import api from '../../api/api';

export interface Skill {
  id: number;
  name: string;
  category: string;
  level: number | null;
  iconUrl: string | null;
  iconPublicId: string | null;
  sortOrder: number;
  createdAt: string;
  updatedAt: string;
}

interface SkillState {
  skills: Skill[];
  currentSkill: Skill | null;
  loading: boolean;
  actionLoading: boolean;
  error: string | null;
}

interface BackendErrorResponse {
  success?: boolean;
  message?: string;
}

const initialState: SkillState = {
  skills: [],
  currentSkill: null,
  loading: false,
  actionLoading: false,
  error: null,
};

// Multipart header — required for FormData payloads so multer can parse the file
const multipartHeaders = { 'Content-Type': 'multipart/form-data' };

// ── THUNKS ────────────────────────────────────────────────────────────────────

export const fetchSkills = createAsyncThunk(
  'skills/fetchAll',
  async (category: string | undefined = undefined, { rejectWithValue }) => {
    try {
      const url = category ? `/skills?category=${encodeURIComponent(category)}` : '/skills';
      const res = await api.get(url);
      return res.data as { data: Skill[]; count: number };
    } catch (err) {
      if (axios.isAxiosError<BackendErrorResponse>(err)) {
        return rejectWithValue(err.response?.data?.message ?? 'Failed to load skills');
      }
      return rejectWithValue('Unexpected error loading skills');
    }
  }
);

export const fetchSkillById = createAsyncThunk(
  'skills/fetchById',
  async (id: number, { rejectWithValue }) => {
    try {
      const res = await api.get(`/skills/${id}`);
      return res.data as { data: Skill };
    } catch (err) {
      if (axios.isAxiosError<BackendErrorResponse>(err)) {
        return rejectWithValue(err.response?.data?.message ?? 'Skill not found');
      }
      return rejectWithValue('Unexpected error fetching skill');
    }
  }
);

// FormData payload — carries both the fields and the optional icon file
export const createSkill = createAsyncThunk(
  'skills/create',
  async (formData: FormData, { rejectWithValue }) => {
    try {
      const res = await api.post('/skills', formData, { headers: multipartHeaders });
      return res.data as { data: Skill; message: string };
    } catch (err) {
      if (axios.isAxiosError<BackendErrorResponse>(err)) {
        return rejectWithValue(err.response?.data?.message ?? 'Failed to create skill');
      }
      return rejectWithValue('Unexpected error creating skill');
    }
  }
);

export const updateSkill = createAsyncThunk(
  'skills/update',
  async ({ id, updates }: { id: number; updates: FormData }, { rejectWithValue }) => {
    try {
      const res = await api.put(`/skills/${id}`, updates, { headers: multipartHeaders });
      return res.data as { data: Skill; message: string };
    } catch (err) {
      if (axios.isAxiosError<BackendErrorResponse>(err)) {
        return rejectWithValue(err.response?.data?.message ?? 'Failed to update skill');
      }
      return rejectWithValue('Unexpected error updating skill');
    }
  }
);

export const deleteSkill = createAsyncThunk(
  'skills/delete',
  async (id: number, { rejectWithValue }) => {
    try {
      await api.delete(`/skills/${id}`);
      return id;
    } catch (err) {
      if (axios.isAxiosError<BackendErrorResponse>(err)) {
        return rejectWithValue(err.response?.data?.message ?? 'Failed to delete skill');
      }
      return rejectWithValue('Unexpected error deleting skill');
    }
  }
);

// ── SLICE ─────────────────────────────────────────────────────────────────────

const skillSlice = createSlice({
  name: 'skills',
  initialState,
  reducers: {
    clearSkillError:   (state) => { state.error = null; },
    clearCurrentSkill: (state) => { state.currentSkill = null; },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchSkills.pending,   (state) => { state.loading = true; state.error = null; })
      .addCase(fetchSkills.fulfilled, (state, action: PayloadAction<{ data: Skill[] }>) => {
        state.skills = action.payload.data;
        state.loading = false;
      })
      .addCase(fetchSkills.rejected,  (state, action) => { state.loading = false; state.error = action.payload as string; })

      .addCase(fetchSkillById.pending,   (state) => { state.loading = true; state.error = null; })
      .addCase(fetchSkillById.fulfilled, (state, action: PayloadAction<{ data: Skill }>) => {
        state.currentSkill = action.payload.data;
        state.loading = false;
      })
      .addCase(fetchSkillById.rejected,  (state, action) => { state.loading = false; state.error = action.payload as string; })

      .addCase(createSkill.pending,   (state) => { state.actionLoading = true; state.error = null; })
      .addCase(createSkill.fulfilled, (state, action: PayloadAction<{ data: Skill }>) => {
        state.skills.push(action.payload.data);
        state.actionLoading = false;
      })
      .addCase(createSkill.rejected,  (state, action) => { state.actionLoading = false; state.error = action.payload as string; })

      .addCase(updateSkill.pending,   (state) => { state.actionLoading = true; state.error = null; })
      .addCase(updateSkill.fulfilled, (state, action: PayloadAction<{ data: Skill }>) => {
        const idx = state.skills.findIndex((s) => s.id === action.payload.data.id);
        if (idx !== -1) state.skills[idx] = action.payload.data;
        if (state.currentSkill?.id === action.payload.data.id) state.currentSkill = action.payload.data;
        state.actionLoading = false;
      })
      .addCase(updateSkill.rejected,  (state, action) => { state.actionLoading = false; state.error = action.payload as string; })

      .addCase(deleteSkill.pending,   (state) => { state.actionLoading = true; state.error = null; })
      .addCase(deleteSkill.fulfilled, (state, action: PayloadAction<number>) => {
        state.skills = state.skills.filter((s) => s.id !== action.payload);
        if (state.currentSkill?.id === action.payload) state.currentSkill = null;
        state.actionLoading = false;
      })
      .addCase(deleteSkill.rejected,  (state, action) => { state.actionLoading = false; state.error = action.payload as string; });
  },
});

export const { clearSkillError, clearCurrentSkill } = skillSlice.actions;
export default skillSlice.reducer;