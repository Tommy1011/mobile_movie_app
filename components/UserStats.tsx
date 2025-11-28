import { icons } from '@/constants/icons';
import { useSavedMovies } from '@/context/SavedMoviesContext';
import { Image, Text, View } from 'react-native';
import LiquidGlass from './LiquidGlass';

const StatCard = ({ label, value, icon }: { label: string, value: string | number, icon: any }) => (
    <LiquidGlass style={{ flex: 1, borderRadius: 16, padding: 16, marginHorizontal: 6 }}>
        <View className="items-center">
            <Image source={icon} className="w-6 h-6 tint-secondary mb-2" resizeMode="contain" />
            <Text className="text-white text-xl font-bold font-psemibold mb-1">{value}</Text>
            <Text className="text-gray-400 text-xs font-pregular text-center">{label}</Text>
        </View>
    </LiquidGlass>
);

const UserStats = () => {
    const { savedMovies } = useSavedMovies();

    return (
        <View className="flex-row justify-between mb-8 px-2">
            <StatCard
                label="Saved Movies"
                value={savedMovies.length}
                icon={icons.save}
            />
            <StatCard
                label="Reviews"
                value="0"
                icon={icons.star}
            />
            <StatCard
                label="Lists"
                value="1"
                icon={icons.play}
            />
        </View>
    );
};

export default UserStats;
