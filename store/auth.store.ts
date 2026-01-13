import { create } from 'zustand';
import { getCurrentUser } from '@/lib/appwrite';
import { User } from '@/types';

// Demo mode - set to true to skip authentication
const DEMO_MODE = !process.env.EXPO_PUBLIC_APPWRITE_PROJECT_ID;

// Demo user for testing
const demoUser: User = {
  $id: 'demo_user',
  name: 'Demo User',
  email: 'demo@example.com',
  avatar: '',
  phone: '+1 234 567 8900',
  address: '123 Demo Street, City',
};

interface AuthState {
  isAuthenticated: boolean;
  user: User | null;
  isLoading: boolean;
  isDemoMode: boolean;
  setIsAuthenticated: (value: boolean) => void;
  setUser: (user: User | null) => void;
  setLoading: (loading: boolean) => void;
  fetchAuthenticatedUser: () => Promise<void>;
  enableDemoMode: () => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  isAuthenticated: DEMO_MODE,
  user: DEMO_MODE ? demoUser : null,
  isLoading: !DEMO_MODE,
  isDemoMode: DEMO_MODE,

  setIsAuthenticated: (value: boolean) => set({ isAuthenticated: value }),

  setUser: (user: User | null) => set({ user }),

  setLoading: (loading: boolean) => set({ isLoading: loading }),

  enableDemoMode: () => {
    set({
      isAuthenticated: true,
      user: demoUser,
      isLoading: false,
      isDemoMode: true,
    });
  },

  fetchAuthenticatedUser: async () => {
    // Skip fetch in demo mode
    if (DEMO_MODE) {
      set({ isLoading: false });
      return;
    }

    set({ isLoading: true });

    try {
      const user = await getCurrentUser();

      if (user) {
        set({ user, isAuthenticated: true });
      } else {
        set({ user: null, isAuthenticated: false });
      }
    } catch (error) {
      console.error('Error fetching authenticated user:', error);
      set({ user: null, isAuthenticated: false });
    } finally {
      set({ isLoading: false });
    }
  },
}));
