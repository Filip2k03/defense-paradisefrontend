import React from 'react';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { View, StyleSheet } from 'react-native';

export default function RootLayout() {
    return (
        <View style={styles.container}>
            <StatusBar style="light" />
            <Stack 
                screenOptions={{ 
                    headerStyle: { backgroundColor: '#0f172a' },
                    headerTintColor: '#06b6d4',
                    headerTitleStyle: { fontWeight: 'bold' },
                    contentStyle: { backgroundColor: '#020617' } 
                }}
            >
                <Stack.Screen name="index" options={{ headerShown: false }} />
                <Stack.Screen name="lobby" options={{ title: 'Defense Paradis - Lobby', headerBackVisible: false }} />
                {/* Changed from "game/[levelId]" to just "game" */}
                <Stack.Screen name="game" options={{ headerShown: false }} />
            </Stack>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#020617',
    },
});