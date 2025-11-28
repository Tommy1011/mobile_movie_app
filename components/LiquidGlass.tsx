import { BlurView } from 'expo-blur';
import { LinearGradient } from 'expo-linear-gradient';
import React from 'react';
import { StyleProp, StyleSheet, View, ViewStyle } from 'react-native';

interface LiquidGlassProps {
    children: React.ReactNode;
    style?: StyleProp<ViewStyle>;
    intensity?: number;
    padding?: number;
}

const LiquidGlass: React.FC<LiquidGlassProps> = ({ children, style, intensity = 50, padding = 20 }) => {
    return (
        <View style={[{ borderRadius: 20, overflow: 'hidden' }, style]}>
            <BlurView
                intensity={intensity}
                tint="dark"
                style={StyleSheet.absoluteFill}
            />
            <LinearGradient
                colors={['rgba(255, 255, 255, 0.1)', 'rgba(255, 255, 255, 0.05)']}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={[
                    StyleSheet.absoluteFill,
                    {
                        borderWidth: 1,
                        borderColor: 'rgba(255, 255, 255, 0.2)',
                        borderRadius: 20,
                    }
                ]}
            />
            <View style={{ padding: padding }}>
                {children}
            </View>
        </View>
    );
};

export default LiquidGlass;
