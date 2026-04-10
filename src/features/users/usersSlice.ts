import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { usersApi } from '../../services/api';
import type { User, UserFormData } from '../../types/user';

interface UsersState {
  list: User[];
  selected: User | null;
  loading: boolean;
  error: string | null;
}

const initialState: UsersState = {
  list: [],
  selected: null,
  loading: false,
  error: null,
};

// ─── Async Thunks ─────────────────────────────────────────

export const fetchUsers = createAsyncThunk(
  'users/fetchAll',
  async (_, { rejectWithValue }) => {
    try {
      return await usersApi.getAll();
    } catch (err) {
      return rejectWithValue((err as Error).message);
    }
  }
);

export const fetchUserById = createAsyncThunk(
  'users/fetchById',
  async (id: string, { rejectWithValue }) => {
    try {
      return await usersApi.getById(id);
    } catch (err) {
      return rejectWithValue((err as Error).message);
    }
  }
);

export const createUser = createAsyncThunk(
  'users/create',
  async (userData: UserFormData, { rejectWithValue }) => {
    try {
      return await usersApi.create(userData);
    } catch (err) {
      return rejectWithValue((err as Error).message);
    }
  }
);

export const updateUser = createAsyncThunk(
  'users/update',
  async ({ id, userData }: { id: string; userData: UserFormData }, { rejectWithValue }) => {
    try {
      return await usersApi.update(id, userData);
    } catch (err) {
      return rejectWithValue((err as Error).message);
    }
  }
);

export const deleteUser = createAsyncThunk(
  'users/delete',
  async (id: string, { rejectWithValue }) => {
    try {
      await usersApi.delete(id);
      return id;
    } catch (err) {
      return rejectWithValue((err as Error).message);
    }
  }
);

// ─── Slice ────────────────────────────────────────────────

const usersSlice = createSlice({
  name: 'users',
  initialState,
  reducers: {
    clearError(state) { state.error = null; },
    clearSelected(state) { state.selected = null; },
  },
  extraReducers: (builder) => {
    // fetchUsers
    builder
      .addCase(fetchUsers.pending, (state) => { state.loading = true; state.error = null; })
      .addCase(fetchUsers.fulfilled, (state, action) => { state.loading = false; state.list = action.payload; })
      .addCase(fetchUsers.rejected, (state, action) => { state.loading = false; state.error = action.payload as string; });

    // fetchUserById
    builder
      .addCase(fetchUserById.pending, (state) => { state.loading = true; state.error = null; })
      .addCase(fetchUserById.fulfilled, (state, action) => { state.loading = false; state.selected = action.payload; })
      .addCase(fetchUserById.rejected, (state, action) => { state.loading = false; state.error = action.payload as string; });

    // createUser
    builder
      .addCase(createUser.pending, (state) => { state.loading = true; state.error = null; })
      .addCase(createUser.fulfilled, (state, action) => { state.loading = false; state.list.unshift(action.payload); })
      .addCase(createUser.rejected, (state, action) => { state.loading = false; state.error = action.payload as string; });

    // updateUser
    builder
      .addCase(updateUser.pending, (state) => { state.loading = true; state.error = null; })
      .addCase(updateUser.fulfilled, (state, action) => {
        state.loading = false;
        const index = state.list.findIndex((u) => u.id === action.payload.id);
        if (index !== -1) state.list[index] = action.payload;
        if (state.selected?.id === action.payload.id) state.selected = action.payload;
      })
      .addCase(updateUser.rejected, (state, action) => { state.loading = false; state.error = action.payload as string; });

    // deleteUser ← DOIT être ici, à l'intérieur de extraReducers
    builder
      .addCase(deleteUser.pending, (state) => { state.loading = true; state.error = null; })
      .addCase(deleteUser.fulfilled, (state, action) => {
        state.loading = false;
        state.list = state.list.filter((u) => u.id !== action.payload);
      })
      .addCase(deleteUser.rejected, (state, action) => { state.loading = false; state.error = action.payload as string; });
  },
});

export const { clearError, clearSelected } = usersSlice.actions;
export default usersSlice.reducer;