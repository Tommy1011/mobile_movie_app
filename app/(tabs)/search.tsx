import {ActivityIndicator, FlatList, StatusBar, StyleSheet, Text, TextInput, TouchableOpacity, View} from 'react-native';
import React, { useState, useEffect, useRef } from 'react';
import MovieCard from '@/components/MovieCard';
import {fetchMovies} from "@/services/api";
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { BlurView } from 'expo-blur';
import Animated, { FadeInDown, FadeInUp, useAnimatedStyle, useSharedValue, withRepeat, withTiming, interpolate, Extrapolate } from 'react-native-reanimated';

const TRENDING_SEARCHES = ['Action', 'Comedy', 'Horror', 'Sci-Fi', 'Drama', 'Thriller'];

const Search = () => {
    const [searchQuery, setSearchQuery] = useState('');
    const [movies, setMovies] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<Error | null>(null);
    const [isFocused, setIsFocused] = useState(false);
    const searchInputRef = useRef<TextInput>(null);
    const pulseAnim = useSharedValue(0);
    const glowAnim = useSharedValue(0);

    useEffect(() => {
        pulseAnim.value = withRepeat(
            withTiming(1, { duration: 2000 }),
            -1,
            true
        );
        glowAnim.value = withRepeat(
            withTiming(1, { duration: 3000 }),
            -1,
            true
        );
    }, []);

    const animatedGlowStyle = useAnimatedStyle(() => {
        const opacity = interpolate(
            glowAnim.value,
            [0, 0.5, 1],
            [0.3, 0.6, 0.3],
            Extrapolate.CLAMP
        );
        return {
            opacity,
        };
    });

    useEffect(() => {
        const searchMovies = async () => {
            if (searchQuery.trim() === '') {
                setMovies([]);
                return;
            }

            setLoading(true);
            setError(null);

            try {
                const results = await fetchMovies(searchQuery);
                setMovies(results);
            } catch (err) {
                setError(err as Error);
            } finally {
                setLoading(false);
            }
        }

        // Debounce the search to avoid too many API calls
        const timeoutId = setTimeout(() => {
            searchMovies();
        }, 500); // 500ms delay

        return () => clearTimeout(timeoutId);
    }, [searchQuery]);

    const hasResults = !loading && !error && searchQuery.trim() && movies.length > 0;
    const showEmpty = !loading && searchQuery && movies.length === 0;
    const showInitial = !searchQuery && !loading;

    return (
        <View style={styles.container}>
            <StatusBar barStyle="light-content" backgroundColor="#000000" translucent />
            
            {/* Futuristic Animated Background */}
            <View style={styles.background}>
                <LinearGradient
                    colors={['#000000', '#0A0A0A', '#000000']}
                    style={StyleSheet.absoluteFill}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 1 }}
                />
                <Animated.View style={[styles.glowOrb1, animatedGlowStyle]}>
                    <LinearGradient
                        colors={['rgba(229, 9, 20, 0.3)', 'transparent']}
                        style={StyleSheet.absoluteFill}
                    />
                </Animated.View>
                <Animated.View style={[styles.glowOrb2, animatedGlowStyle]}>
                    <LinearGradient
                        colors={['rgba(178, 7, 16, 0.2)', 'transparent']}
                        style={StyleSheet.absoluteFill}
                    />
                </Animated.View>
            </View>

            {/* Modern Header */}
            <Animated.View 
                entering={FadeInDown.delay(100).springify()}
                style={styles.header}
            >
                <BlurView intensity={100} tint="dark" style={styles.headerBlur}>
                    <View style={styles.headerContent}>
                        <View style={styles.logoContainer}>
                            <LinearGradient
                                colors={['#E50914', '#B20710']}
                                style={styles.logoGradient}
                                start={{ x: 0, y: 0 }}
                                end={{ x: 1, y: 1 }}
                            >
                                <Ionicons name="search" size={24} color="#FFFFFF" />
                            </LinearGradient>
                        </View>
                        <View style={styles.headerText}>
                            <Text style={styles.headerTitle}>Search</Text>
                            <Text style={styles.headerSubtitle}>Discover your next favorite</Text>
                        </View>
                    </View>
                </BlurView>
            </Animated.View>

            {/* Futuristic Search Bar */}
            <Animated.View 
                entering={FadeInUp.delay(200).springify()}
                style={styles.searchContainer}
            >
                <BlurView intensity={80} tint="dark" style={styles.searchBlur}>
                    <View style={[
                        styles.searchInputContainer,
                        isFocused && styles.searchInputContainerFocused
                    ]}>
                        <Ionicons 
                            name="search" 
                            size={22} 
                            color={isFocused ? '#E50914' : '#808080'} 
                            style={styles.searchIcon}
                        />
                        <TextInput
                            ref={searchInputRef}
                            style={styles.searchInput}
                            placeholder="Search movies, genres, actors..."
                            placeholderTextColor="#666"
                            value={searchQuery}
                            onChangeText={setSearchQuery}
                            onFocus={() => setIsFocused(true)}
                            onBlur={() => setIsFocused(false)}
                            returnKeyType="search"
                        />
                        {searchQuery.length > 0 && (
                            <TouchableOpacity
                                onPress={() => {
                                    setSearchQuery('');
                                    setIsFocused(false);
                                }}
                                style={styles.clearButton}
                                activeOpacity={0.7}
                            >
                                <Ionicons name="close-circle" size={20} color="#808080" />
                            </TouchableOpacity>
                        )}
                    </View>
                </BlurView>
            </Animated.View>

            {/* Content */}
            {loading ? (
                <Animated.View 
                    entering={FadeInUp.delay(300).springify()}
                    style={styles.loadingContainer}
                >
                    <View style={styles.loadingIconContainer}>
                        <LinearGradient
                            colors={['#E50914', '#B20710']}
                            style={styles.loadingIconGradient}
                            start={{ x: 0, y: 0 }}
                            end={{ x: 1, y: 1 }}
                        >
                            <Ionicons name="search" size={32} color="#FFFFFF" />
                        </LinearGradient>
                    </View>
                    <ActivityIndicator size="large" color="#E50914" style={{ marginTop: 20 }} />
                    <Text style={styles.loadingText}>Searching movies...</Text>
                </Animated.View>
            ) : error ? (
                <Animated.View 
                    entering={FadeInUp.delay(300).springify()}
                    style={styles.errorContainer}
                >
                    <Ionicons name="alert-circle-outline" size={64} color="#E50914" />
                    <Text style={styles.errorTitle}>Search Error</Text>
                    <Text style={styles.errorMessage}>{error.message}</Text>
                    <TouchableOpacity
                        onPress={() => {
                            if (searchQuery) {
                                setError(null);
                            }
                        }}
                        style={styles.retryButton}
                        activeOpacity={0.8}
                    >
                        <Text style={styles.retryButtonText}>Try Again</Text>
                    </TouchableOpacity>
                </Animated.View>
            ) : hasResults ? (
                <Animated.View 
                    entering={FadeInUp.delay(300).springify()}
                    style={styles.resultsContainer}
                >
                    <View style={styles.resultsHeader}>
                        <Text style={styles.resultsTitle}>
                            Results for <Text style={styles.resultsQuery}>"{searchQuery}"</Text>
                        </Text>
                        <Text style={styles.resultsCount}>{movies.length} found</Text>
                    </View>
                    <FlatList 
                        data={movies}
                        renderItem={({item, index}) => (
                            <Animated.View
                                entering={FadeInUp.delay(400 + index * 50).springify()}
                            >
                                <MovieCard {...item} />
                            </Animated.View>
                        )}
                        keyExtractor={(item) => item.id.toString()}
                        numColumns={3}
                        columnWrapperStyle={styles.columnWrapper}
                        contentContainerStyle={styles.listContent}
                        showsVerticalScrollIndicator={false}
                    />
                </Animated.View>
            ) : showEmpty ? (
                <Animated.View 
                    entering={FadeInUp.delay(300).springify()}
                    style={styles.emptyContainer}
                >
                    <View style={styles.emptyIconContainer}>
                        <LinearGradient
                            colors={['rgba(229, 9, 20, 0.2)', 'rgba(178, 7, 16, 0.1)']}
                            style={styles.emptyIconGradient}
                            start={{ x: 0, y: 0 }}
                            end={{ x: 1, y: 1 }}
                        >
                            <Ionicons name="search-outline" size={48} color="#E50914" />
                        </LinearGradient>
                    </View>
                    <Text style={styles.emptyTitle}>No Results Found</Text>
                    <Text style={styles.emptyMessage}>
                        We couldn't find any movies matching "{searchQuery}"
                    </Text>
                    <Text style={styles.emptyHint}>Try a different search term</Text>
                </Animated.View>
            ) : showInitial ? (
                <Animated.View 
                    entering={FadeInUp.delay(300).springify()}
                    style={styles.initialContainer}
                >
                    {/* Trending Searches */}
                    <View style={styles.trendingSection}>
                        <View style={styles.sectionHeader}>
                            <Ionicons name="flame" size={20} color="#E50914" />
                            <Text style={styles.sectionTitle}>Trending Searches</Text>
                        </View>
                        <View style={styles.trendingGrid}>
                            {TRENDING_SEARCHES.map((term, index) => (
                                <Animated.View
                                    key={term}
                                    entering={FadeInUp.delay(400 + index * 100).springify()}
                                >
                                    <TouchableOpacity
                                        onPress={() => setSearchQuery(term)}
                                        style={styles.trendingChip}
                                        activeOpacity={0.7}
                                    >
                                        <LinearGradient
                                            colors={['rgba(229, 9, 20, 0.2)', 'rgba(178, 7, 16, 0.1)']}
                                            style={styles.trendingChipGradient}
                                            start={{ x: 0, y: 0 }}
                                            end={{ x: 1, y: 1 }}
                                        >
                                            <Text style={styles.trendingChipText}>{term}</Text>
                                        </LinearGradient>
                                    </TouchableOpacity>
                                </Animated.View>
                            ))}
                        </View>
                    </View>

                    {/* Search Tips */}
                    <Animated.View 
                        entering={FadeInUp.delay(600).springify()}
                        style={styles.tipsSection}
                    >
                        <View style={styles.sectionHeader}>
                            <Ionicons name="bulb-outline" size={20} color="#E50914" />
                            <Text style={styles.sectionTitle}>Search Tips</Text>
                        </View>
                        <View style={styles.tipsList}>
                            {[
                                'Search by movie title',
                                'Try genre names',
                                'Search by actor or director',
                                'Use keywords from descriptions'
                            ].map((tip, index) => (
                                <Animated.View
                                    key={index}
                                    entering={FadeInUp.delay(700 + index * 100).springify()}
                                    style={styles.tipItem}
                                >
                                    <Ionicons name="checkmark-circle" size={16} color="#E50914" />
                                    <Text style={styles.tipText}>{tip}</Text>
                                </Animated.View>
                            ))}
                        </View>
                    </Animated.View>
                </Animated.View>
            ) : null}
        </View>
    );
};

