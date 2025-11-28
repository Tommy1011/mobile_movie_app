import { fetchMoviesByGenre } from '@/services/api';
import Slider from '@react-native-community/slider';
import { BlurView } from 'expo-blur';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { ActivityIndicator, Image, Modal, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import Animated, { FadeIn, SlideInDown, SlideOutDown } from 'react-native-reanimated';

interface MoodMatcherProps {
    visible: boolean;
    onClose: () => void;
}

const MOODS = [
    { id: 'adrenaline', label: 'Adrenaline', minLabel: 'Chill', maxLabel: 'Extreme', genres: '28,12,53' }, // Action, Adventure, Thriller
    { id: 'tears', label: 'Tears', minLabel: 'Dry Eyes', maxLabel: 'Waterfall', genres: '18,10749' }, // Drama, Romance
    { id: 'mind', label: 'Mind-Bending', minLabel: 'Simple', maxLabel: 'Inception', genres: '878,9648' }, // Sci-Fi, Mystery
    { id: 'laughs', label: 'Laughs', minLabel: 'Serious', maxLabel: 'ROFL', genres: '35,10751' }, // Comedy, Family
    { id: 'dark', label: 'Dark & Gritty', minLabel: 'Light', maxLabel: 'Pitch Black', genres: '80,27' }, // Crime, Horror
];

export default function MoodMatcher({ visible, onClose }: MoodMatcherProps) {
    const router = useRouter();
    const [moodValues, setMoodValues] = useState({
        adrenaline: 0.5,
        tears: 0.2,
        mind: 0.5,
        laughs: 0.5,
        dark: 0.2,
    });
    const [isScanning, setIsScanning] = useState(false);
    const [results, setResults] = useState<any[]>([]);

    const handleScan = async () => {
        setIsScanning(true);
        setResults([]);

        // Determine dominant mood
        let dominantMood = null;
        let maxVal = 0;

        Object.entries(moodValues).forEach(([key, value]) => {
            if (value > maxVal && value > 0.6) { // Threshold for "active" mood
                maxVal = value;
                dominantMood = MOODS.find(m => m.id === key);
            }
        });

        try {
            let movies = [];
            if (dominantMood) {
                movies = await fetchMoviesByGenre(dominantMood.genres);
            } else {
                // Fallback mixed bag if no strong preference
                movies = await fetchMoviesByGenre('28,18,878');
            }
            setResults(movies.slice(0, 5));
        } catch (error) {
            console.error("Mood scan failed", error);
        } finally {
            setIsScanning(false);
        }
    };

    return (
        <Modal visible={visible} transparent animationType="none">
            <View style={styles.container}>
                <Animated.View
                    entering={FadeIn}
                    style={StyleSheet.absoluteFill}
                >
                    <TouchableOpacity style={StyleSheet.absoluteFill} onPress={onClose} activeOpacity={1}>
                        <BlurView intensity={20} tint="dark" style={StyleSheet.absoluteFill} />
                    </TouchableOpacity>
                </Animated.View>

                <Animated.View
                    entering={SlideInDown.springify().damping(15)}
                    exiting={SlideOutDown}
                    style={styles.content}
                >
                    <LinearGradient
                        colors={['#161622', '#0d0d15']}
                        style={styles.modalGradient}
                    >
                        <View className="flex-row justify-between items-center mb-6">
                            <Text className="text-white text-2xl font-bold">AI Mood Matcher</Text>
                            <TouchableOpacity onPress={onClose}>
                                <Text className="text-gray-400 text-lg">✕</Text>
                            </TouchableOpacity>
                        </View>

                        {!results.length && !isScanning && (
                            <View>
                                <Text className="text-gray-400 mb-8">Adjust the sliders to define your current vibe.</Text>

                                {MOODS.map((mood) => (
                                    <View key={mood.id} className="mb-6">
                                        <View className="flex-row justify-between mb-2">
                                            <Text className="text-secondary font-semibold">{mood.label}</Text>
                                            <Text className="text-gray-400 text-xs">
                                                {Math.round(moodValues[mood.id as keyof typeof moodValues] * 100)}%
                                            </Text>
                                        </View>
                                        <Slider
                                            style={{ width: '100%', height: 40 }}
                                            minimumValue={0}
                                            maximumValue={1}
                                            value={moodValues[mood.id as keyof typeof moodValues]}
                                            onValueChange={(val) => setMoodValues(prev => ({ ...prev, [mood.id]: val }))}
                                            minimumTrackTintColor="#FF9C01"
                                            maximumTrackTintColor="#333"
                                            thumbTintColor="#FF9C01"
                                        />
                                        <View className="flex-row justify-between">
                                            <Text className="text-gray-600 text-xs">{mood.minLabel}</Text>
                                            <Text className="text-gray-600 text-xs">{mood.maxLabel}</Text>
                                        </View>
                                    </View>
                                ))}

                                <TouchableOpacity
                                    onPress={handleScan}
                                    className="mt-4"
                                    activeOpacity={0.8}
                                >
                                    <LinearGradient
                                        colors={['#FF9C01', '#FF8E01']}
                                        start={{ x: 0, y: 0 }}
                                        end={{ x: 1, y: 0 }}
                                        className="w-full py-4 rounded-xl items-center shadow-lg shadow-secondary/50"
                                    >
                                        <Text className="text-primary font-bold text-lg">SCAN VIBE</Text>
                                    </LinearGradient>
                                </TouchableOpacity>
                            </View>
                        )}

                        {isScanning && (
                            <View className="items-center justify-center py-20">
                                <ActivityIndicator size="large" color="#FF9C01" />
                                <Text className="text-white mt-4 font-semibold tracking-widest">ANALYZING BIOMETRICS...</Text>
                                <Text className="text-gray-500 text-xs mt-2">(Checking TMDB Database)</Text>
                            </View>
                        )}

                        {results.length > 0 && (
                            <View>
                                <Text className="text-white text-lg font-bold mb-4">Perfect Matches Found</Text>
                                <ScrollView horizontal showsHorizontalScrollIndicator={false}>
                                    {results.map((movie) => (
                                        <TouchableOpacity
                                            key={movie.id}
                                            className="mr-4 w-32"
                                            onPress={() => {
                                                onClose();
                                                router.push(`/movies/${movie.id}`);
                                            }}
                                        >
                                            <Image
                                                source={{ uri: `https://image.tmdb.org/t/p/w500${movie.poster_path}` }}
                                                className="w-32 h-48 rounded-xl mb-2"
                                                resizeMode="cover"
                                            />
                                            <Text className="text-white font-semibold" numberOfLines={1}>{movie.title}</Text>
                                            <Text className="text-secondary text-xs">{Math.round(movie.vote_average * 10)}% Match</Text>
                                        </TouchableOpacity>
                                    ))}
                                </ScrollView>
                                <TouchableOpacity
                                    onPress={() => setResults([])}
                                    className="mt-8 items-center"
                                >
                                    <Text className="text-gray-400">Scan Again</Text>
                                </TouchableOpacity>
                            </View>
                        )}

                    </LinearGradient>
                </Animated.View>
            </View>
        </Modal>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'flex-end',
    },
    content: {
        width: '100%',
        borderTopLeftRadius: 30,
        borderTopRightRadius: 30,
        overflow: 'hidden',
    },
    modalGradient: {
        padding: 24,
        paddingBottom: 40,
        minHeight: 500,
    }
});
