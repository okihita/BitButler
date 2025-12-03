import { create } from 'zustand';
import { storage, storageKeys } from '@/lib/storage';

interface AuthState {
  isAuthenticated: boolean;
  walletAddress: string | null;
  login: (address: string) => void;
  logout: () => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  isAuthenticated: !!storage.getString(storageKeys.WALLET_ADDRESS),
  walletAddress: storage.getString(storageKeys.WALLET_ADDRESS) || null,
  
  login: (address: string) => {
    storage.set(storageKeys.WALLET_ADDRESS, address);
    set({ isAuthenticated: true, walletAddress: address });
  },
  
  logout: () => {
    storage.delete(storageKeys.WALLET_ADDRESS);
    set({ isAuthenticated: false, walletAddress: null });
  },
}));
