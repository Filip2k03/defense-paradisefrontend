import React from 'react';
import { View, StyleSheet, Dimensions } from 'react-native';
import Svg, { Line } from 'react-native-svg';
import { ProjectileData } from '../../types';

const SCREEN_WIDTH = Dimensions.get('window').width;

export const ActiveProjectiles = ({ projectiles, gridWidth }: { projectiles: ProjectileData[], gridWidth: number }) => {
const CELL_SIZE = SCREEN_WIDTH / gridWidth;
const offset = CELL_SIZE / 2; // Center the beam

const getColor = (type: string) => {
    if (type === 'heat') return '#ef4444';
    if (type === 'frozen') return '#3b82f6';
    if (type === 'electric') return '#06b6d4';
    return '#f97316'; // fire
};

return (
    <View style={StyleSheet.absoluteFill} pointerEvents="none">
        <Svg height="100%" width="100%">
            {projectiles.map(p => (
                <Line
                    key={p.id}
                    x1={p.startX * CELL_SIZE + offset}
                    y1={p.startY * CELL_SIZE + offset}
                    x2={p.targetX * CELL_SIZE + offset}
                    y2={p.targetY * CELL_SIZE + offset}
                    stroke={getColor(p.type)}
                    strokeWidth="3"
                />
            ))}
        </Svg>
    </View>
);


};