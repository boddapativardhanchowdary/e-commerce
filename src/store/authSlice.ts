import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { User, DUMMY_BUYER, DUMMY_SELLER } from '../constants/dummyData';

// ============================================================
// AUTH SLICE
// ============================================================

interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  role: 'buyer' | 'seller' | null;
  token: string | null;
  isLoading: boolean;
}

const loadAuthFromStorage = (): Partial<AuthState> => {
  try {
    const role = localStorage.getItem('userRole') as 'buyer' | 'seller' | null;
    const token = localStorage.getItem('authToken');
    if (role && token) {
      return {
        user: role === 'buyer' ? DUMMY_BUYER : DUMMY_SELLER,
        isAuthenticated: true,
        role,
        token,
      };
    }
    return {};
  } catch {
    return {};
  }
};

const initialState: AuthState = {
  user: null,
  isAuthenticated: false,
  role: null,
  token: null,
  isLoading: false,
  ...loadAuthFromStorage(),
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    loginStart: (state) => {
      state.isLoading = true;
    },
    loginSuccess: (
      state,
      action: PayloadAction<{ user: User; token: string; role: 'buyer' | 'seller' }>
    ) => {
      state.user = action.payload.user;
      state.token = action.payload.token;
      state.role = action.payload.role;
      state.isAuthenticated = true;
      state.isLoading = false;
      localStorage.setItem('authToken', action.payload.token);
      localStorage.setItem('userRole', action.payload.role);
    },
    loginFailure: (state) => {
      state.isLoading = false;
    },
    logout: (state) => {
      state.user = null;
      state.token = null;
      state.role = null;
      state.isAuthenticated = false;
      localStorage.removeItem('authToken');
      localStorage.removeItem('userRole');
    },
    updateUser: (state, action: PayloadAction<Partial<User>>) => {
      if (state.user) {
        state.user = { ...state.user, ...action.payload };
      }
    },
    setRole: (state, action: PayloadAction<'buyer' | 'seller'>) => {
      state.role = action.payload;
      localStorage.setItem('userRole', action.payload);
    },
  },
});

export const { loginStart, loginSuccess, loginFailure, logout, updateUser, setRole } = authSlice.actions;

// Selectors
export const selectUser = (state: { auth: AuthState }) => state.auth.user;
export const selectIsAuthenticated = (state: { auth: AuthState }) => state.auth.isAuthenticated;
export const selectRole = (state: { auth: AuthState }) => state.auth.role;
export const selectAuthLoading = (state: { auth: AuthState }) => state.auth.isLoading;

export default authSlice.reducer;
