import { useEffect, useRef } from 'react';
import { Animated, Text, View } from 'react-native';
import LiquidGlass from './LiquidGlass';

interface ToastProps {
    visible: boolean;
    message: string;
    type?: 'success' | 'info';
    onHide: () => void;
}

const CustomToast = ({ visible, message, type = 'success', onHide }: ToastProps) => {
    const translateY = useRef(new Animated.Value(-100)).current;
    const opacity = useRef(new Animated.Value(0)).current;

    useEffect(() => {
        if (visible) {
            Animated.parallel([
                Animated.spring(translateY, {
                    toValue: 0,
                    useNativeDriver: true,
                    tension: 50,
                    friction: 7,
                }),
                Animated.timing(opacity, {
                    toValue: 1,
                    duration: 300,
                    useNativeDriver: true,
                }),
            ]).start();

            const timer = setTimeout(() => {
                Animated.parallel([
                    Animated.timing(translateY, {
                        toValue: -100,
                        duration: 300,
                        useNativeDriver: true,
                    }),
                    Animated.timing(opacity, {
                        toValue: 0,
                        duration: 300,
                        useNativeDriver: true,
                    }),
                ]).start(() => onHide());
            }, 2500);

            return () => clearTimeout(timer);
        }
    }, [visible]);

    if (!visible) return null;

    return (
        <Animated.View
            style={{
                position: 'absolute',
                top: 60,
                left: 20,
                right: 20,
                zIndex: 9999,
                transform: [{ translateY }],
                opacity,
            }}
        >
            <LiquidGlass style={{ borderRadius: 16 }}>
                <View
                    className={`p-4 rounded-2xl ${type === 'success' ? 'bg-green-500/20' : 'bg-blue-500/20'
                        }`}
                >
                    <Text className="text-white font-bold text-base mb-1">
                        {type === 'success' ? '✓ Success!' : 'ℹ Info'}
                    </Text>
                    <Text className="text-white text-sm">{message}</Text>
                </View>
            </LiquidGlass>
        </Animated.View>
    );
};

export default CustomToast;
