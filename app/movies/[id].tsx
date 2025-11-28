import { LinearGradient } from 'expo-linear-gradient';
import { Stack, useLocalSearchParams } from 'expo-router';
import { useEffect, useState } from 'react';
import { ActivityIndicator, Image, Linking, ScrollView, Text, TouchableOpacity, View } from 'react-native';
import Animated, { useAnimatedStyle, withTiming } from 'react-native-reanimated';

import BadgeModal from '@/components/BadgeModal';
import CustomToast from '@/components/CustomToast';
import LiquidGlass from '@/components/LiquidGlass';
import { icons } from '@/constants/icons';
import { useSavedMovies } from '@/context/SavedMoviesContext';
import { useImageColors } from '@/hooks/useImageColors';
import { fetchMovieDetails, fetchWatchProviders } from '@/services/api';
import { Badge, incrementStat } from '@/services/badgeService';

const MovieDetails = () => {
  const { id } = useLocalSearchParams();
  const [movie, setMovie] = useState<any>(null);
  const [providers, setProviders] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<any>(null);

  const { isMovieSaved, saveMovieToList, unsaveMovieFromList } = useSavedMovies();
  const [isSaved, setIsSaved] = useState(false);
  const [toastVisible, setToastVisible] = useState(false);
  const [toastMessage, setToastMessage] = useState('');
  const [toastType, setToastType] = useState<'success' | 'info'>('success');

  const [badgeModalVisible, setBadgeModalVisible] = useState(false);
  const [newBadge, setNewBadge] = useState<Badge | null>(null);

  const posterUrl = movie?.poster_path
    ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
    : null;

  const { colors: imageColors } = useImageColors(posterUrl);

  const animatedBackgroundStyle = useAnimatedStyle(() => {
    return {
      backgroundColor: withTiming(imageColors.background, { duration: 1000 }),
    };
  });

  useEffect(() => {
    loadMovie();
  }, [id]);

  useEffect(() => {
    if (movie) {
      setIsSaved(isMovieSaved(movie.id));
    }
  }, [movie, isMovieSaved]);

  const loadMovie = async () => {
    try {
      setLoading(true);
      const [movieData, providersData] = await Promise.all([
        fetchMovieDetails(Number(id)),
        fetchWatchProviders(Number(id))
      ]);
      setMovie(movieData);
      setProviders(providersData);
    } catch (err) {
      console.error('Error loading movie:', err);
      setError(err);
    } finally {
      setLoading(false);
    }
  };

  const handleSaveToggle = async () => {
    if (!movie) return;

    if (isSaved) {
      await unsaveMovieFromList(movie.id);
      setToastMessage('Removed from your saved list');
      setToastType('info');
      setToastVisible(true);
    } else {
      await saveMovieToList({
        id: movie.id,
        title: movie.title,
        poster_path: movie.poster_path,
        vote_average: movie.vote_average,
        release_date: movie.release_date,
      });
      setToastMessage(`${movie.title} added to your list`);
      setToastType('success');
      setToastVisible(true);

      // Gamification: Increment movies watched
      const badge = await incrementStat('movies_watched');
      if (badge) {
        setNewBadge(badge);
        setBadgeModalVisible(true);
      }
    }
    setIsSaved(!isSaved);
  };

  if (loading) {
    return (
      <View className="flex-1 bg-primary justify-center items-center">
        <ActivityIndicator size="large" color="#FF9C01" />
      </View>
    );
  }

  if (error) {
    return (
      <View className="flex-1 bg-primary justify-center items-center">
        <Text className="text-white">Error: {error.message || 'Something went wrong'}</Text>
      </View>
    );
  }

  if (!movie) return null;

  return (
    <Animated.View className="flex-1" style={animatedBackgroundStyle}>
      <Stack.Screen
        options={{
          headerShown: true,
          headerTitle: '',
          headerTransparent: true,
          headerTintColor: 'white',
        }}
      />
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Backdrop Image with Gradient */}
        <View className="relative">
          <Image
            source={{
              uri: movie.backdrop_path
                ? `https://image.tmdb.org/t/p/original${movie.backdrop_path}`
                : `https://image.tmdb.org/t/p/w500${movie.poster_path}`,
            }}
            className="w-full h-[300px]"
            resizeMode="cover"
          />

          {/* Gradient Overlay */}
          <LinearGradient
            colors={['transparent', imageColors.background]}
            className="absolute bottom-0 w-full h-32"
          />
        </View>

        {/* Content Section */}
        <View className="px-5 -mt-20">
          {/* Poster and Title Row */}
          <View className="flex-row mb-6">
            {/* Poster */}
            <Image
              source={{
                uri: movie.poster_path
                  ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
                  : 'https://placeholder.co/600x400/1a1a1a/ffffff.png',
              }}
              className="w-32 h-48 rounded-2xl"
              resizeMode="cover"
            />

            {/* Title and Meta Info */}
            <View className="flex-1 ml-4 justify-end pb-2">
              <View className="flex-row items-start justify-between mb-3">
                <Text className="text-2xl font-bold text-white flex-1 mr-2" numberOfLines={2}>
                  {movie.title}
                </Text>

                {/* Save Button */}
                <TouchableOpacity onPress={handleSaveToggle} activeOpacity={0.7}>
                  <LiquidGlass style={{ borderRadius: 12, padding: 10 }}>
                    <Image
                      source={icons.save}
                      className="w-6 h-6"
                      style={{ tintColor: isSaved ? '#FFD700' : 'white' }}
                    />
                  </LiquidGlass>
                </TouchableOpacity>
              </View>

              <View className="flex-row items-center gap-2 mb-2">
                <Image source={icons.star} className="w-4 h-4" />
                <Text className="text-white font-bold text-base">
                  {(movie.vote_average / 2).toFixed(1)}
                </Text>
              </View>

              <Text className="text-light-300 text-sm">
                {movie.release_date?.split('-')[0]}
              </Text>

              {movie.runtime && (
                <Text className="text-light-300 text-sm">
                  {movie.runtime} min
                </Text>
              )}
            </View>
          </View>

          {/* Where to Watch */}
          {providers && (providers.flatrate || providers.rent || providers.buy) && (
            <LiquidGlass style={{ borderRadius: 20, marginBottom: 20 }}>
              <View className="p-5">
                <Text className="text-white font-bold text-lg mb-3">Where to Watch</Text>
                <ScrollView horizontal showsHorizontalScrollIndicator={false}>
                  {[...(providers.flatrate || []), ...(providers.rent || []), ...(providers.buy || [])]
                    .filter((v, i, a) => a.findIndex(t => t.provider_id === v.provider_id) === i) // Unique
                    .map((provider: any) => (
                      <TouchableOpacity
                        key={provider.provider_id}
                        className="mr-4 items-center"
                        onPress={() => {
                          if (providers.link) Linking.openURL(providers.link);
                        }}
                      >
                        <Image
                          source={{ uri: `https://image.tmdb.org/t/p/original${provider.logo_path}` }}
                          className="w-12 h-12 rounded-lg mb-1"
                        />
                        <Text className="text-gray-400 text-xs text-center w-16" numberOfLines={1}>
                          {provider.provider_name}
                        </Text>
                      </TouchableOpacity>
                    ))}
                </ScrollView>
              </View>
            </LiquidGlass>
          )}

          {/* Overview Section */}
          <LiquidGlass style={{ borderRadius: 20, marginBottom: 20 }}>
            <View className="p-5">
              <Text className="text-white font-bold text-lg mb-3">
                Overview
              </Text>
              <Text className="text-light-300 text-base leading-6">
                {movie.overview || 'No overview available.'}
              </Text>
            </View>
          </LiquidGlass>

          {/* Genres */}
          {movie.genres && movie.genres.length > 0 && (
            <LiquidGlass style={{ borderRadius: 20, marginBottom: 20 }}>
              <View className="p-5">
                <Text className="text-white font-bold text-lg mb-3">
                  Genres
                </Text>
                <View className="flex-row flex-wrap gap-2">
                  {movie.genres.map((genre: any) => (
                    <View
                      key={genre.id}
                      className="bg-white/10 px-4 py-2 rounded-full"
                    >
                      <Text className="text-white text-sm">
                        {genre.name}
                      </Text>
                    </View>
                  ))}
                </View>
              </View>
            </LiquidGlass>
          )}
        </View>
      </ScrollView>
      <CustomToast
        visible={toastVisible}
        message={toastMessage}
        type={toastType}
        onHide={() => setToastVisible(false)}
      />

      <BadgeModal
        visible={badgeModalVisible}
        badge={newBadge}
        onClose={() => setBadgeModalVisible(false)}
      />
    </Animated.View>
  );
};

export default MovieDetails;