import { Image, Text, View } from 'react-native';
import LiquidGlass from './LiquidGlass';

interface ProfileHeaderProps {
    email: string;
    joinDate?: string;
}

const ProfileHeader = ({ email, joinDate = 'November 2025' }: ProfileHeaderProps) => {
    return (
        <View className="items-center mb-6">
            <LiquidGlass style={{ borderRadius: 50, padding: 4, marginBottom: 16 }}>
                <View className="w-24 h-24 rounded-full bg-black/30 justify-center items-center overflow-hidden border-2 border-white/10">
                    <Image
                        source={{ uri: 'https://i.pravatar.cc/300' }} // Placeholder avatar
                        className="w-full h-full"
                        resizeMode="cover"
                    />
                </View>
            </LiquidGlass>

            <Text className="text-white text-2xl font-bold font-psemibold tracking-wider mb-1">
                {email?.split('@')[0] || 'Movie Buff'}
            </Text>

            <Text className="text-gray-400 text-sm font-pregular">
                Member since {joinDate}
            </Text>
        </View>
    );
};

export default ProfileHeader;
