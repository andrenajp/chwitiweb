import { writable, derived } from 'svelte/store';

interface User {
  id: number;
  email: string;
  first_name: string;
  last_name: string;
  avatar: string | null;
  role: string;
}

interface AuthState {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
}

function createAuthStore() {
  const { subscribe, set, update } = writable<AuthState>({
    user: null,
    token: null,
    isAuthenticated: false,
    isLoading: false,
  });

  async function login(email: string, password: string) {
    update((state) => ({ ...state, isLoading: true }));

    try {
      const directusUrl = import.meta.env.PUBLIC_DIRECTUS_URL || 'http://localhost:8055';
      const response = await fetch(`${directusUrl}/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.errors?.[0]?.message || 'Login failed');
      }

      const { data } = await response.json();

      if (typeof window !== 'undefined') {
        document.cookie = `directus_token=${data.access_token}; path=/; max-age=${data.expires}; SameSite=Lax`;
      }

      update((state) => ({
        ...state,
        token: data.access_token,
        isAuthenticated: true,
        isLoading: false,
      }));

      await fetchUser(data.access_token);
    } catch (error) {
      update((state) => ({
        ...state,
        isLoading: false,
        isAuthenticated: false,
        token: null,
        user: null,
      }));
      throw error;
    }
  }

  async function fetchUser(token: string) {
    try {
      const directusUrl = import.meta.env.PUBLIC_DIRECTUS_URL || 'http://localhost:8055';
      const response = await fetch(`${directusUrl}/users/me`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (response.ok) {
        const { data } = await response.json();
        update((state) => ({ ...state, user: data }));
      }
    } catch {
      // User fetch failed, still authenticated via token
    }
  }

  async function logout() {
    if (typeof window !== 'undefined') {
      document.cookie = 'directus_token=; path=/; max-age=0';
    }
    set({
      user: null,
      token: null,
      isAuthenticated: false,
      isLoading: false,
    });
  }

  async function register(email: string, password: string, first_name: string, last_name: string) {
    const directusUrl = import.meta.env.PUBLIC_DIRECTUS_URL || 'http://localhost:8055';
    const response = await fetch(`${directusUrl}/users`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        email,
        password,
        first_name,
        last_name,
        role: 'member',
      }),
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.errors?.[0]?.message || 'Registration failed');
    }

    return await login(email, password);
  }

  return {
    subscribe,
    login,
    logout,
    register,
    fetchUser,
  };
}

export const auth = createAuthStore();

export const userName = derived(auth, ($auth) => {
  if (!$auth.user) return '';
  return `${$auth.user.first_name} ${$auth.user.last_name}`.trim() || $auth.user.email;
});