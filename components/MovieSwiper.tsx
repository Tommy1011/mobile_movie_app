import * as Haptics from 'expo-haptics';
import { Image } from 'expo-image';
import { LinearGradient } from 'expo-linear-gradient';
import React, { useState } from 'react';
import { Dimensions, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

const SCREEN_WIDTH = Dimensions.get('window').width;
const SCREEN_HEIGHT = Dimensions.get('window').height;

interface Movie {
    id: number;
    poster_path: string;
    title: string;
    vote_average: number;
    release_date: string;
    overview: string;
}

interface MovieSwiperProps {
    movies: Movie[];
    onSwipeRight: (movie: Movie) => void;
    onSwipeLeft: (movie: Movie) => void;
}

export const MovieSwiper: React.FC<MovieSwiperProps> = ({ movies, onSwipeRight, onSwipeLeft }) => {
    const [currentIndex, setCurrentIndex] = useState(0);

    const handleLike = () => {
        if (currentIndex >= movies.length) return;

        const movie = movies[currentIndex];
        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
        onSwipeRight(movie);
        setCurrentIndex(prev => prev + 1);
    };

    const handlePass = () => {
        if (currentIndex >= movies.length) return;

        const movie = movies[currentIndex];
        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
        onSwipeLeft(movie);
        setCurrentIndex(prev => prev + 1);
    };

    if (currentIndex >= movies.length) {
        return (
            <View style={styles.emptyContainer}>
                <Text style={styles.emptyText}>No more movies!</Text>
                <Text style={styles.emptySubtext}>Check back later for more recommendations</Text>
            </View>
        );
    }

    const movie = movies[currentIndex];
    const nextMovie = currentIndex + 1 < movies.length ? movies[currentIndex + 1] : null;

    return (
        <View style={styles.container}>
            <View style={styles.cardContainer}>
                {/* Next card (background) */}
                {nextMovie && (
                    <View style={[styles.card, styles.backCard]}>
                        <Image
                            source={{ uri: `https://image.tmdb.org/t/p/w500${nextMovie.poster_path}` }}
                            style={styles.image}
                            contentFit="cover"
                        />
                    </View>
                )}

                {/* Current card */}
                <View style={styles.card}>
                    <Image
                        source={{ uri: `https://image.tmdb.org/t/p/w500${movie.poster_path}` }}
                        style={styles.image}
                        contentFit="cover"
                    />
                    <LinearGradient
                        colors={['transparent', 'rgba(0,0,0,0.9)']}
                        style={styles.gradient}
                    >
                        <Text style={styles.title}>{movie.title}</Text>
                        <Text style={styles.subtitle}>
                            {movie.release_date?.split('-')[0]} • ⭐ {movie.vote_average.toFixed(1)}
                        </Text>
                        <Text style={styles.overview} numberOfLines={3}>
                            {movie.overview}
                        </Text>
                    </LinearGradient>
                </View>
            </View>

            {/* Action Buttons - Below the card */}
            <View style={styles.buttonsContainer}>
                <TouchableOpacity
                    style={[styles.button, styles.passButton]}
                    onPress={handlePass}
                    activeOpacity={0.7}
                >
                    <Text style={styles.buttonText}>✕</Text>
                </TouchableOpacity>

                <TouchableOpacity
                    style={[styles.button, styles.likeButton]}
                    onPress={handleLike}
                    activeOpacity={0.7}
                >
                    <Text style={styles.buttonText}>♥</Text>
                </TouchableOpacity>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        paddingBottom: 20,
    },
    cardContainer: {
        width: SCREEN_WIDTH * 0.9,
        height: SCREEN_HEIGHT * 0.6,
        marginBottom: 30,
        alignItems: 'center',
        justifyContent: 'center',
    },
    card: {
        width: SCREEN_WIDTH * 0.9,
        height: SCREEN_HEIGHT * 0.6,
        borderRadius: 20,
        backgroundColor: '#1e1e1e',
        position: 'absolute',
        shadowColor: '#000',
        shadowOffset: {
            width: 0,
            height: 5,
        },
        shadowOpacity: 0.36,
        shadowRadius: 6.68,
        elevation: 11,
        overflow: 'hidden',
    },
    backCard: {
        transform: [{ scale: 0.95 }, { translateY: 10 }],
        opacity: 0.5,
        zIndex: -1,
    },
    image: {
        width: '100%',
        height: '100%',
    },
    gradient: {
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        height: 200,
        padding: 20,
        justifyContent: 'flex-end',
    },
    title: {
        fontSize: 28,
        fontWeight: 'bold',
        color: 'white',
        marginBottom: 5,
    },
    subtitle: {
        fontSize: 16,
        color: '#ddd',
        marginBottom: 10,
    },
    overview: {
        fontSize: 14,
        color: '#ccc',
        lineHeight: 20,
    },
    buttonsContainer: {
        flexDirection: 'row',
        gap: 30,
        justifyContent: 'center',
        alignItems: 'center',
    },
    button: {
        width: 70,
        height: 70,
        borderRadius: 35,
        justifyContent: 'center',
        alignItems: 'center',
        shadowColor: '#000',
        shadowOffset: {
            width: 0,
            height: 2,
        },
        shadowOpacity: 0.25,
        shadowRadius: 3.84,
        elevation: 5,
    },
    passButton: {
        backgroundColor: '#F44336',
    },
    likeButton: {
        backgroundColor: '#4CAF50',
    },
    buttonText: {
        fontSize: 32,
        color: 'white',
        fontWeight: 'bold',
    },
    emptyContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        padding: 20,
    },
    emptyText: {
        color: 'white',
        fontSize: 24,
        fontWeight: 'bold',
        marginBottom: 10,
    },
    emptySubtext: {
        color: '#999',
        fontSize: 16,
        textAlign: 'center',
    },
});
