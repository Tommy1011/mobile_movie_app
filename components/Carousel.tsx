import TrendingCard from '@/components/TrendingCard';
import { useEffect, useRef } from 'react';
import { FlatList, StyleSheet, Text, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

interface CarouselProps {
    title: string;
    data: any[];
    autoPlay?: boolean;
    listKey: string;
}

const CARD_WIDTH = 140;
const CARD_MARGIN = 20;
const SNAP_INTERVAL = CARD_WIDTH + CARD_MARGIN;

const Carousel = ({ title, data, autoPlay = false, listKey }: CarouselProps) => {
    const flatListRef = useRef<FlatList>(null);
    const currentIndex = useRef(0);

    useEffect(() => {
        if (!autoPlay || !data || data.length === 0) return;

        const interval = setInterval(() => {
            currentIndex.current = (currentIndex.current + 1) % data.length;
            flatListRef.current?.scrollToIndex({
                index: currentIndex.current,
                animated: true,
            });
        }, 3000);

        return () => clearInterval(interval);
    }, [autoPlay, data]);

    if (!data || data.length === 0) return null;

    return (
        <View style={styles.container}>
            <View style={styles.titleContainer}>
                <View style={styles.titleAccent} />
                <Text style={styles.title}>
                    {title}
                </Text>
            </View>
            <FlatList
                ref={flatListRef}
                key={listKey}
                data={data}
                renderItem={({ item }) => (
                    <TrendingCard
                        id={item.id}
                        poster_path={item.poster_path}
                        title={item.title}
                        vote_average={item.vote_average}
                    />
                )}
                keyExtractor={(item) => item.id.toString()}
                horizontal
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={{ paddingHorizontal: 20 }}
                snapToInterval={SNAP_INTERVAL}
                decelerationRate="fast"
                onScrollToIndexFailed={(info) => {
                    const wait = new Promise(resolve => setTimeout(resolve, 500));
                    wait.then(() => {
                        flatListRef.current?.scrollToIndex({ index: info.index, animated: true });
                    });
                }}
            />
        </View>
    );
};

export default Carousel;

const styles = StyleSheet.create({
    container: {
        marginBottom: 32,
    },
    titleContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 20,
        marginBottom: 14,
        gap: 10,
    },
    titleAccent: {
        width: 3,
        height: 18,
        borderRadius: 2,
        backgroundColor: '#E50914',
    },
    title: {
        fontSize: 18,
        fontWeight: '600',
        color: '#FFFFFF',
        letterSpacing: 0.3,
    },
});
