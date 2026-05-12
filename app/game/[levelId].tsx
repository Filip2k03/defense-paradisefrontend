import React, { useEffect, useState } from 'react';
import { View, StyleSheet, ActivityIndicator, Text } from 'react-native';
import { useLocalSearchParams } from 'expo-router';
import { api } from '../../src/services/api';
import { useEngineStore } from '../../src/store/engineStore';
import { useGameEngine } from '../../src/hooks/useGameEngine';

import { TopHUD } from '../../src/components/ui/TopHUD';
import { GridMap } from '../../src/components/board/GridMap';
import { BuildMenu } from '../../src/components/ui/BuildMenu';
import { ActiveMinions } from '../../src/components/board/ActiveMinions';
import { ActiveProjectiles } from '../../src/components/board/ActiveProjectiles';
import { EndGameModal } from '../../src/components/ui/EndGameModal';

export default function GameScreen() {
    const { levelId } = useLocalSearchParams();
    const [mapData, setMapData] = useState<any>(null);
    const [loading, setLoading] = useState(true);
    
    const initMatch = useEngineStore(state => state.initMatch);
    const gameOverStatus = useEngineStore(state => state.gameOverStatus);

    // Initialize the Game Loop Engine with our Django data!
    const { activeMinions, projectiles } = useGameEngine(mapData);

    useEffect(() => {
        fetchBoardData();
    }, [levelId]);

    const fetchBoardData = async () => {
        try {
            const response = await api.get(`engine/board/${levelId}/`);
            setMapData(response.data);
            initMatch(300); // Give the player 300 starting money for this match
        } catch (error) {
            console.log("Error generating map:", error);
        } finally {
            setLoading(false);
        }
    };

    if (loading || !mapData) {
        return (
            <View style={styles.centered}>
                <ActivityIndicator size="large" color="#06b6d4" />
                <Text style={styles.text}>Generating procedural map...</Text>
            </View>
        );
    }

    return (
        <View style={styles.container}>
            <TopHUD totalWaves={mapData?.waves?.length || 0} />
            
            <View style={styles.boardWrapper}>
                {/* 1. The Interactive Street & Grid Layer */}
                <GridMap mapData={mapData} />
                
                {/* 2. The Moving Enemies Layer */}
                <ActiveMinions minions={activeMinions} gridWidth={mapData.grid.width} />
                
                {/* 3. The Laser Beams Layer */}
                <ActiveProjectiles projectiles={projectiles} gridWidth={mapData.grid.width} />
            </View>

            {/* Dynamic UI Overlay: Tower purchasing */}
            <BuildMenu />

            {/* If game ends, show Victory/Defeat and calculate stars & Defendercoins */}
            {gameOverStatus && (
                <EndGameModal 
                    status={gameOverStatus} 
                    levelId={levelId as string} 
                    stars={gameOverStatus === 'victory' ? 3 : 0} 
                />
            )}
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#020617' },
    boardWrapper: { flex: 1, position: 'relative' }, // Needed to stack absolute overlays
    centered: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#020617' },
    text: { color: '#94a3b8', marginTop: 10 },
});