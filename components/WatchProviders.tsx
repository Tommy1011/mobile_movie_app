import { fetchWatchProviders } from '@/services/api';
import React, { useEffect, useState } from 'react';
import { Image, ScrollView, Text, View } from 'react-native';
import LiquidGlass from './LiquidGlass';

const WatchProviders = ({ movieId }: { movieId: number }) => {
    const [providers, setProviders] = useState<any>(null);

    useEffect(() => {
        fetchWatchProviders(movieId).then(setProviders).catch(console.error);
    }, [movieId]);

    if (!providers || (!providers.flatrate && !providers.rent && !providers.buy)) return null;

    const renderProviders = (title: string, list: any[]) => {
        if (!list || list.length === 0) return null;
        return (
            <View className="mb-4">
                <Text className="text-gray-300 text-sm mb-2 font-medium">{title}</Text>
                <ScrollView horizontal showsHorizontalScrollIndicator={false}>
                    {list.map((provider: any) => (
                        <View key={provider.provider_id} className="mr-3 items-center w-16">
                            <Image
                                source={{ uri: `https://image.tmdb.org/t/p/original${provider.logo_path}` }}
                                className="w-12 h-12 rounded-xl mb-1"
                                resizeMode="cover"
                            />
                            <Text className="text-gray-400 text-[10px] text-center" numberOfLines={1}>
                                {provider.provider_name}
                            </Text>
                        </View>
                    ))}
                </ScrollView>
            </View>
        );
    };

    return (
        <LiquidGlass style={{ borderRadius: 20, marginBottom: 20 }}>
            <View className="p-5">
                <Text className="text-white font-bold text-lg mb-4">Where to Watch</Text>
                {renderProviders('Stream', providers.flatrate)}
                {renderProviders('Rent', providers.rent)}
                {renderProviders('Buy', providers.buy)}
                <Text className="text-gray-500 text-[10px] mt-2 text-center">
                    Data provided by JustWatch
                </Text>
            </View>
        </LiquidGlass>
    );
};

export default WatchProviders;
