import { create } from 'zustand';
import type { User } from '../types/user';
import { deleteSecureItem, getSecureItem, setSecureItem } from '../utils/storage';
import { anonymousLogin } from '../services/auth.api';

const TOKEN_KEY = 'dalat_token';

interface AuthState {
  token: string | null;
  user: User | null;
  isAuthenticated: boolean;
  login: (token: string, user: User) => Promise<void>;
  logout: () => Promise<void>;
  loadFromStorage: () => Promise<void>;
  ensureToken: () => Promise<string | null>;
}

export const useAuthStore = create<AuthState>((set, get) => ({
  token: null,
  user: null,
  isAuthenticated: false,
  async login(token, user) {
    await setSecureItem(TOKEN_KEY, token);
    set({ token, user, isAuthenticated: true });
  },
  async logout() {
    await deleteSecureItem(TOKEN_KEY);
    set({ token: null, user: null, isAuthenticated: false });
  },
  async loadFromStorage() {
    const token = await getSecureItem(TOKEN_KEY);
    if (!token) return;
    set({
      token,
      isAuthenticated: true,
      user: get().user || {
        id: 'local-user',
        displayName: 'Người dùng Đà Lạt'
      }
    });
  },
  async ensureToken() {
    // If we already have a token, return it
    const existing = get().token;
    if (existing) return existing;

    // Auto-register as anonymous user
    try {
      const res = await anonymousLogin();
      await get().login(res.token, res.user as User);
      return res.token;
    } catch (e) {
      console.warn('Anonymous auth failed:', e);
      return null;
    }
  }
}));