export default Search;

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#000000',
    },
    background: {
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundColor: '#000000',
    },
    glowOrb1: {
        position: 'absolute',
        top: -100,
        right: -100,
        width: 300,
        height: 300,
        borderRadius: 150,
    },
    glowOrb2: {
        position: 'absolute',
        bottom: -150,
        left: -150,
        width: 400,
        height: 400,
        borderRadius: 200,
    },
    header: {
        paddingTop: 60,
        paddingBottom: 20,
        paddingHorizontal: 20,
        zIndex: 10,
    },
    headerBlur: {
        borderRadius: 20,
        overflow: 'hidden',
        borderWidth: 1,
        borderColor: 'rgba(255, 255, 255, 0.1)',
        padding: 16,
    },
    headerContent: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 16,
    },
    logoContainer: {
        shadowColor: '#E50914',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.5,
        shadowRadius: 8,
        elevation: 8,
    },
    logoGradient: {
        width: 48,
        height: 48,
        borderRadius: 24,
        alignItems: 'center',
        justifyContent: 'center',
    },
    headerText: {
        flex: 1,
    },
    headerTitle: {
        fontSize: 28,
        fontWeight: '800',
        color: '#FFFFFF',
        marginBottom: 4,
        letterSpacing: 0.5,
    },
    headerSubtitle: {
        fontSize: 14,
        fontWeight: '400',
        color: '#B3B3B3',
    },
    searchContainer: {
        paddingHorizontal: 20,
        marginBottom: 24,
        zIndex: 10,
    },
    searchBlur: {
        borderRadius: 20,
        overflow: 'hidden',
        borderWidth: 1,
        borderColor: 'rgba(255, 255, 255, 0.1)',
    },
    searchInputContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: 'rgba(0, 0, 0, 0.4)',
        borderRadius: 20,
        borderWidth: 1.5,
        borderColor: 'rgba(255, 255, 255, 0.1)',
        paddingHorizontal: 20,
        paddingVertical: 16,
    },
    searchInputContainerFocused: {
        borderColor: '#E50914',
        backgroundColor: 'rgba(229, 9, 20, 0.1)',
    },
    searchIcon: {
        marginRight: 12,
    },
    searchInput: {
        flex: 1,
        fontSize: 16,
        fontWeight: '500',
        color: '#FFFFFF',
        paddingVertical: 0,
    },
    clearButton: {
        marginLeft: 8,
        padding: 4,
    },
    loadingContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        paddingHorizontal: 32,
    },
    loadingIconContainer: {
        marginBottom: 20,
        shadowColor: '#E50914',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.5,
        shadowRadius: 12,
        elevation: 8,
    },
    loadingIconGradient: {
        width: 80,
        height: 80,
        borderRadius: 40,
        alignItems: 'center',
        justifyContent: 'center',
    },
    loadingText: {
        color: '#FFFFFF',
        marginTop: 20,
        fontSize: 16,
        fontWeight: '500',
    },
    errorContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        paddingHorizontal: 32,
    },
    errorTitle: {
        color: '#FFFFFF',
        fontSize: 24,
        fontWeight: '700',
        marginTop: 20,
        marginBottom: 12,
    },
    errorMessage: {
        color: '#B3B3B3',
        fontSize: 16,
        textAlign: 'center',
        marginBottom: 32,
        lineHeight: 24,
    },
    retryButton: {
        backgroundColor: '#E50914',
        paddingHorizontal: 32,
        paddingVertical: 14,
        borderRadius: 16,
    },
    retryButtonText: {
        color: '#FFFFFF',
        fontSize: 16,
        fontWeight: '700',
    },
    resultsContainer: {
        flex: 1,
        paddingHorizontal: 20,
    },
    resultsHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 20,
    },
    resultsTitle: {
        fontSize: 20,
        fontWeight: '700',
        color: '#FFFFFF',
        flex: 1,
    },
    resultsQuery: {
        color: '#E50914',
    },
    resultsCount: {
        fontSize: 14,
        fontWeight: '600',
        color: '#808080',
    },
    columnWrapper: {
        justifyContent: 'space-between',
        marginBottom: 16,
    },
    listContent: {
        paddingBottom: 120,
    },
    emptyContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        paddingHorizontal: 32,
        paddingTop: 60,
    },
    emptyIconContainer: {
        marginBottom: 24,
        shadowColor: '#E50914',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 12,
        elevation: 8,
    },
    emptyIconGradient: {
        width: 100,
        height: 100,
        borderRadius: 50,
        alignItems: 'center',
        justifyContent: 'center',
        borderWidth: 2,
        borderColor: 'rgba(229, 9, 20, 0.3)',
    },
    emptyTitle: {
        fontSize: 24,
        fontWeight: '700',
        color: '#FFFFFF',
        marginBottom: 12,
        textAlign: 'center',
    },
    emptyMessage: {
        fontSize: 16,
        fontWeight: '400',
        color: '#B3B3B3',
        textAlign: 'center',
        lineHeight: 24,
        marginBottom: 8,
    },
    emptyHint: {
        fontSize: 14,
        fontWeight: '400',
        color: '#808080',
        textAlign: 'center',
    },
    initialContainer: {
        flex: 1,
        paddingHorizontal: 20,
    },
    trendingSection: {
        marginBottom: 32,
    },
    sectionHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
        marginBottom: 16,
    },
    sectionTitle: {
        fontSize: 20,
        fontWeight: '700',
        color: '#FFFFFF',
        letterSpacing: 0.3,
    },
    trendingGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: 12,
    },
    trendingChip: {
        borderRadius: 20,
        overflow: 'hidden',
    },
    trendingChipGradient: {
        paddingHorizontal: 20,
        paddingVertical: 12,
        borderRadius: 20,
        borderWidth: 1,
        borderColor: 'rgba(229, 9, 20, 0.3)',
    },
    trendingChipText: {
        fontSize: 15,
        fontWeight: '600',
        color: '#FFFFFF',
    },
    tipsSection: {
        marginBottom: 32,
    },
    tipsList: {
        gap: 12,
    },
    tipItem: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
        paddingVertical: 8,
    },
    tipText: {
        fontSize: 15,
        fontWeight: '400',
        color: '#B3B3B3',
        flex: 1,
    },
});
