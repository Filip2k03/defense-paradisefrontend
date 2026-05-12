import React from 'react';
import { View, StyleSheet, TouchableOpacity, Dimensions } from 'react-native';
import { useEngineStore } from '../../store/engineStore';
import { HeatTower, FrozenTower, ElectricTower, FireTower } from '../towers/TowerSprites';

const SCREEN_WIDTH = Dimensions.get('window').width;

export const GridMap = ({ mapData }: { mapData: any }) => {
const { width, height } = mapData.grid;
const path = mapData.path;
const CELL_SIZE = SCREEN_WIDTH / width;

const { selectCell, placedTowers, selectedCell } = useEngineStore();

// Helper to check if a coordinate is a street (path)
const isPath = (x: number, y: number) => {
    return path.some((p: any) => p.x === x && p.y === y);
};

// Helper to check if a tower is already here
const getTowerAt = (x: number, y: number) => {
    return placedTowers.find(t => t.x === x && t.y === y);
};

const renderGrid = () => {
    let grid = [];
    for (let y = 0; y < height; y++) {
        let row = [];
        for (let x = 0; x < width; x++) {
            const isStreet = isPath(x, y);
            const tower = getTowerAt(x, y);
            const isSelected = selectedCell?.x === x && selectedCell?.y === y;

            row.push(
                <TouchableOpacity 
                    key={`${x}-${y}`} 
                    activeOpacity={0.8}
                    disabled={isStreet || !!tower} // Can't build on paths or existing towers
                    onPress={() => selectCell(x, y)}
                    style={[
                        styles.cell,
                        { width: CELL_SIZE, height: CELL_SIZE },
                        isStreet && styles.pathCell,
                        isSelected && styles.selectedCell
                    ]}
                >
                    {/* Render Tower if one exists here */}
                    {tower?.type === 'heat' && <HeatTower />}
                    {tower?.type === 'frozen' && <FrozenTower />}
                    {tower?.type === 'electric' && <ElectricTower />}
                    {tower?.type === 'fire' && <FireTower />}
                </TouchableOpacity>
            );
        }
        grid.push(<View key={`row-${y}`} style={styles.row}>{row}</View>);
    }
    return grid;
};

return <View style={styles.board}>{renderGrid()}</View>;


};

const styles = StyleSheet.create({
board: { backgroundColor: '#020617', borderWidth: 2, borderColor: '#1e293b', marginTop: 20 },
row: { flexDirection: 'row' },
cell: { borderWidth: 0.5, borderColor: '#0f172a', justifyContent: 'center', alignItems: 'center' },
pathCell: { backgroundColor: '#334155', borderColor: '#475569' }, // The Street
selectedCell: { backgroundColor: '#164e63', borderColor: '#06b6d4', borderWidth: 2 }
});