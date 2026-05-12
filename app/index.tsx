import React, { useState } from 'react';
import { 
    View, Text, TextInput, TouchableOpacity, StyleSheet, 
    Switch, Alert, ActivityIndicator, KeyboardAvoidingView, 
    Platform, ScrollView 
} from 'react-native';
import { useRouter } from 'expo-router';
import { api, setAuthToken } from '../src/services/api';
import { useAuthStore } from '../src/store/authStore';

export default function AuthScreen() {
    const [isLogin, setIsLogin] = useState(true);
    const [loading, setLoading] = useState(false);
    
    // Form States
    const [username, setUsername] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [agreedToTerms, setAgreedToTerms] = useState(false);
    
    const router = useRouter();
    const loginStore = useAuthStore(state => state.login);

    const handleSubmit = async () => {
        // Basic Validation
        if (!username || !password) {
            Alert.alert("Data Missing", "Please enter a username and password.");
            return;
        }

        setLoading(true);

        try {
            if (isLogin) {
                // --- LOGIN LOGIC ---
                const response = await api.post('users/login/', { username, password });
                const token = response.data.access;
                setAuthToken(token);
                loginStore(token, username);
                router.replace('/lobby');
            } else {
                // --- REGISTER LOGIC ---
                if (!email) {
                    Alert.alert("Error", "Email is required for registration.");
                    setLoading(false);
                    return;
                }
                if (!agreedToTerms) {
                    Alert.alert("Error", "You must agree to the Terms and Conditions.");
                    setLoading(false);
                    return;
                }
                if (password !== confirmPassword) {
                    Alert.alert("Error", "Passwords do not match.");
                    setLoading(false);
                    return;
                }

                await api.post('users/register/', {
                    username, 
                    email, 
                    password, 
                    confirm_password: confirmPassword, 
                    agreed_to_terms: agreedToTerms
                });
                
                Alert.alert("Success!", "Registration complete. Please log in.");
                setIsLogin(true); // Switch back to login view automatically
            }
        } catch (error: any) {
            // Smart Error Handling
            if (error.message === 'Network Error') {
                Alert.alert(
                    "Network Error", 
                    "Cannot connect to the Django backend.\n\nMake sure your Django server is running. If you are on an Android emulator, change BASE_URL in api.ts to 10.0.2.2"
                );
            } else {
                Alert.alert("Authentication Failed", error.response?.data?.detail || JSON.stringify(error.response?.data) || "An unknown error occurred.");
            }
        } finally {
            setLoading(false);
        }
    };

    return (
        <KeyboardAvoidingView 
            style={styles.container} 
            behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        >
            <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
                <Text style={styles.title}>DEFENSE PARADIS</Text>
                
                <View style={styles.card}>
                    <Text style={styles.modeTitle}>{isLogin ? 'SYSTEM LOGIN' : 'NEW USER REGISTRATION'}</Text>

                    <TextInput 
                        style={styles.input} 
                        placeholderTextColor="#64748b" 
                        placeholder="Username" 
                        value={username} 
                        onChangeText={setUsername} 
                        autoCapitalize="none" 
                    />
                    
                    {!isLogin && (
                        <TextInput 
                            style={styles.input} 
                            placeholderTextColor="#64748b" 
                            placeholder="Email" 
                            value={email} 
                            onChangeText={setEmail} 
                            autoCapitalize="none" 
                            keyboardType="email-address" 
                        />
                    )}
                    
                    <TextInput 
                        style={styles.input} 
                        placeholderTextColor="#64748b" 
                        placeholder="Password" 
                        value={password} 
                        onChangeText={setPassword} 
                        secureTextEntry 
                    />
                    
                    {!isLogin && (
                        <>
                            <TextInput 
                                style={styles.input} 
                                placeholderTextColor="#64748b" 
                                placeholder="Confirm Password" 
                                value={confirmPassword} 
                                onChangeText={setConfirmPassword} 
                                secureTextEntry 
                            />
                            <View style={styles.termsContainer}>
                                <Switch 
                                    value={agreedToTerms} 
                                    onValueChange={setAgreedToTerms} 
                                    trackColor={{ false: "#334155", true: "#06b6d4" }} 
                                />
                                <Text style={styles.termsText}>I agree to the Terms & Conditions</Text>
                            </View>
                        </>
                    )}

                    <TouchableOpacity 
                        style={[styles.button, loading && styles.buttonDisabled]} 
                        onPress={handleSubmit}
                        disabled={loading}
                    >
                        {loading ? (
                            <ActivityIndicator color="#020617" />
                        ) : (
                            <Text style={styles.buttonText}>{isLogin ? 'ACCESS MAINFRAME' : 'REGISTER CORE'}</Text>
                        )}
                    </TouchableOpacity>

                    <TouchableOpacity 
                        style={styles.switchButton} 
                        onPress={() => {
                            setIsLogin(!isLogin);
                            // Clear passwords when switching modes
                            setPassword('');
                            setConfirmPassword('');
                        }}
                    >
                        <Text style={styles.switchText}>
                            {isLogin ? "No account? Tap here to Register." : "Already registered? Tap here to Login."}
                        </Text>
                    </TouchableOpacity>
                </View>
            </ScrollView>
        </KeyboardAvoidingView>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#020617' },
    scrollContent: { flexGrow: 1, justifyContent: 'center', alignItems: 'center', padding: 20 },
    title: { fontSize: 32, fontWeight: '900', color: '#06b6d4', marginBottom: 40, letterSpacing: 2, textShadowColor: '#06b6d4', textShadowRadius: 10, textAlign: 'center' },
    card: { width: '100%', maxWidth: 400, backgroundColor: '#0f172a', padding: 25, borderRadius: 15, borderWidth: 1, borderColor: '#1e293b' },
    modeTitle: { color: '#e2e8f0', fontSize: 18, fontWeight: 'bold', marginBottom: 20, textAlign: 'center', letterSpacing: 1 },
    input: { backgroundColor: '#1e293b', color: '#fff', padding: 15, borderRadius: 10, marginBottom: 15, fontSize: 16, borderWidth: 1, borderColor: '#334155' },
    button: { backgroundColor: '#06b6d4', padding: 15, borderRadius: 10, alignItems: 'center', marginTop: 10, shadowColor: '#06b6d4', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.3, shadowRadius: 5 },
    buttonDisabled: { backgroundColor: '#3b82f6', opacity: 0.7 },
    buttonText: { color: '#020617', fontWeight: '900', fontSize: 16, letterSpacing: 1 },
    switchButton: { marginTop: 25, paddingVertical: 10 },
    switchText: { color: '#94a3b8', textAlign: 'center', fontSize: 14, textDecorationLine: 'underline' },
    termsContainer: { flexDirection: 'row', alignItems: 'center', marginBottom: 15, paddingHorizontal: 5 },
    termsText: { color: '#94a3b8', marginLeft: 10, flexShrink: 1 }
});