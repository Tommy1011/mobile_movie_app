import { useOnboarding } from '@/context/OnboardingContext';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import React, { useRef, useState } from 'react';
import { Dimensions, FlatList, ImageBackground, StatusBar, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import Animated, { FadeInDown, FadeInUp } from 'react-native-reanimated';

const { width, height } = Dimensions.get('window');

const SLIDES = [
    {
        id: '1',
        title: 'Cinematic Universe',
        description: 'Explore a vast galaxy of movies with immersive details and stunning visuals.',
        image: { uri: 'https://image.tmdb.org/t/p/original/pIkRyD18kl4FhoCNQuWxWu5cBLM.jpg' },
        icon: 'film',
    },
    {
        id: '2',
        title: 'AI Mood Matcher',
        description: 'Let our futuristic AI curate movies based on your exact vibe and emotions.',
        image: { uri: 'https://image.tmdb.org/t/p/original/xJHokMbljvjADYdit5fK5VQsXEG.jpg' },
        icon: 'sparkles',
    },
    {
        id: '3',
        title: 'Future of Streaming',
        description: 'Experience the next generation of movie discovery. Your journey starts now.',
        image: { uri: 'https://image.tmdb.org/t/p/original/1E5baAaEse26fej7uHcjOgEE2t2.jpg' },
        icon: 'rocket',
    },
];

export default function Onboarding() {
    const router = useRouter();
    const [currentIndex, setCurrentIndex] = useState(0);
    const flatListRef = useRef<FlatList>(null);
    const { completeOnboarding } = useOnboarding();

    const handleFinish = async () => {
        await completeOnboarding();
        // Navigation is handled by RootLayout based on state change
    };

    const handleNext = () => {
        if (currentIndex < SLIDES.length - 1) {
            flatListRef.current?.scrollToIndex({ index: currentIndex + 1 });
        } else {
            handleFinish();
        }
    };

    const onViewableItemsChanged = useRef(({ viewableItems }: any) => {
        if (viewableItems.length > 0) {
            setCurrentIndex(viewableItems[0].index);
        }
    }).current;

    return (
        <View style={styles.container}>
            <StatusBar barStyle="light-content" backgroundColor="#000000" translucent />
            
            <FlatList
                ref={flatListRef}
                data={SLIDES}
                horizontal
                pagingEnabled
                showsHorizontalScrollIndicator={false}
                onViewableItemsChanged={onViewableItemsChanged}
                keyExtractor={(item) => item.id}
                renderItem={({ item, index }) => (
                    <View style={{ width, height }}>
                        <ImageBackground
                            source={item.image}
                            style={styles.imageBackground}
                            resizeMode="cover"
                        >
                            {/* Enhanced Gradient Overlay */}
                            <LinearGradient
                                colors={['rgba(0,0,0,0.3)', 'rgba(0,0,0,0.5)', 'rgba(0,0,0,0.9)']}
                                style={styles.gradientOverlay}
                            />

                            {/* Content */}
                            <View style={styles.contentContainer}>
                                <Animated.View 
                                    entering={FadeInDown.delay(300).springify()}
                                    style={styles.iconContainer}
                                >
                                    <LinearGradient
                                        colors={['#E50914', '#B20710']}
                                        style={styles.iconGradient}
                                        start={{ x: 0, y: 0 }}
                                        end={{ x: 1, y: 1 }}
                                    >
                                        <Ionicons 
                                            name={item.icon as any} 
                                            size={48} 
                                            color="#FFFFFF" 
                                        />
                                    </LinearGradient>
                                </Animated.View>

                                <Animated.View entering={FadeInUp.delay(400).springify()}>
                                    <Text style={styles.slideSubtitle}>
                                        {item.title}
                                    </Text>
                                </Animated.View>

                                <Animated.View entering={FadeInUp.delay(500).springify()}>
                                    <Text style={styles.slideTitle}>
                                        {item.id === '1' ? 'Discover Movies' : item.id === '2' ? 'Find Your Vibe' : 'Start Your Journey'}
                                    </Text>
                                </Animated.View>

                                <Animated.View entering={FadeInUp.delay(600).springify()}>
                                    <Text style={styles.slideDescription}>
                                        {item.description}
                                    </Text>
                                </Animated.View>
                            </View>
                        </ImageBackground>
                    </View>
                )}
            />

            {/* Modern Pagination Dots */}
            <View style={styles.paginationContainer}>
                {SLIDES.map((_, index) => (
                    <Animated.View
                        key={index}
                        entering={FadeInDown.delay(700 + index * 100)}
                        style={[
                            styles.paginationDot,
                            currentIndex === index && styles.paginationDotActive
                        ]}
                    />
                ))}
            </View>

            {/* Enhanced Buttons */}
            <View style={styles.buttonContainer}>
                <Animated.View entering={FadeInUp.delay(800).springify()}>
                    <TouchableOpacity
                        onPress={handleNext}
                        activeOpacity={0.8}
                        style={styles.nextButton}
                    >
                        <LinearGradient
                            colors={['#E50914', '#B20710']}
                            start={{ x: 0, y: 0 }}
                            end={{ x: 1, y: 0 }}
                            style={styles.buttonGradient}
                        >
                            <Text style={styles.buttonText}>
                                {currentIndex === SLIDES.length - 1 ? 'Get Started' : 'Next'}
                            </Text>
                            <Ionicons 
                                name={currentIndex === SLIDES.length - 1 ? 'checkmark' : 'arrow-forward'} 
                                size={20} 
                                color="#FFFFFF" 
                                style={styles.buttonIcon}
                            />
                        </LinearGradient>
                    </TouchableOpacity>
                </Animated.View>

                {currentIndex < SLIDES.length - 1 && (
                    <Animated.View entering={FadeInUp.delay(900).springify()}>
                        <TouchableOpacity
                            onPress={handleFinish}
                            style={styles.skipButton}
                            activeOpacity={0.7}
                        >
                            <Text style={styles.skipText}>Skip</Text>
                        </TouchableOpacity>
                    </Animated.View>
                )}
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#000000',
    },
    imageBackground: {
        flex: 1,
        justifyContent: 'flex-end',
    },
    gradientOverlay: {
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
    },
    contentContainer: {
        paddingHorizontal: 32,
        paddingBottom: 180,
        alignItems: 'center',
    },
    iconContainer: {
        marginBottom: 32,
    },
    iconGradient: {
        width: 96,
        height: 96,
        borderRadius: 48,
        alignItems: 'center',
        justifyContent: 'center',
        shadowColor: '#E50914',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.5,
        shadowRadius: 12,
        elevation: 10,
    },
    slideSubtitle: {
        fontSize: 13,
        fontWeight: '700',
        color: '#E50914',
        textAlign: 'center',
        marginBottom: 12,
        letterSpacing: 3,
        textTransform: 'uppercase',
    },
    slideTitle: {
        fontSize: 32,
        fontWeight: '800',
        color: '#FFFFFF',
        textAlign: 'center',
        marginBottom: 20,
        lineHeight: 40,
        letterSpacing: 0.5,
    },
    slideDescription: {
        fontSize: 16,
        fontWeight: '400',
        color: '#B3B3B3',
        textAlign: 'center',
        lineHeight: 24,
        paddingHorizontal: 16,
    },
    paginationContainer: {
        position: 'absolute',
        bottom: 140,
        left: 0,
        right: 0,
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        gap: 8,
    },
    paginationDot: {
        width: 8,
        height: 8,
        borderRadius: 4,
        backgroundColor: 'rgba(255, 255, 255, 0.3)',
    },
    paginationDotActive: {
        width: 32,
        height: 8,
        borderRadius: 4,
        backgroundColor: '#E50914',
    },
    buttonContainer: {
        position: 'absolute',
        bottom: 40,
        left: 0,
        right: 0,
        paddingHorizontal: 32,
    },
    nextButton: {
        borderRadius: 16,
        overflow: 'hidden',
        shadowColor: '#E50914',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.4,
        shadowRadius: 12,
        elevation: 8,
    },
    buttonGradient: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        paddingVertical: 18,
        paddingHorizontal: 32,
    },
    buttonText: {
        color: '#FFFFFF',
        fontSize: 18,
        fontWeight: '700',
        letterSpacing: 0.5,
    },
    buttonIcon: {
        marginLeft: 8,
    },
    skipButton: {
        marginTop: 16,
        alignItems: 'center',
        paddingVertical: 12,
    },
    skipText: {
        color: '#808080',
        fontSize: 16,
        fontWeight: '600',
    },
});
