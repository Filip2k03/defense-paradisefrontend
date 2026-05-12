/* STREAMING_CHUNK:Rendering the City/Level Lobby and Economy UI... */
import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, ActivityIndicator } from 'react-native';
import { useRouter } from 'expo-router';
import { api } from '../src/services/api';
import { useGameStore } from '../src/store/gameStore';

export default function LobbyScreen() {
const [cities, setCities] = useState([]);
const [loading, setLoading] = useState(true);
const router = useRouter();
const { totalDefendercoins, setDefendercoins, starFilter, setStarFilter } = useGameStore();

useEffect(() => {
    fetchLobbyData();
}, [starFilter]);

const fetchLobbyData = async () => {
    setLoading(true);
    try {
        // Include the star filter in the query params if one is selected
        const query = starFilter ? `?stars=${starFilter}` : '';
        const response = await api.get(`game/lobby/${query}`);
        setCities(response.data);
        
        // For now, mock user coins. Later, fetch from a /users/me/ endpoint
        if (totalDefendercoins === 0) setDefendercoins(500); 
    } catch (error) {
        console.log("Error fetching lobby", error);
    } finally {
        setLoading(false);
    }
};

const renderLevel = ({ item }: { item: any }) => {
    const stars = item.user_progress.stars_earned;
    return (
        <TouchableOpacity 
            style={styles.levelCard} 
            onPress={() => router.push(`/game/${item.id}`)}
        >
            <Text style={styles.levelText}>Level {item.level_number}</Text>
            <Text style={styles.stars}>{"⭐".repeat(stars)}{"☆".repeat(3 - stars)}</Text>
        </TouchableOpacity>
    );
};

return (
    <View style={styles.container}>
        {/* Economy HUD */}
        <View style={styles.hud}>
            <Text style={styles.hudText}>Bank: 🛡️ {totalDefendercoins} Defendercoins</Text>
        </View>

        {/* Filter Controls */}
        <View style={styles.filterContainer}>
            {[null, 1, 2, 3].map((filterVal) => (
                <TouchableOpacity 
                    key={filterVal ?? 'all'} 
                    style={[styles.filterBtn, starFilter === filterVal && styles.filterBtnActive]}
                    onPress={() => setStarFilter(filterVal)}
                >
                    <Text style={[styles.filterText, starFilter === filterVal && styles.filterTextActive]}>
                        {filterVal === null ? 'ALL' : `${filterVal} ⭐`}
                    </Text>
                </TouchableOpacity>
            ))}
        </View>

        {/* City List */}
        {loading ? <ActivityIndicator size="large" color="#06b6d4" /> : (
            <FlatList
                data={cities}
                keyExtractor={(item: any) => item.id.toString()}
                renderItem={({ item }) => (
                    <View style={styles.citySection}>
                        <Text style={styles.cityTitle}>{item.name}</Text>
                        <Text style={styles.cityDesc}>{item.description}</Text>
                        <FlatList
                            data={item.levels}
                            horizontal
                            keyExtractor={(lvl: any) => lvl.id.toString()}
                            renderItem={renderLevel}
                            showsHorizontalScrollIndicator={false}
                        />
                    </View>
                )}
            />
        )}
    </View>
);


}

const styles = StyleSheet.create({
container: { flex: 1, backgroundColor: '#020617', padding: 10 },
hud: { backgroundColor: '#1e293b', padding: 15, borderRadius: 10, marginBottom: 15, alignItems: 'center', borderWidth: 1, borderColor: '#06b6d4' },
hudText: { color: '#22d3ee', fontSize: 18, fontWeight: 'bold' },
filterContainer: { flexDirection: 'row', justifyContent: 'space-around', marginBottom: 20 },
filterBtn: { padding: 10, borderRadius: 8, backgroundColor: '#0f172a', borderWidth: 1, borderColor: '#334155', flex: 1, marginHorizontal: 5, alignItems: 'center' },
filterBtnActive: { backgroundColor: '#06b6d4', borderColor: '#22d3ee' },
filterText: { color: '#94a3b8', fontWeight: 'bold' },
filterTextActive: { color: '#020617' },
citySection: { marginBottom: 30 },
cityTitle: { color: '#fff', fontSize: 22, fontWeight: 'bold', marginBottom: 5 },
cityDesc: { color: '#94a3b8', fontSize: 12, marginBottom: 10 },
levelCard: { backgroundColor: '#1e293b', padding: 20, borderRadius: 10, marginRight: 15, alignItems: 'center', justifyContent: 'center', width: 100, borderWidth: 1, borderColor: '#334155' },
levelText: { color: '#fff', fontSize: 16, fontWeight: 'bold', marginBottom: 10 },
stars: { color: '#fbbf24', fontSize: 14 }
});