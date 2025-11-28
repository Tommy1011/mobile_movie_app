import AsyncStorage from '@react-native-async-storage/async-storage';
import NetInfo from '@react-native-community/netinfo';

const CACHE_PREFIX = 'offline_cache_';
const CACHE_EXPIRY = 24 * 60 * 60 * 1000; // 24 hours

export const isOnline = async () => {
    const state = await NetInfo.fetch();
    return state.isConnected && state.isInternetReachable;
};

export const cacheData = async (key: string, data: any) => {
    try {
        const item = {
            data,
            timestamp: Date.now(),
        };
        await AsyncStorage.setItem(`${CACHE_PREFIX}${key}`, JSON.stringify(item));
    } catch (error) {
        console.error('Error caching data:', error);
    }
};

export const getCachedData = async (key: string) => {
    try {
        const value = await AsyncStorage.getItem(`${CACHE_PREFIX}${key}`);
        if (!value) return null;

        const item = JSON.parse(value);
        const now = Date.now();

        if (now - item.timestamp > CACHE_EXPIRY) {
            // Cache expired
            await AsyncStorage.removeItem(`${CACHE_PREFIX}${key}`);
            return null;
        }

        return item.data;
    } catch (error) {
        console.error('Error retrieving cached data:', error);
        return null;
    }
};
