import { icons } from '@/constants/icons';
import { Badge } from '@/services/badgeService';
import { BlurView } from 'expo-blur';
import * as Haptics from 'expo-haptics';
import { LinearGradient } from 'expo-linear-gradient';
import React, { useEffect } from 'react';
import { Image, Modal, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import Animated, { FadeIn, ZoomIn, ZoomOut } from 'react-native-reanimated';

interface BadgeModalProps {
    visible: boolean;
    badge: Badge | null;
    onClose: () => void;
}

export default function BadgeModal({ visible, badge, onClose }: BadgeModalProps) {
    useEffect(() => {
        if (visible) {
            Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
        }
    }, [visible]);

    if (!badge) return null;

    return (
        <Modal visible={visible} transparent animationType="none">
            <View style={styles.container}>
                <Animated.View
                    entering={FadeIn}
                    style={StyleSheet.absoluteFill}
                >
                    <BlurView intensity={30} tint="dark" style={StyleSheet.absoluteFill} />
                </Animated.View>

                <Animated.View
                    entering={ZoomIn.springify()}
                    exiting={ZoomOut}
                    style={styles.content}
                >
                    <LinearGradient
                        colors={['#161622', '#1e1e2d']}
                        style={styles.card}
                    >
                        <View className="items-center">
                            <Text className="text-secondary font-bold text-lg mb-2">BADGE UNLOCKED!</Text>

                            <View className="w-24 h-24 bg-white/10 rounded-full justify-center items-center mb-4 border-2 border-secondary">
                                <Image
                                    source={icons[badge.icon as keyof typeof icons] || icons.star}
                                    className="w-12 h-12"
                                    resizeMode="contain"
                                    style={{ tintColor: '#FF9C01' }}
                                />
                            </View>

                            <Text className="text-white text-2xl font-bold mb-2">{badge.name}</Text>
                            <Text className="text-gray-400 text-center mb-6">{badge.description}</Text>

                            <TouchableOpacity
                                onPress={onClose}
                                className="bg-secondary px-8 py-3 rounded-xl"
                            >
                                <Text className="text-primary font-bold">AWESOME!</Text>
                            </TouchableOpacity>
                        </View>
                    </LinearGradient>
                </Animated.View>
            </View>
        </Modal>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        padding: 20,
    },
    content: {
        width: '100%',
        maxWidth: 340,
    },
    card: {
        borderRadius: 24,
        padding: 30,
        borderWidth: 1,
        borderColor: 'rgba(255, 156, 1, 0.3)',
    }
});
