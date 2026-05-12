import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import { useEngineStore } from '../../store/engineStore';
import { HeatTower, FrozenTower, ElectricTower, FireTower } from '../towers/TowerSprites';

export const BuildMenu = () => {
const { selectedCell, inGameMoney, buildTower } = useEngineStore();

if (!selectedCell) return null;

const handleBuild = (type: any, cost: number) => {
    const success = buildTower(selectedCell.x, selectedCell.y, type, cost);
    if (!success) Alert.alert("Insufficient Funds", "You need more 💰 to build this tower.");
};

return (
    <View style={styles.container}>
        <Text style={styles.title}>DEPLOY TOWER AT ({selectedCell.x}, {selectedCell.y})</Text>
        <View style={styles.menu}>
            <TouchableOpacity style={styles.btn} onPress={() => handleBuild('heat', 25)}>
                <HeatTower /><Text style={styles.cost}>25 💰</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.btn} onPress={() => handleBuild('frozen', 50)}>
                <FrozenTower /><Text style={styles.cost}>50 💰</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.btn} onPress={() => handleBuild('electric', 75)}>
                <ElectricTower /><Text style={styles.cost}>75 💰</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.btn} onPress={() => handleBuild('fire', 100)}>
                <FireTower /><Text style={styles.cost}>100 💰</Text>
            </TouchableOpacity>
        </View>
    </View>
);


};

const styles = StyleSheet.create({
container: { position: 'absolute', bottom: 0, left: 0, right: 0, backgroundColor: '#0f172a', padding: 20, borderTopWidth: 2, borderColor: '#06b6d4', borderTopLeftRadius: 15, borderTopRightRadius: 15 },
title: { color: '#94a3b8', textAlign: 'center', marginBottom: 15, fontWeight: 'bold', letterSpacing: 1 },
menu: { flexDirection: 'row', justifyContent: 'space-around' },
btn: { alignItems: 'center', backgroundColor: '#1e293b', padding: 10, borderRadius: 10, borderWidth: 1, borderColor: '#334155' },
cost: { color: '#fbbf24', marginTop: 5, fontWeight: 'bold' }
});