import React from 'react';
import { View, StyleSheet, Dimensions } from 'react-native';
import { MinionSprite } from './MinionSprite';
import { MinionData } from '../../types';

const SCREEN_WIDTH = Dimensions.get('window').width;

export const ActiveMinions = ({ minions, gridWidth }: { minions: MinionData[], gridWidth: number }) => {
const CELL_SIZE = SCREEN_WIDTH / gridWidth;

return (
    <View style={StyleSheet.absoluteFill} pointerEvents="none">
        {minions.map(minion => (
            <View 
                key={minion.id} 
                style={{
                    position: 'absolute',
                    left: minion.x * CELL_SIZE,
                    top: minion.y * CELL_SIZE,
                    width: CELL_SIZE,
                    height: CELL_SIZE,
                    justifyContent: 'center',
                    alignItems: 'center',
                }}
            >
                <MinionSprite type={minion.type} size={CELL_SIZE * 0.8} />
            </View>
        ))}
    </View>
);


};