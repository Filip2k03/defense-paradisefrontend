import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useEngineStore } from '../../store/engineStore';

export const TopHUD = ({ totalWaves }: { totalWaves: number }) => {
const { lives, inGameMoney, currentWave } = useEngineStore();

return (
    <View style={styles.container}>
        <View style={styles.statBox}>
            <Text style={styles.label}>LIVES</Text>
            <Text style={[styles.value, { color: '#ef4444' }]}>❤️ {lives}</Text>
        </View>
        <View style={styles.statBox}>
            <Text style={styles.label}>WAVE</Text>
            <Text style={[styles.value, { color: '#06b6d4' }]}>{currentWave} / {totalWaves}</Text>
        </View>
        <View style={styles.statBox}>
            <Text style={styles.label}>FUNDS</Text>
            <Text style={[styles.value, { color: '#fbbf24' }]}>💰 {inGameMoney}</Text>
        </View>
    </View>
);


};

const styles = StyleSheet.create({
container: { flexDirection: 'row', justifyContent: 'space-between', padding: 10, backgroundColor: '#0f172a', borderBottomWidth: 1, borderColor: '#1e293b' },
statBox: { alignItems: 'center' },
label: { color: '#64748b', fontSize: 10, fontWeight: 'bold', letterSpacing: 1 },
value: { fontSize: 16, fontWeight: '900', marginTop: 2 }
});