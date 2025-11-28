import { ParallaxPoster } from '@/components/ParallaxPoster';
import { icons } from "@/constants/icons";
import * as Haptics from 'expo-haptics';
import { Link } from 'expo-router';
import React from 'react';
import { Image, Text, TouchableOpacity, View } from 'react-native';

interface Movie {
    id: number;
    poster_path: string;
    title: string;
    vote_average: number;
    release_date: string;
}

const MovieCard = ({ id, poster_path, title, vote_average, release_date }: Movie) => {
    return (
        <Link href={`/movies/${id}` as any} asChild>
            <TouchableOpacity
                className="w-[30%]"
                onPress={() => Haptics.selectionAsync()}
                activeOpacity={0.7}
            >
                <ParallaxPoster
                    source={{
                        uri: poster_path
                            ? `https://image.tmdb.org/t/p/w500${poster_path}`
                            : 'https://placeholder.co/600x400/1a1a1a/ffffff.png'
                    }}
                    containerStyle={{ width: '100%', aspectRatio: 2 / 3, borderRadius: 8 }}
                    style={{ borderRadius: 8 }}
                />
                <Text className="text-sm font-bold text-white mt-2" numberOfLines={1}>
                    {title}
                </Text>

                <View className="flex-row items-center justify-between mt-1">
                    <Text className="text-xs text-gray-100 font-medium">
                        {release_date?.split('-')[0]}
                    </Text>
                    <View className="flex-row items-center gap-1">
                        <Image source={icons.star} className="w-3 h-3" resizeMode="contain" />
                        <Text className="text-xs text-white font-bold">
                            {Math.round(vote_average / 2)}
                        </Text>
                    </View>
                </View>
            </TouchableOpacity>
        </Link>
    );
};

export default MovieCard;
