import { create } from 'zustand';
import type { IUser } from '../interfaces';
import { APIDef } from '../services/APIDef';

interface UserState {
    user: IUser | null;
    setUser: (user: IUser) => void;
    clearUser: () => void;
    loadFromStorage: () => void;
}

export const useUserStore = create<UserState>((set) => ({
    user: null,

    setUser: (user) => {
        localStorage.setItem(APIDef.USER_LOCAL_STORAGE_KEY, JSON.stringify(user));
        set({ user });
    },

    clearUser: () => {
        localStorage.removeItem(APIDef.USER_LOCAL_STORAGE_KEY);
        set({ user: null });
    },

    loadFromStorage: () => {
        const raw = localStorage.getItem(APIDef.USER_LOCAL_STORAGE_KEY);
        if (raw) set({ user: JSON.parse(raw) });
    },
}));
