import { MovieSwiper } from '@/components/MovieSwiper';
import { fetchTrendingMovies } from '@/services/api';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { LinearGradient } from 'expo-linear-gradient';
import { useEffect, useState } from 'react';
import { ActivityIndicator, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const MatcherScreen = () => {
    const [movies, setMovies] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        loadMovies();
    }, []);

    const loadMovies = async () => {
        try {
            setLoading(true);
            const data = await fetchTrendingMovies();
            // Filter out movies without posters
            const validMovies = data.filter((m: any) => m.poster_path);
            setMovies(validMovies);
        } catch (error) {
            console.error('Error loading movies:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleSwipeRight = async (movie: any) => {
        console.log('Liked:', movie.title);
        try {
            const existingMatches = await AsyncStorage.getItem('movie_matches');
            const matches = existingMatches ? JSON.parse(existingMatches) : [];

            // Avoid duplicates
            if (!matches.find((m: any) => m.id === movie.id)) {
                const newMatches = [...matches, movie];
                await AsyncStorage.setItem('movie_matches', JSON.stringify(newMatches));
            }
        } catch (error) {
            console.error('Error saving match:', error);
        }
    };

    const handleSwipeLeft = (movie: any) => {
        console.log('Passed:', movie.title);
    };

    return (
        <View style={styles.container}>
            <LinearGradient
                colors={['#161622', '#000000']}
                style={{ position: 'absolute', width: '100%', height: '100%' }}
            />
            <SafeAreaView style={styles.safeArea}>
                <View style={styles.header}>
                    <Text style={styles.headerTitle}>Movie Matcher</Text>
                    <Text style={styles.headerSubtitle}>Swipe right to like, left to pass</Text>
                </View>

                {loading ? (
                    <View style={styles.centerContainer}>
                        <ActivityIndicator size="large" color="#FF9C01" />
                    </View>
                ) : (
                    <View style={styles.swiperContainer}>
                        <MovieSwiper
                            movies={movies}
                            onSwipeRight={handleSwipeRight}
                            onSwipeLeft={handleSwipeLeft}
                        />
                    </View>
                )}
            </SafeAreaView>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#161622',
    },
    safeArea: {
        flex: 1,
    },
    centerContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#161622',
    },
    header: {
        padding: 20,
        alignItems: 'center',
    },
    headerTitle: {
        fontSize: 24,
        fontWeight: 'bold',
        color: 'white',
    },
    headerSubtitle: {
        fontSize: 14,
        color: '#ccc',
        marginTop: 5,
    },
    swiperContainer: {
        flex: 1,
        justifyContent: 'center',
    },
});

export default MatcherScreen;
