import { Image } from 'expo-image';
import React from 'react';
import { ImageStyle, StyleSheet, View, ViewStyle } from 'react-native';
import Animated, {
    interpolate,
    SensorType,
    useAnimatedSensor,
    useAnimatedStyle,
    withSpring
} from 'react-native-reanimated';

interface ParallaxPosterProps {
    source: { uri: string };
    style?: ImageStyle;
    containerStyle?: ViewStyle;
    sensitivity?: number;
}

export const ParallaxPoster: React.FC<ParallaxPosterProps> = ({
    source,
    style,
    containerStyle,
    sensitivity = 1.5,
}) => {
    // Use the gyroscope sensor
    const sensor = useAnimatedSensor(SensorType.GYROSCOPE);

    const animatedStyle = useAnimatedStyle(() => {
        const { x, y } = sensor.sensor.value;

        // Calculate rotation based on gyroscope data
        // We limit the rotation to avoid extreme angles
        const rotateX = interpolate(x, [-10, 10], [10, -10], 'clamp');
        const rotateY = interpolate(y, [-10, 10], [-10, 10], 'clamp');

        return {
            transform: [
                { perspective: 1000 },
                { rotateX: `${rotateX * sensitivity}deg` },
                { rotateY: `${rotateY * sensitivity}deg` },
                { scale: 1.05 }, // Slight scale up to avoid edges showing during rotation
            ],
        };
    });

    return (
        <View style={[styles.container, containerStyle]}>
            <Animated.View style={[styles.animatedContainer, animatedStyle]}>
                <Image
                    source={source}
                    style={[styles.image, style]}
                    contentFit="cover"
                    transition={200}
                />
                {/* Shine effect overlay */}
                <Animated.View style={[styles.shine, useAnimatedStyle(() => {
                    const { x, y } = sensor.sensor.value;
                    return {
                        opacity: interpolate(Math.abs(x) + Math.abs(y), [0, 5], [0, 0.3], 'clamp'),
                        transform: [
                            { translateX: withSpring(y * 10) },
                            { translateY: withSpring(x * 10) }
                        ]
                    };
                })]} />
            </Animated.View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        overflow: 'hidden',
        borderRadius: 12,
    },
    animatedContainer: {
        width: '100%',
        height: '100%',
    },
    image: {
        width: '100%',
        height: '100%',
        borderRadius: 12,
    },
    shine: {
        ...StyleSheet.absoluteFillObject,
        backgroundColor: 'rgba(255, 255, 255, 0.1)',
        zIndex: 10,
    },
});
