import BannerSlider from "@/components/BannerSlider";
import Carousel from "@/components/Carousel";
import { icons } from "@/constants/icons";
import { fetchMovies, fetchNowPlayingMovies, fetchTopRatedMovies, fetchUpcomingMovies } from "@/services/api";
import useFetch from "@/services/useFetch";
import { Ionicons } from '@expo/vector-icons';
import { BlurView } from "expo-blur";
import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";
import { useEffect } from "react";
import { ActivityIndicator, Image, ScrollView, StatusBar, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import Animated, { Extrapolate, FadeInDown, FadeInUp, interpolate, useAnimatedStyle, useSharedValue, withRepeat, withTiming } from "react-native-reanimated";

export default function Index() {
    const router = useRouter();
    const pulseAnim = useSharedValue(0);
    const glowAnim = useSharedValue(0);

    const { data: movies, loading: moviesLoading, error: moviesError } = useFetch(() => fetchMovies(''));
    const { data: topRated, loading: topRatedLoading } = useFetch(fetchTopRatedMovies);
    const { data: upcoming, loading: upcomingLoading } = useFetch(fetchUpcomingMovies);
    const { data: nowPlaying, loading: nowPlayingLoading } = useFetch(fetchNowPlayingMovies);

    const featuredMovie = movies?.[0];
    const latestMovies = movies?.slice(1) || [];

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
                {/* Animated Glow Effects */}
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

            {moviesLoading ? (
                <View style={styles.loadingContainer}>
                    <ActivityIndicator size="large" color="#E50914" />
                    <Text style={styles.loadingText}>Loading movies...</Text>
                </View>
            ) : moviesError ? (
                <View style={styles.errorContainer}>
                    <Image source={icons.search} style={styles.errorIcon} />
                    <Text style={styles.errorTitle}>Unable to Load Movies</Text>
                    <Text style={styles.errorMessage}>
                        Please check your internet connection and try again.
                    </Text>
                    <TouchableOpacity
                        onPress={() => window.location.reload()}
                        style={styles.retryButton}
                    >
                        <Text style={styles.retryButtonText}>Retry</Text>
                    </TouchableOpacity>
                </View>
            ) : (
                <ScrollView
                    showsVerticalScrollIndicator={false}
                    contentContainerStyle={styles.scrollContent}
                >
                    {/* Futuristic Animated Header */}
                    <Animated.View 
                        entering={FadeInDown.delay(100).springify()}
                        style={styles.header}
                    >
                        <BlurView intensity={100} tint="dark" style={styles.headerBlur}>
                            <View style={styles.headerTop}>
                                <View style={styles.logoContainer}>
                                    <LinearGradient
                                        colors={['#E50914', '#B20710']}
                                        style={styles.logoGradient}
                                        start={{ x: 0, y: 0 }}
                                        end={{ x: 1, y: 1 }}
                                    >
                                        <Ionicons name="film" size={24} color="#FFFFFF" />
                                    </LinearGradient>
                                </View>
                                <TouchableOpacity
                                    onPress={() => router.push("/search")}
                                    style={styles.searchButton}
                                    activeOpacity={0.8}
                                >
                                    <BlurView intensity={80} tint="dark" style={styles.searchBlur}>
                                        <Ionicons name="search" size={18} color="#FFFFFF" style={{ marginRight: 8 }} />
                                        <Text style={styles.searchButtonText}>Search</Text>
                                    </BlurView>
                                </TouchableOpacity>
                            </View>
                        </BlurView>
                    </Animated.View>

                    {/* Hero Banner - Netflix Style */}
                    <View style={styles.heroSection}>
                        <BannerSlider data={movies?.slice(0, 5) || []} />
                    </View>

                    {/* Featured Movie - Futuristic Design */}
                    {featuredMovie && (
                        <Animated.View 
                            entering={FadeInUp.delay(300).springify()}
                            style={styles.featuredSection}
                        >
                            <View style={styles.sectionHeader}>
                                <View style={styles.titleContainer}>
                                    <View style={styles.titleAccent} />
                                    <Text style={styles.sectionTitle}>Featured</Text>
                                </View>
                                <TouchableOpacity activeOpacity={0.7}>
                                    <View style={styles.seeAllContainer}>
                                        <Text style={styles.seeAllText}>See All</Text>
                                        <Ionicons name="arrow-forward" size={16} color="#E50914" />
                                    </View>
                                </TouchableOpacity>
                            </View>

                            <TouchableOpacity
                                onPress={() => router.push(`/movies/${featuredMovie.id}`)}
                                activeOpacity={0.9}
                                style={styles.featuredCard}
                            >
                                <View style={styles.featuredImageContainer}>
                                    <Image
                                        source={{
                                            uri: featuredMovie.backdrop_path
                                                ? `https://image.tmdb.org/t/p/original${featuredMovie.backdrop_path}`
                                                : `https://image.tmdb.org/t/p/w500${featuredMovie.poster_path}`,
                                        }}
                                        style={styles.featuredImage}
                                        resizeMode="cover"
                                    />

                                    {/* Futuristic Multi-layer Gradient Overlay */}
                                    <LinearGradient
                                        colors={['transparent', 'rgba(229, 9, 20, 0.1)', 'rgba(0,0,0,0.4)', 'rgba(0,0,0,0.95)']}
                                        style={styles.featuredGradient}
                                    />
                                    
                                    {/* Glow Effect */}
                                    <View style={styles.featuredGlow} />

                                    {/* Featured Movie Info */}
                                    <View style={styles.featuredInfo}>
                                        <View style={styles.featuredTitleContainer}>
                                            <Text style={styles.featuredTitle} numberOfLines={2}>
                                                {featuredMovie.title}
                                            </Text>
                                        </View>
                                        <View style={styles.featuredMeta}>
                                            <View style={styles.ratingContainer}>
                                                <LinearGradient
                                                    colors={['#FFD700', '#FFA500']}
                                                    style={styles.ratingBadge}
                                                    start={{ x: 0, y: 0 }}
                                                    end={{ x: 1, y: 1 }}
                                                >
                                                    <Ionicons name="star" size={14} color="#FFFFFF" />
                                                    <Text style={styles.ratingText}>
                                                        {(featuredMovie.vote_average / 2).toFixed(1)}
                                                    </Text>
                                                </LinearGradient>
                                            </View>
                                            <View style={styles.metaDivider} />
                                            <View style={styles.yearBadge}>
                                                <Text style={styles.metaText}>
                                                    {featuredMovie.release_date?.split('-')[0]}
                                                </Text>
                                            </View>
                                        </View>
                                    </View>
                                </View>
                            </TouchableOpacity>
                        </Animated.View>
                    )}

                    {/* Movie Sections - Netflix Style */}
                    <View style={styles.sectionsContainer}>
                        <Carousel
                            title="Trending Now"
                            data={latestMovies}
                            autoPlay={true}
                            listKey="trending-movies"
                        />

                        <Carousel
                            title="Top Rated"
                            data={topRated || []}
                            autoPlay={false}
                            listKey="top-rated-movies"
                        />

                        <Carousel
                            title="Upcoming"
                            data={upcoming || []}
                            autoPlay={false}
                            listKey="upcoming-movies"
                        />

                        <Carousel
                            title="Now Playing"
                            data={nowPlaying || []}
                            autoPlay={false}
                            listKey="now-playing-movies"
                        />
                    </View>
                </ScrollView>
            )}

            {/* Futuristic AI FAB with Glow */}
            <Animated.View 
                entering={FadeInUp.delay(500).springify()}
                style={styles.fabContainer}
            >
                <Animated.View style={[styles.fabGlow, animatedGlowStyle]} />
                <TouchableOpacity
                    style={styles.fab}
                    activeOpacity={0.8}
                    onPress={() => router.push('/chat' as any)}
                >
                    <LinearGradient
                        colors={['#E50914', '#B20710', '#E50914']}
                        style={styles.fabGradient}
                        start={{ x: 0, y: 0 }}
                        end={{ x: 1, y: 1 }}
                    >
                        <Ionicons name="sparkles" size={28} color="#FFFFFF" />
                    </LinearGradient>
                </TouchableOpacity>
            </Animated.View>
        </View>
    );
}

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
    loadingContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#000000',
    },
    loadingText: {
        color: '#FFFFFF',
        marginTop: 16,
        fontSize: 18,
        fontWeight: '600',
        letterSpacing: 0.3,
    },
    errorContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        paddingHorizontal: 24,
        backgroundColor: '#000000',
    },
    errorIcon: {
        width: 80,
        height: 80,
        marginBottom: 16,
        tintColor: '#333333',
    },
    errorTitle: {
        color: '#FFFFFF',
        fontSize: 28,
        fontWeight: '800',
        marginBottom: 12,
        textAlign: 'center',
        letterSpacing: 0.5,
    },
    errorMessage: {
        color: '#B3B3B3',
        fontSize: 17,
        textAlign: 'center',
        marginBottom: 24,
        lineHeight: 26,
        fontWeight: '500',
    },
    retryButton: {
        backgroundColor: '#E50914',
        paddingHorizontal: 32,
        paddingVertical: 12,
        borderRadius: 6,
    },
    retryButtonText: {
        color: '#FFFFFF',
        fontSize: 16,
        fontWeight: '600',
    },
    scrollContent: {
        paddingBottom: 100,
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
        paddingHorizontal: 16,
        paddingVertical: 12,
    },
    headerTop: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    logoContainer: {
        shadowColor: '#E50914',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.5,
        shadowRadius: 8,
        elevation: 8,
    },
    logoGradient: {
        width: 40,
        height: 40,
        borderRadius: 20,
        alignItems: 'center',
        justifyContent: 'center',
    },
    searchButton: {
        borderRadius: 20,
        overflow: 'hidden',
    },
    searchBlur: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 16,
        paddingVertical: 10,
        borderRadius: 20,
        backgroundColor: 'rgba(255, 255, 255, 0.1)',
        borderWidth: 1,
        borderColor: 'rgba(255, 255, 255, 0.2)',
    },
    searchButtonText: {
        color: '#FFFFFF',
        fontSize: 15,
        fontWeight: '700',
        letterSpacing: 0.3,
    },
    heroSection: {
        marginBottom: 32,
    },
    featuredSection: {
        paddingHorizontal: 20,
        marginBottom: 40,
    },
    sectionHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 20,
    },
    titleContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
    },
    titleAccent: {
        width: 4,
        height: 24,
        borderRadius: 2,
        backgroundColor: '#E50914',
    },
    sectionTitle: {
        color: '#FFFFFF',
        fontSize: 28,
        fontWeight: '900',
        letterSpacing: 1,
        textShadowColor: 'rgba(229, 9, 20, 0.5)',
        textShadowOffset: { width: 0, height: 0 },
        textShadowRadius: 8,
    },
    seeAllContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 6,
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: 12,
        backgroundColor: 'rgba(229, 9, 20, 0.1)',
        borderWidth: 1,
        borderColor: 'rgba(229, 9, 20, 0.3)',
    },
    seeAllText: {
        color: '#E50914',
        fontSize: 15,
        fontWeight: '700',
    },
    featuredCard: {
        borderRadius: 20,
        overflow: 'hidden',
        backgroundColor: '#1A1A1A',
        borderWidth: 1,
        borderColor: 'rgba(229, 9, 20, 0.2)',
        shadowColor: '#E50914',
        shadowOffset: { width: 0, height: 8 },
        shadowOpacity: 0.3,
        shadowRadius: 16,
        elevation: 12,
    },
    featuredImageContainer: {
        position: 'relative',
        width: '100%',
        height: 220,
    },
    featuredImage: {
        width: '100%',
        height: '100%',
    },
    featuredGradient: {
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        height: '70%',
    },
    featuredGlow: {
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        height: '40%',
        backgroundColor: 'rgba(229, 9, 20, 0.1)',
        opacity: 0.5,
    },
    featuredInfo: {
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        padding: 24,
    },
    featuredTitleContainer: {
        marginBottom: 12,
    },
    featuredTitle: {
        color: '#FFFFFF',
        fontSize: 32,
        fontWeight: '900',
        marginBottom: 12,
        letterSpacing: 0.5,
        textShadowColor: 'rgba(0, 0, 0, 0.8)',
        textShadowOffset: { width: 0, height: 2 },
        textShadowRadius: 8,
        lineHeight: 38,
    },
    featuredMeta: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
    },
    ratingContainer: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    ratingBadge: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 6,
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: 20,
    },
    ratingText: {
        color: '#FFFFFF',
        fontSize: 15,
        fontWeight: '800',
        textShadowColor: 'rgba(0, 0, 0, 0.5)',
        textShadowOffset: { width: 0, height: 1 },
        textShadowRadius: 3,
    },
    yearBadge: {
        paddingHorizontal: 10,
        paddingVertical: 4,
        borderRadius: 12,
        backgroundColor: 'rgba(255, 255, 255, 0.15)',
        borderWidth: 1,
        borderColor: 'rgba(255, 255, 255, 0.2)',
    },
    metaDivider: {
        width: 5,
        height: 5,
        borderRadius: 2.5,
        backgroundColor: '#E50914',
    },
    metaText: {
        color: '#FFFFFF',
        fontSize: 15,
        fontWeight: '600',
        textShadowColor: 'rgba(0, 0, 0, 0.5)',
        textShadowOffset: { width: 0, height: 1 },
        textShadowRadius: 3,
    },
    sectionsContainer: {
        marginTop: 8,
    },
    fabContainer: {
        position: 'absolute',
        bottom: 32,
        right: 20,
        zIndex: 100,
    },
    fabGlow: {
        position: 'absolute',
        width: 80,
        height: 80,
        borderRadius: 40,
        backgroundColor: '#E50914',
        top: -8,
        left: -8,
    },
    fab: {
        width: 64,
        height: 64,
        borderRadius: 32,
        elevation: 12,
        shadowColor: '#E50914',
        shadowOffset: { width: 0, height: 6 },
        shadowOpacity: 0.6,
        shadowRadius: 12,
        borderWidth: 2,
        borderColor: 'rgba(255, 255, 255, 0.2)',
    },
    fabGradient: {
        width: '100%',
        height: '100%',
        borderRadius: 30,
        justifyContent: 'center',
        alignItems: 'center',
    },
});
