import { useState, useEffect, useRef } from 'react';
import { MinionData, ProjectileData } from '../types';
import { useEngineStore } from '../store/engineStore';
import { getTargetInRange } from '../utils/physics';

export const useGameEngine = (mapData: any) => {
    const { placedTowers, takeDamage, earnBounty, setGameOverStatus, lives } = useEngineStore();
    const [activeMinions, setActiveMinions] = useState<MinionData[]>([]);
    const [projectiles, setProjectiles] = useState<ProjectileData[]>([]);
    
    // Mutable refs to avoid React state closure stale data in the requestAnimationFrame loop
    const minionsRef = useRef<MinionData[]>([]);
    const lastTickRef = useRef<number>(Date.now());
    const frameRef = useRef<number>();

    const gameTick = () => {
        if (lives <= 0) return; // Stop loop if game over

        const now = Date.now();
        const deltaTime = (now - lastTickRef.current) / 1000; // time passed in seconds
        lastTickRef.current = now;

        let currentMinions = [...minionsRef.current];
        let newProjectiles: ProjectileData[] = [];

        // 1. MOVE MINIONS
        if (mapData && mapData.path) {
            for (let i = currentMinions.length - 1; i >= 0; i--) {
                let minion = currentMinions[i];
                let p1 = mapData.path[minion.pathIndex];
                let p2 = mapData.path[minion.pathIndex + 1];

                if (p2) {
                    // Calculate movement towards next waypoint
                    const dx = p2.x - minion.x;
                    const dy = p2.y - minion.y;
                    const distance = Math.hypot(dx, dy);
                    const moveAmount = minion.speed * deltaTime;

                    if (distance <= moveAmount) {
                        // Reached waypoint, snap to it and target next
                        minion.x = p2.x;
                        minion.y = p2.y;
                        minion.pathIndex += 1;
                    } else {
                        // Interpolate X/Y coordinates
                        minion.x += (dx / distance) * moveAmount;
                        minion.y += (dy / distance) * moveAmount;
                    }
                } else {
                    // Reached the end of the path! Base takes damage!
                    takeDamage(1);
                    currentMinions.splice(i, 1); // Remove minion
                }
            }
        }

        // 2. TOWER FIRING LOGIC
        placedTowers.forEach(tower => {
            const range = tower.type === 'electric' ? 3 : 2; 
            const target = getTargetInRange(tower.x, tower.y, currentMinions, range);
            
            if (target) {
                // Visualize the laser beam
                newProjectiles.push({
                    id: Math.random().toString(),
                    startX: tower.x, startY: tower.y,
                    targetX: target.x, targetY: target.y,
                    type: tower.type
                });

                // Deal damage (Simplified: assume 1 hit kills basic minions for now)
                const damage = tower.type === 'fire' ? 50 : 25;
                target.hp -= damage;
                
                if (target.hp <= 0) {
                    earnBounty(target.bounty);
                    currentMinions = currentMinions.filter(m => m.id !== target.id); // Remove dead minion
                }
            }
        });

        // Update State
        minionsRef.current = currentMinions;
        setActiveMinions([...currentMinions]); // trigger re-render
        
        if (newProjectiles.length > 0) {
            setProjectiles(newProjectiles);
            setTimeout(() => setProjectiles([]), 100); // clear beams quickly
        }

        frameRef.current = requestAnimationFrame(gameTick);
    };

    useEffect(() => {
        if (mapData && lives > 0) {
            lastTickRef.current = Date.now();
            frameRef.current = requestAnimationFrame(gameTick);
            
            // --- TEMPORARY SPAWNER FOR TESTING ---
            // Spawns 1 minion every 2 seconds at the start of the path
            const spawnInterval = setInterval(() => {
                const startPos = mapData.path[0];
                minionsRef.current.push({
                    id: Math.random().toString(), type: 'basic',
                    x: startPos.x, y: startPos.y,
                    hp: 50, maxHp: 50, speed: 2.0, bounty: 10, pathIndex: 0
                });
            }, 2000);

            return () => {
                if (frameRef.current) cancelAnimationFrame(frameRef.current);
                clearInterval(spawnInterval);
            };
        }
    }, [mapData, placedTowers, lives]);

    return { activeMinions, projectiles };
};