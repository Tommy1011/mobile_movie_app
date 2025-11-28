import { icons } from '@/constants/icons';
import { useAuth } from '@/context/AuthContext';
import { useState } from 'react';
import { Alert, Image, Switch, Text, TouchableOpacity, View } from 'react-native';
import LiquidGlass from './LiquidGlass';

const MenuItem = ({ icon, title, showArrow = true, isDestructive = false, onPress, rightElement }: any) => (
    <TouchableOpacity
        onPress={onPress}
        activeOpacity={0.7}
        className="flex-row items-center py-4 border-b border-white/5 last:border-b-0"
    >
        <View className={`w-10 h-10 rounded-full justify-center items-center mr-4 ${isDestructive ? 'bg-red-500/10' : 'bg-white/5'}`}>
            <Image
                source={icon}
                className={`w-5 h-5 ${isDestructive ? 'tint-red-500' : 'tint-white'}`}
                resizeMode="contain"
                style={{ tintColor: isDestructive ? '#ef4444' : 'white' }}
            />
        </View>

        <Text className={`flex-1 text-base font-pmedium ${isDestructive ? 'text-red-500' : 'text-white'}`}>
            {title}
        </Text>

        {rightElement}

        {showArrow && !rightElement && (
            <Image
                source={icons.arrow}
                className="w-4 h-4 tint-gray-400"
                resizeMode="contain"
                style={{ tintColor: '#9ca3af' }}
            />
        )}
    </TouchableOpacity>
);

const SettingsMenu = () => {
    const { logout } = useAuth();
    const [notifications, setNotifications] = useState(true);

    const handleLogout = () => {
        Alert.alert(
            "Log Out",
            "Are you sure you want to log out?",
            [
                { text: "Cancel", style: "cancel" },
                {
                    text: "Log Out",
                    style: "destructive",
                    onPress: async () => {
                        try {
                            await logout();
                        } catch (error) {
                            Alert.alert("Error", "Failed to log out");
                        }
                    }
                }
            ]
        );
    };

    return (
        <LiquidGlass style={{ borderRadius: 24, padding: 20, marginBottom: 30 }}>
            <Text className="text-white text-lg font-bold font-psemibold mb-4 ml-2">Settings</Text>

            <MenuItem
                icon={icons.person}
                title="Account"
                onPress={() => { }}
            />

            <MenuItem
                icon={icons.play}
                title="Notifications"
                showArrow={false}
                rightElement={
                    <Switch
                        value={notifications}
                        onValueChange={setNotifications}
                        trackColor={{ false: "#767577", true: "#FF9C01" }}
                        thumbColor={notifications ? "#fff" : "#f4f3f4"}
                    />
                }
            />

            <MenuItem
                icon={icons.search}
                title="Help & Support"
                onPress={() => { }}
            />

            <MenuItem
                icon={icons.arrow}
                title="Log Out"
                isDestructive
                showArrow={false}
                onPress={handleLogout}
            />
        </LiquidGlass>
    );
};

export default SettingsMenu;
