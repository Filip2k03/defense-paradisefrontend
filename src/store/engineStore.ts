import { create } from 'zustand';

interface TowerPlacement {
    id: string;
    x: number;
    y: number;
    type: 'heat' | 'frozen' | 'electric' | 'fire';
}

interface EngineState {
    lives: number;
    inGameMoney: number;
    currentWave: number;
    placedTowers: TowerPlacement[];
    selectedCell: { x: number, y: number } | null;
    gameOverStatus: 'victory' | 'defeat' | null;
    
    initMatch: (startingMoney: number) => void;
    selectCell: (x: number | null, y: number | null) => void;
    buildTower: (x: number, y: number, type: 'heat' | 'frozen' | 'electric' | 'fire', cost: number) => boolean;
    takeDamage: (amount: number) => void;
    earnBounty: (amount: number) => void;
    setGameOverStatus: (status: 'victory' | 'defeat') => void;
}

export const useEngineStore = create<EngineState>((set, get) => ({
    lives: 20,
    inGameMoney: 250,
    currentWave: 1,
    placedTowers: [],
    selectedCell: null,
    gameOverStatus: null,
    
    initMatch: (startingMoney) => set({ 
        lives: 20, inGameMoney: startingMoney, currentWave: 1, placedTowers: [], selectedCell: null, gameOverStatus: null 
    }),
    
    selectCell: (x, y) => {
        if (x === null || y === null) set({ selectedCell: null });
        else set({ selectedCell: { x, y } });
    },
    
    buildTower: (x, y, type, cost) => {
        const { inGameMoney, placedTowers } = get();
        if (inGameMoney >= cost) {
            set({ 
                inGameMoney: inGameMoney - cost,
                placedTowers: [...placedTowers, { id: Math.random().toString(), x, y, type }],
                selectedCell: null
            });
            return true;
        }
        return false;
    },

    takeDamage: (amount) => set((state) => {
        const newLives = state.lives - amount;
        if (newLives <= 0) return { lives: 0, gameOverStatus: 'defeat' };
        return { lives: newLives };
    }),

    earnBounty: (amount) => set((state) => ({ inGameMoney: state.inGameMoney + amount })),
    
    setGameOverStatus: (status) => set({ gameOverStatus: status })
}));