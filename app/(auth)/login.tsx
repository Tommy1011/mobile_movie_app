import { Ionicons } from '@expo/vector-icons';
import { BlurView } from 'expo-blur';
import { LinearGradient } from 'expo-linear-gradient';
import { Link, useRouter } from 'expo-router';
import { useState } from 'react';
import { ActivityIndicator, Alert, ScrollView, StatusBar, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import Animated, { FadeInDown, FadeInUp } from 'react-native-reanimated';
import { SafeAreaView } from 'react-native-safe-area-context';

import AuthBackground from '@/components/AuthBackground';
import { useAuth } from '@/context/AuthContext';

const Login = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [showPassword, setShowPassword] = useState(false);
    const [emailFocused, setEmailFocused] = useState(false);
    const [passwordFocused, setPasswordFocused] = useState(false);
    const { signIn } = useAuth();
    const router = useRouter();

    const handleLogin = async () => {
        if (!email || !password) {
            Alert.alert('Error', 'Please fill in all fields');
            return;
        }

        setIsSubmitting(true);
        try {
            await signIn(email, password);
        } catch (error: any) {
            Alert.alert('Error', error.message || 'Failed to sign in. Please check your credentials.');
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <View style={styles.container}>
            <StatusBar barStyle="light-content" backgroundColor="#000000" />
            <AuthBackground>
                <SafeAreaView style={styles.safeArea}>
                    <ScrollView 
                        showsVerticalScrollIndicator={false}
                        contentContainerStyle={styles.scrollContent}
                    >
                        {/* Logo and Header */}
                        <Animated.View 
                            entering={FadeInDown.delay(200).springify()}
                            style={styles.header}
                        >
                            <View style={styles.logoContainer}>
                                <LinearGradient
                                    colors={['#E50914', '#B20710']}
                                    style={styles.logoGradient}
                                    start={{ x: 0, y: 0 }}
                                    end={{ x: 1, y: 1 }}
                                >
                                    <Ionicons name="film" size={48} color="#FFFFFF" />
                                </LinearGradient>
                            </View>
                            <Text style={styles.welcomeTitle}>Welcome Back</Text>
                            <Text style={styles.welcomeSubtitle}>
                                Sign in to continue your cinematic journey
                            </Text>
                        </Animated.View>

                        {/* Login Form */}
                        <Animated.View entering={FadeInUp.delay(300).springify()}>
                            <BlurView intensity={80} tint="dark" style={styles.formContainer}>
                                <View style={styles.formContent}>
                                    {/* Email Input */}
                                    <Animated.View entering={FadeInUp.delay(400).springify()}>
                                        <Text style={styles.label}>Email Address</Text>
                                        <View style={[
                                            styles.inputContainer,
                                            emailFocused && styles.inputContainerFocused
                                        ]}>
                                            <Ionicons 
                                                name="mail-outline" 
                                                size={20} 
                                                color={emailFocused ? '#E50914' : '#808080'} 
                                                style={styles.inputIcon}
                                            />
                                            <TextInput
                                                style={styles.input}
                                                value={email}
                                                placeholder="Enter your email"
                                                placeholderTextColor="#666"
                                                onChangeText={setEmail}
                                                keyboardType="email-address"
                                                autoCapitalize="none"
                                                onFocus={() => setEmailFocused(true)}
                                                onBlur={() => setEmailFocused(false)}
                                            />
                                        </View>
                                    </Animated.View>

                                    {/* Password Input */}
                                    <Animated.View entering={FadeInUp.delay(500).springify()}>
                                        <Text style={styles.label}>Password</Text>
                                        <View style={[
                                            styles.inputContainer,
                                            passwordFocused && styles.inputContainerFocused
                                        ]}>
                                            <Ionicons 
                                                name="lock-closed-outline" 
                                                size={20} 
                                                color={passwordFocused ? '#E50914' : '#808080'} 
                                                style={styles.inputIcon}
                                            />
                                            <TextInput
                                                style={styles.input}
                                                value={password}
                                                placeholder="Enter your password"
                                                placeholderTextColor="#666"
                                                onChangeText={setPassword}
                                                secureTextEntry={!showPassword}
                                                onFocus={() => setPasswordFocused(true)}
                                                onBlur={() => setPasswordFocused(false)}
                                            />
                                            <TouchableOpacity
                                                onPress={() => setShowPassword(!showPassword)}
                                                style={styles.eyeIcon}
                                                activeOpacity={0.7}
                                            >
                                                <Ionicons 
                                                    name={showPassword ? 'eye-outline' : 'eye-off-outline'} 
                                                    size={20} 
                                                    color="#808080" 
                                                />
                                            </TouchableOpacity>
                                        </View>
                                    </Animated.View>

                                    {/* Login Button */}
                                    <Animated.View entering={FadeInUp.delay(600).springify()}>
                                        <TouchableOpacity
                                            onPress={handleLogin}
                                            activeOpacity={0.8}
                                            disabled={isSubmitting}
                                            style={styles.loginButton}
                                        >
                                            <LinearGradient
                                                colors={['#E50914', '#B20710']}
                                                start={{ x: 0, y: 0 }}
                                                end={{ x: 1, y: 0 }}
                                                style={styles.loginButtonGradient}
                                            >
                                                {isSubmitting ? (
                                                    <ActivityIndicator color="#FFFFFF" size="small" />
                                                ) : (
                                                    <>
                                                        <Text style={styles.loginButtonText}>Sign In</Text>
                                                        <Ionicons name="arrow-forward" size={20} color="#FFFFFF" style={{ marginLeft: 8 }} />
                                                    </>
                                                )}
                                            </LinearGradient>
                                        </TouchableOpacity>
                                    </Animated.View>
                                </View>
                            </BlurView>
                        </Animated.View>

                        {/* Sign Up Link */}
                        <Animated.View 
                            entering={FadeInUp.delay(700).springify()}
                            style={styles.signUpContainer}
                        >
                            <Text style={styles.signUpText}>
                                Don't have an account?{' '}
                            </Text>
                            <Link href="/(auth)/sign-up" asChild>
                                <TouchableOpacity activeOpacity={0.7}>
                                    <Text style={styles.signUpLink}>Sign Up</Text>
                                </TouchableOpacity>
                            </Link>
                        </Animated.View>
                    </ScrollView>
                </SafeAreaView>
            </AuthBackground>
        </View>
    );
};

export default Login;

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#000000',
    },
    safeArea: {
        flex: 1,
    },
    scrollContent: {
        flexGrow: 1,
        justifyContent: 'center',
        paddingHorizontal: 24,
        paddingVertical: 40,
    },
    header: {
        alignItems: 'center',
        marginBottom: 40,
    },
    logoContainer: {
        marginBottom: 24,
        shadowColor: '#E50914',
        shadowOffset: { width: 0, height: 8 },
        shadowOpacity: 0.4,
        shadowRadius: 16,
        elevation: 10,
    },
    logoGradient: {
        width: 100,
        height: 100,
        borderRadius: 50,
        alignItems: 'center',
        justifyContent: 'center',
    },
    welcomeTitle: {
        fontSize: 36,
        fontWeight: '800',
        color: '#FFFFFF',
        textAlign: 'center',
        marginBottom: 12,
        letterSpacing: 0.5,
    },
    welcomeSubtitle: {
        fontSize: 16,
        fontWeight: '400',
        color: '#B3B3B3',
        textAlign: 'center',
        lineHeight: 24,
    },
    formContainer: {
        borderRadius: 24,
        overflow: 'hidden',
        borderWidth: 1,
        borderColor: 'rgba(255, 255, 255, 0.1)',
        marginBottom: 24,
    },
    formContent: {
        padding: 24,
    },
    label: {
        fontSize: 14,
        fontWeight: '600',
        color: '#FFFFFF',
        marginBottom: 12,
        marginLeft: 4,
    },
    inputContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: 'rgba(0, 0, 0, 0.4)',
        borderRadius: 16,
        borderWidth: 1.5,
        borderColor: 'rgba(255, 255, 255, 0.1)',
        paddingHorizontal: 16,
        height: 56,
        marginBottom: 20,
    },
    inputContainerFocused: {
        borderColor: '#E50914',
        backgroundColor: 'rgba(229, 9, 20, 0.1)',
    },
    inputIcon: {
        marginRight: 12,
    },
    input: {
        flex: 1,
        fontSize: 16,
        fontWeight: '500',
        color: '#FFFFFF',
        paddingVertical: 0,
    },
    eyeIcon: {
        padding: 4,
    },
    loginButton: {
        borderRadius: 16,
        overflow: 'hidden',
        marginTop: 8,
        shadowColor: '#E50914',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.4,
        shadowRadius: 12,
        elevation: 8,
    },
    loginButtonGradient: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        paddingVertical: 18,
        paddingHorizontal: 32,
    },
    loginButtonText: {
        color: '#FFFFFF',
        fontSize: 18,
        fontWeight: '700',
        letterSpacing: 0.5,
    },
    signUpContainer: {
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        marginTop: 24,
    },
    signUpText: {
        fontSize: 16,
        fontWeight: '400',
        color: '#B3B3B3',
    },
    signUpLink: {
        fontSize: 16,
        fontWeight: '700',
        color: '#E50914',
    },
});
