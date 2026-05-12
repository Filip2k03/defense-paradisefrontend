import { create } from 'zustand';

interface GameState {
    totalDefendercoins: number;
    starFilter: number | null; // null means show all, 1-3 filters specific stars
    setDefendercoins: (coins: number) => void;
    setStarFilter: (stars: number | null) => void;
}

export const useGameStore = create<GameState>((set) => ({
    totalDefendercoins: 0,
    starFilter: null,
    setDefendercoins: (coins) => set({ totalDefendercoins: coins }),
    setStarFilter: (stars) => set({ starFilter: stars }),
}));