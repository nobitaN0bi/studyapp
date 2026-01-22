import { create } from 'zustand';

interface User {
    id: string;
    name: string;
    email: string;
    avatar_color: string;
    target_exam: string;
    streak_days: number;
    total_doubts_asked: number;
    total_doubts_solved?: number;
    mastery_score: number;
}

interface AppState {
    user: User | null;
    setUser: (user: User | null) => void;
    clearUser: () => void;
    isLoading: boolean;
    setIsLoading: (loading: boolean) => void;
}

export const useStore = create<AppState>((set) => ({
    user: null,
    setUser: (user) => set({ user }),
    clearUser: () => set({ user: null }),
    isLoading: false,
    setIsLoading: (isLoading) => set({ isLoading }),
}));
