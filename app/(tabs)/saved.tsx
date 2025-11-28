import LiquidGlass from '@/components/LiquidGlass';
import MovieCard from '@/components/MovieCard';
import { images } from '@/constants/images';
import { useSavedMovies } from '@/context/SavedMoviesContext';
import { LinearGradient } from 'expo-linear-gradient';
import { FlatList, Image, Text, View } from 'react-native';

const Saved = () => {
  const { savedMovies } = useSavedMovies();

  return (
    <View className="flex-1 bg-primary">
      <Image
        source={images.bg}
        className="absolute w-full h-full z-0"
        resizeMode="cover"
      />

      {/* Gradient Overlay */}
      <LinearGradient
        colors={['rgba(22, 22, 34, 0.95)', 'rgba(22, 22, 34, 0.8)', 'transparent']}
        className="absolute top-0 w-full h-64 z-0"
      />

      {savedMovies.length === 0 ? (
        <View className="flex-1 justify-center items-center px-5">
          <LiquidGlass style={{ borderRadius: 24, padding: 30 }}>
            <Text className="text-white text-2xl font-bold text-center mb-2">
              No Saved Movies
            </Text>
            <Text className="text-light-300 text-center">
              Save movies from the details page to see them here
            </Text>
          </LiquidGlass>
        </View>
      ) : (
        <View className="flex-1 pt-16">
          <View className="px-5 mb-6">
            <Text className="text-3xl font-bold text-white mb-2">
              Saved Movies
            </Text>
            <Text className="text-light-300 text-base">
              {savedMovies.length} {savedMovies.length === 1 ? 'movie' : 'movies'} saved
            </Text>
          </View>

          <FlatList
            data={savedMovies}
            renderItem={({ item }) => <MovieCard {...item} />}
            keyExtractor={(item) => item.id.toString()}
            numColumns={3}
            contentContainerStyle={{ paddingBottom: 120 }}
            columnWrapperStyle={{
              justifyContent: "flex-start",
              gap: 15,
              paddingHorizontal: 20,
              marginBottom: 15,
            }}
          />
        </View>
      )}
    </View>
  );
};

export default Saved;
