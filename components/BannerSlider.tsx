import { icons } from '@/constants/icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import { useEffect, useRef, useState } from 'react';
import { Dimensions, FlatList, Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import LiquidGlass from './LiquidGlass';

interface BannerSliderProps {
    data: any[];
}

const { width } = Dimensions.get('window');

const BannerSlider = ({ data }: BannerSliderProps) => {
    const router = useRouter();
    const flatListRef = useRef<FlatList>(null);
    const [currentIndex, setCurrentIndex] = useState(0);

    useEffect(() => {
        if (!data || data.length === 0) return;

        const interval = setInterval(() => {
            const nextIndex = (currentIndex + 1) % data.length;
            setCurrentIndex(nextIndex);
            flatListRef.current?.scrollToIndex({
                index: nextIndex,
                animated: true,
            });
        }, 4000);

        return () => clearInterval(interval);
    }, [currentIndex, data]);

    if (!data || data.length === 0) return null;

    return (
        <View style={styles.container}>
            <FlatList
                ref={flatListRef}
                data={data}
                horizontal
                pagingEnabled
                showsHorizontalScrollIndicator={false}
                snapToInterval={width - 40}
                decelerationRate="fast"
                onScrollToIndexFailed={(info) => {
                    const wait = new Promise(resolve => setTimeout(resolve, 500));
                    wait.then(() => {
                        flatListRef.current?.scrollToIndex({ index: info.index, animated: true });
                    });
                }}
                renderItem={({ item }) => (
                    <TouchableOpacity
                        onPress={() => router.push(`/movies/${item.id}`)}
                        activeOpacity={0.9}
                        style={styles.bannerItem}
                    >
                        <View style={styles.bannerContainer}>
                            <Image
                                source={{
                                    uri: item.backdrop_path
                                        ? `https://image.tmdb.org/t/p/original${item.backdrop_path}`
                                        : `https://image.tmdb.org/t/p/w500${item.poster_path}`,
                                }}
                                style={styles.bannerImage}
                                resizeMode="cover"
                            />

                            <LinearGradient
                                colors={['transparent', 'rgba(0,0,0,0.4)', 'rgba(0,0,0,0.95)']}
                                style={styles.bannerGradient}
                            />

                            <View style={styles.bannerContent}>
                                <Text style={styles.bannerTitle} numberOfLines={2}>
                                    {item.title}
                                </Text>
                                <View style={styles.bannerMeta}>
                                    <View style={styles.ratingRow}>
                                        <Image source={icons.star} style={styles.starIcon} />
                                        <Text style={styles.ratingText}>
                                            {(item.vote_average / 2).toFixed(1)}
                                        </Text>
                                    </View>
                                    <View style={styles.metaDot} />
                                    <Text style={styles.metaText}>
                                        {item.release_date?.split('-')[0]}
                                    </Text>
                                </View>
                            </View>
                        </View>
                    </TouchableOpacity>
                )}
                keyExtractor={(item) => item.id.toString()}
            />

            {/* Modern Pagination Dots */}
            <View style={styles.pagination}>
                {data.map((_, index) => (
                    <View
                        key={index}
                        style={[
                            styles.dot,
                            index === currentIndex ? styles.activeDot : styles.inactiveDot,
                        ]}
                    />
                ))}
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        marginBottom: 24,
    },
    bannerItem: {
        width: Dimensions.get('window').width - 40,
        marginHorizontal: 20,
    },
    bannerContainer: {
        position: 'relative',
        borderRadius: 16,
        overflow: 'hidden',
        backgroundColor: '#1A1A1A',
    },
    bannerImage: {
        width: '100%',
        height: 240,
    },
    bannerGradient: {
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        height: '50%',
    },
    bannerContent: {
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        padding: 24,
    },
    bannerTitle: {
        color: '#FFFFFF',
        fontSize: 34,
        fontWeight: '900',
        marginBottom: 14,
        letterSpacing: 0.5,
        lineHeight: 42,
        textShadowColor: 'rgba(0, 0, 0, 0.9)',
        textShadowOffset: { width: 0, height: 2 },
        textShadowRadius: 10,
    },
    bannerMeta: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
    },
    ratingRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 6,
    },
    starIcon: {
        width: 18,
        height: 18,
        tintColor: '#FFD700',
    },
    ratingText: {
        color: '#FFFFFF',
        fontSize: 18,
        fontWeight: '700',
        textShadowColor: 'rgba(0, 0, 0, 0.7)',
        textShadowOffset: { width: 0, height: 1 },
        textShadowRadius: 4,
    },
    metaDot: {
        width: 5,
        height: 5,
        borderRadius: 2.5,
        backgroundColor: '#E50914',
    },
    metaText: {
        color: '#FFFFFF',
        fontSize: 16,
        fontWeight: '600',
        textShadowColor: 'rgba(0, 0, 0, 0.7)',
        textShadowOffset: { width: 0, height: 1 },
        textShadowRadius: 4,
    },
    pagination: {
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        marginTop: 16,
        gap: 8,
    },
    dot: {
        borderRadius: 4,
        height: 4,
    },
    activeDot: {
        width: 24,
        backgroundColor: '#FFFFFF',
    },
    inactiveDot: {
        width: 4,
        backgroundColor: 'rgba(255, 255, 255, 0.3)',
    },
});

export default BannerSlider;
