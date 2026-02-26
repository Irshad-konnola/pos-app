import { create } from 'zustand';
import { persist }  from 'zustand/middleware'; 

export interface User {
  id: string;
  name: string;
  role: 'admin' | 'cashier';
}

interface AuthState {
  isAuthenticated: boolean;
  user: User | null;
  login: (email: string, pin: string) => Promise<void>;
  logout: () => void;
}

export const useAuthStore = create<AuthState>()(
  persist( 
    (set) => ({
      isAuthenticated: false,
      user: null,
      
      login: async (_email, _pin) => {
        return new Promise((resolve) => {
          setTimeout(() => {
            set({
              isAuthenticated: true,
              user: { id: '1', name: 'Alex', role: 'cashier' }, 
            });
            resolve();
          }, 1000);
        });
      },

      logout: () => set({ isAuthenticated: false, user: null }),
    }),
    {
      name: 'auth-storage', 
    }
  )
);