import React, { useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import { api } from '../../services/api';
import { useGameStore } from '../../store/gameStore';

export const EndGameModal = ({ status, levelId, stars }: { status: 'victory' | 'defeat', levelId: string, stars: number }) => {
const router = useRouter();
const setDefendercoins = useGameStore(state => state.setDefendercoins);

useEffect(() => {
    if (status === 'victory') {
        saveProgress();
    }
}, []);

const saveProgress = async () => {
    try {
        // Call the Django backend endpoint we built earlier!
        const res = await api.post('game/record-match/', { level_id: levelId, stars: stars });
        // Update the global bank with the new total returned from Django
        setDefendercoins(res.data.total_defendercoins);
    } catch (error) {
        console.log("Failed to save progress", error);
    }
};

return (
    <View style={styles.overlay}>
        <View style={styles.box}>
            <Text style={[styles.title, { color: status === 'victory' ? '#10b981' : '#ef4444' }]}>
                {status === 'victory' ? 'MISSION ACCOMPLISHED' : 'BASE DESTROYED'}
            </Text>
            
            {status === 'victory' && (
                <Text style={styles.stars}>{"⭐".repeat(stars)}{"☆".repeat(3 - stars)}</Text>
            )}

            <TouchableOpacity style={styles.btn} onPress={() => router.replace('/lobby')}>
                <Text style={styles.btnText}>RETURN TO LOBBY</Text>
            </TouchableOpacity>
        </View>
    </View>
);


};

const styles = StyleSheet.create({
overlay: { ...StyleSheet.absoluteFillObject, backgroundColor: 'rgba(2, 6, 23, 0.9)', justifyContent: 'center', alignItems: 'center' },
box: { backgroundColor: '#0f172a', padding: 30, borderRadius: 15, borderWidth: 2, borderColor: '#334155', alignItems: 'center' },
title: { fontSize: 24, fontWeight: '900', letterSpacing: 2, marginBottom: 15 },
stars: { fontSize: 30, color: '#fbbf24', marginBottom: 20 },
btn: { backgroundColor: '#06b6d4', paddingVertical: 10, paddingHorizontal: 20, borderRadius: 8 },
btnText: { color: '#020617', fontWeight: 'bold' }
});