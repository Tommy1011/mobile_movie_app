import { icons } from '@/constants/icons';
import { Link } from 'expo-router';
import { Image, Text, TouchableOpacity, View } from 'react-native';
import LiquidGlass from './LiquidGlass';

interface TrendingCardProps {
    id: number;
    poster_path: string;
    title: string;
    vote_average: number;
}

const TrendingCard = ({ id, poster_path, title, vote_average }: TrendingCardProps) => {
    return (
        <Link href={`/movies/${id}` as any} asChild>
            <TouchableOpacity className="mr-5 relative w-[140px]" activeOpacity={0.7}>
                <LiquidGlass style={{ borderRadius: 24 }} padding={0}>
                    <Image
                        source={{
                            uri: poster_path
                                ? `https://image.tmdb.org/t/p/w500${poster_path}`
                                : 'https://via.placeholder.com/140x210',
                        }}
                        className="w-[140px] h-[210px] rounded-[24px]"
                        resizeMode="cover"
                    />
                </LiquidGlass>

                <View className="mt-2 flex-row justify-between items-center px-1">
                    <Text className="text-white font-semibold text-sm flex-1 mr-2" numberOfLines={1}>
                        {title}
                    </Text>
                    <View className="flex-row items-center bg-black/30 px-2 py-1 rounded-lg">
                        <Image source={icons.star} className="w-3 h-3 mr-1" resizeMode="contain" />
                        <Text className="text-white text-xs font-bold">
                            {(vote_average / 2).toFixed(1)}
                        </Text>
                    </View>
                </View>
            </TouchableOpacity>
        </Link>
    );
};

export default TrendingCard;
