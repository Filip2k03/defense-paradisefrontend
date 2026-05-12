import React from 'react';
import { View } from 'react-native';
import Svg, { Circle, Rect, Path, Polygon, G } from 'react-native-svg';

export type TowerType = 'heat' | 'frozen' | 'electric' | 'fire';

interface TowerSpriteProps {
  type: TowerType;
  size?: number;
}

export const TowerSprite: React.FC<TowerSpriteProps> = ({ type, size = 40 }) => {
  switch (type) {
    case 'heat':
      return <HeatTower size={size} />;
    case 'frozen':
      return <FrozenTower size={size} />;
    case 'electric':
      return <ElectricTower size={size} />;
    case 'fire':
      return <FireTower size={size} />;
    default:
      return <HeatTower size={size} />;
  }
};

// --- Tower Class: Heat (25 Defendercoins) ---
// Aesthetic: Industrial block with glowing neon red/orange core and circuit lines.
export const HeatTower: React.FC<{ size: number }> = ({ size }) => (
  <View style={{ width: size, height: size, alignItems: 'center', justifyContent: 'center' }}>
    <Svg width="100%" height="100%" viewBox="0 0 100 100">
      <Rect x="20" y="20" width="60" height="60" fill="#0f172a" stroke="#ef4444" strokeWidth="4" rx="8" />
      <Circle cx="50" cy="50" r="16" fill="#f97316" />
      <Path d="M20 50 L5 50 M95 50 L80 50 M50 20 L50 5 M50 95 L50 80" stroke="#ef4444" strokeWidth="3" />
      <Circle cx="50" cy="50" r="6" fill="#ffffff" />
    </Svg>
  </View>
);

// --- Tower Class: Frozen (50 Defendercoins) ---
// Aesthetic: Sharp geometric angles, icy cyan and deep blue nodes.
export const FrozenTower: React.FC<{ size: number }> = ({ size }) => (
  <View style={{ width: size, height: size, alignItems: 'center', justifyContent: 'center' }}>
    <Svg width="100%" height="100%" viewBox="0 0 100 100">
      <Polygon points="50,5 95,50 50,95 5,50" fill="#020617" stroke="#00f0ff" strokeWidth="4" />
      <Polygon points="50,25 75,50 50,75 25,50" fill="#0ea5e9" opacity="0.8" />
      <Circle cx="50" cy="50" r="8" fill="#ffffff" />
      <Path d="M25 25 L75 75 M25 75 L75 25" stroke="#00f0ff" strokeWidth="2" opacity="0.5" />
    </Svg>
  </View>
);

// --- Tower Class: Electric (75 Defendercoins) ---
// Aesthetic: Rotating dashed rings with jagged purple/yellow high-voltage arcs.
export const ElectricTower: React.FC<{ size: number }> = ({ size }) => (
  <View style={{ width: size, height: size, alignItems: 'center', justifyContent: 'center' }}>
    <Svg width="100%" height="100%" viewBox="0 0 100 100">
      <Circle cx="50" cy="50" r="42" fill="#171717" stroke="#eab308" strokeWidth="4" strokeDasharray="12, 6" />
      <Circle cx="50" cy="50" r="28" fill="none" stroke="#a855f7" strokeWidth="2" strokeDasharray="6, 4" />
      <Path d="M50 20 L40 50 L60 50 L50 80" stroke="#a855f7" strokeWidth="6" fill="none" strokeLinejoin="miter" />
      <Circle cx="50" cy="50" r="10" fill="#eab308" />
    </Svg>
  </View>
);

// --- Tower Class: Fire (100 Defendercoins) ---
// Aesthetic: Heavy reinforced base with an intense, overlapping dynamic flame core.
export const FireTower: React.FC<{ size: number }> = ({ size }) => (
  <View style={{ width: size, height: size, alignItems: 'center', justifyContent: 'center' }}>
    <Svg width="100%" height="100%" viewBox="0 0 100 100">
      <Polygon points="15,85 85,85 65,30 35,30" fill="#1c1917" stroke="#ff003c" strokeWidth="4" strokeLinejoin="round" />
      <Circle cx="50" cy="65" r="12" fill="#ff003c" />
      <Path d="M50 65 Q30 30 50 5 Q70 30 50 65" fill="#f97316" opacity="0.9" />
      <Path d="M50 65 Q40 40 50 20 Q60 40 50 65" fill="#fef08a" opacity="0.9" />
      <Rect x="30" y="85" width="40" height="10" fill="#ff003c" />
    </Svg>
  </View>
);