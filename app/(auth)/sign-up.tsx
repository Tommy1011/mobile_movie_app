import { Link, useRouter } from 'expo-router';
import { useState } from 'react';
import { ActivityIndicator, Alert, Image, Text, TextInput, TouchableOpacity, View } from 'react-native';

import AuthBackground from '@/components/AuthBackground';
import LiquidGlass from '@/components/LiquidGlass';
import { useAuth } from '@/context/AuthContext';

const SignUp = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);
    const { signUp } = useAuth();
    const router = useRouter();

    const handleSignUp = async () => {
        if (!email || !password) {
            Alert.alert('Error', 'Please fill in all fields');
            return;
        }

        setIsSubmitting(true);
        try {
            await signUp(email, password);
        } catch (error: any) {
            Alert.alert('Error', error.message);
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <AuthBackground>
            <View className="items-center mb-10">
                <Image
                    source={require('@/assets/images/logo.png')}
                    className="w-[180px] h-[50px]"
                    resizeMode="contain"
                />
                <Text className="text-3xl text-white font-bold mt-5 font-psemibold tracking-wider text-center">
                    Create Account
                </Text>
                <Text className="text-gray-100 text-base font-pregular mt-2 text-center">
                    Join the community of movie lovers
                </Text>
            </View>

            <LiquidGlass style={{ borderRadius: 24, padding: 24, marginBottom: 20 }}>
                <View className="space-y-4">
                    <View>
                        <Text className="text-base text-gray-100 font-pmedium mb-2 ml-1">Email Address</Text>
                        <View className="w-full h-16 px-4 bg-black/40 rounded-2xl border border-white/10 focus:border-secondary items-center flex-row">
                            <TextInput
                                className="flex-1 text-white font-psemibold text-base"
                                value={email}
                                placeholder="Enter your email"
                                placeholderTextColor="#9CA3AF"
                                onChangeText={setEmail}
                                keyboardType="email-address"
                                autoCapitalize="none"
                            />
                        </View>
                    </View>

                    <View className="mt-4">
                        <Text className="text-base text-gray-100 font-pmedium mb-2 ml-1">Password</Text>
                        <View className="w-full h-16 px-4 bg-black/40 rounded-2xl border border-white/10 focus:border-secondary items-center flex-row">
                            <TextInput
                                className="flex-1 text-white font-psemibold text-base"
                                value={password}
                                placeholder="Create a password"
                                placeholderTextColor="#9CA3AF"
                                onChangeText={setPassword}
                                secureTextEntry
                            />
                        </View>
                    </View>

                    <TouchableOpacity
                        onPress={handleSignUp}
                        activeOpacity={0.7}
                        className={`bg-secondary rounded-xl min-h-[62px] justify-center items-center mt-8 shadow-lg shadow-secondary/50 ${isSubmitting ? 'opacity-50' : ''
                            }`}
                        disabled={isSubmitting}
                    >
                        {isSubmitting ? (
                            <ActivityIndicator color="#161622" size="small" />
                        ) : (
                            <Text className="text-primary font-bold text-lg">Sign Up</Text>
                        )}
                    </TouchableOpacity>
                </View>
            </LiquidGlass>

            <View className="justify-center pt-5 flex-row gap-2 items-center">
                <Text className="text-lg text-gray-100 font-pregular">
                    Already have an account?
                </Text>
                <Link href="/login" asChild>
                    <TouchableOpacity>
                        <Text className="text-lg font-bold text-secondary underline">
                            Log In
                        </Text>
                    </TouchableOpacity>
                </Link>
            </View>
        </AuthBackground>
    );
};

export default SignUp;
