// src/store/slices/projectSlice.ts
import { createSlice, createAsyncThunk, type PayloadAction } from '@reduxjs/toolkit';
import axios from 'axios';
import api from '../../api/api';

// ── Matches the camelCase API response from the backend ──────────────────────
export interface Project {
  id: number;
  title: string;
  description: string;
  category: string;       // e.g. "FEATURED · E-COMMERCE" — label above the card title
  imageUrl?: string;
  githubUrl?: string;
  liveUrl?: string;
  techStack: string[];
  featured: boolean;
  sortOrder: number;      // ascending — lower values render first
  colorTheme: string;     // "dark-navy" | "mint" | "peach" | "yellow"
  createdAt: string;
  updatedAt: string;
}

interface ProjectState {
  projects: Project[];
  currentProject: Project | null;
  loading: boolean;
  actionLoading: boolean;
  error: string | null;
}

interface BackendErrorResponse {
  success?: boolean;
  message?: string;
  error?: string;
}

const initialState: ProjectState = {
  projects: [],
  currentProject: null,
  loading: false,
  actionLoading: false,
  error: null,
};

// ── ASYNC THUNKS ─────────────────────────────────────────────────────────────

// 1. Fetch all projects — pass true to get featured-only (sorted by sortOrder ASC)
export const fetchProjects = createAsyncThunk(
  'projects/fetchAll',
  async (featuredOnly: boolean | undefined, { rejectWithValue }) => {
    try {
      const url = featuredOnly ? '/projects?featured=true' : '/projects';
      const res = await api.get(url);
      return res.data; // { success: true, count: number, data: Project[] }
    } catch (err: unknown) {
      if (axios.isAxiosError<BackendErrorResponse>(err)) {
        return rejectWithValue(err.response?.data?.message || 'Failed to load projects');
      }
      return rejectWithValue('An unexpected error occurred while fetching projects');
    }
  }
);

// 2. Fetch a single project by ID
export const fetchProjectById = createAsyncThunk(
  'projects/fetchById',
  async (id: number, { rejectWithValue }) => {
    try {
      const res = await api.get(`/projects/${id}`);
      return res.data; // { success: true, data: Project }
    } catch (err: unknown) {
      if (axios.isAxiosError<BackendErrorResponse>(err)) {
        return rejectWithValue(err.response?.data?.message || 'Project not found');
      }
      return rejectWithValue('An unexpected error occurred while fetching the project');
    }
  }
);

// 3. Create a new project (admin only)
// Accepts FormData (when an image file is included) or a plain object.
// Axios automatically sets Content-Type: multipart/form-data when passed FormData.
export const createProject = createAsyncThunk(
  'projects/create',
  async (projectData: FormData | Record<string, unknown>, { rejectWithValue }) => {
    try {
      const res = await api.post('/projects', projectData);
      return res.data; // { success: true, message: string, data: Project }
    } catch (err: unknown) {
      if (axios.isAxiosError<BackendErrorResponse>(err)) {
        return rejectWithValue(err.response?.data?.message || 'Failed to create project');
      }
      return rejectWithValue('An unexpected error occurred while saving the project');
    }
  }
);

// 4. Update an existing project (admin only)
// Accepts FormData (when replacing the image) or a plain object.
export const updateProject = createAsyncThunk(
  'projects/update',
  async ({ id, updates }: { id: number; updates: FormData | Record<string, unknown> }, { rejectWithValue }) => {
    try {
      const res = await api.put(`/projects/${id}`, updates);
      return res.data; // { success: true, message: string, data: Project }
    } catch (err: unknown) {
      if (axios.isAxiosError<BackendErrorResponse>(err)) {
        return rejectWithValue(err.response?.data?.message || 'Failed to update project');
      }
      return rejectWithValue('An unexpected error occurred while updating the project');
    }
  }
);

// 5. Delete a project (admin only) — returns the deleted ID so the slice can filter it out
export const deleteProject = createAsyncThunk(
  'projects/delete',
  async (id: number, { rejectWithValue }) => {
    try {
      await api.delete(`/projects/${id}`);
      return id;
    } catch (err: unknown) {
      if (axios.isAxiosError<BackendErrorResponse>(err)) {
        return rejectWithValue(err.response?.data?.message || 'Failed to delete project');
      }
      return rejectWithValue('An unexpected error occurred while deleting the project');
    }
  }
);

// ── SLICE ─────────────────────────────────────────────────────────────────────
const projectSlice = createSlice({
  name: 'projects',
  initialState,
  reducers: {
    clearProjectError: (state) => { state.error = null; },
    clearCurrentProject: (state) => { state.currentProject = null; },
  },
  extraReducers: (builder) => {
    builder
      // Fetch All
      .addCase(fetchProjects.pending, (state) => { state.loading = true; state.error = null; })
      .addCase(fetchProjects.fulfilled, (state, action: PayloadAction<{ data: Project[] }>) => {
        state.projects = action.payload.data;
        state.loading = false;
      })
      .addCase(fetchProjects.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })

      // Fetch Single
      .addCase(fetchProjectById.pending, (state) => { state.loading = true; state.error = null; })
      .addCase(fetchProjectById.fulfilled, (state, action: PayloadAction<{ data: Project }>) => {
        state.currentProject = action.payload.data;
        state.loading = false;
      })
      .addCase(fetchProjectById.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })

      // Create
      .addCase(createProject.pending, (state) => { state.actionLoading = true; state.error = null; })
      .addCase(createProject.fulfilled, (state, action: PayloadAction<{ data: Project }>) => {
        // Insert at position dictated by sortOrder so the grid stays ordered
        const newProject = action.payload.data;
        const insertAt = state.projects.findIndex((p) => p.sortOrder > newProject.sortOrder);
        if (insertAt === -1) {
          state.projects.push(newProject);
        } else {
          state.projects.splice(insertAt, 0, newProject);
        }
        state.actionLoading = false;
      })
      .addCase(createProject.rejected, (state, action) => {
        state.actionLoading = false;
        state.error = action.payload as string;
      })

      // Update
      .addCase(updateProject.pending, (state) => { state.actionLoading = true; state.error = null; })
      .addCase(updateProject.fulfilled, (state, action: PayloadAction<{ data: Project }>) => {
        const updated = action.payload.data;
        const idx = state.projects.findIndex((p) => p.id === updated.id);
        if (idx !== -1) state.projects[idx] = updated;
        if (state.currentProject?.id === updated.id) state.currentProject = updated;
        state.actionLoading = false;
      })
      .addCase(updateProject.rejected, (state, action) => {
        state.actionLoading = false;
        state.error = action.payload as string;
      })

      // Delete
      .addCase(deleteProject.pending, (state) => { state.actionLoading = true; state.error = null; })
      .addCase(deleteProject.fulfilled, (state, action: PayloadAction<number>) => {
        state.projects = state.projects.filter((p) => p.id !== action.payload);
        if (state.currentProject?.id === action.payload) state.currentProject = null;
        state.actionLoading = false;
      })
      .addCase(deleteProject.rejected, (state, action) => {
        state.actionLoading = false;
        state.error = action.payload as string;
      });
  },
});

export const { clearProjectError, clearCurrentProject } = projectSlice.actions;
export default projectSlice.reducer;