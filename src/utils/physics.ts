export interface MinionData {
    id: string;
    type: string;
    x: number;
    y: number;
    hp: number;
    maxHp: number;
    speed: number;
    bounty: number;
    pathIndex: number; // Which segment of the street they are on
}

export interface ProjectileData {
    id: string;
    startX: number;
    startY: number;
    targetX: number;
    targetY: number;
    type: 'heat' | 'frozen' | 'electric' | 'fire';
}