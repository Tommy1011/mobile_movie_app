import { BlurView } from 'expo-blur';
import { Tabs } from "expo-router";
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';

interface TabIconProps {
    focused: boolean;
    iconName: keyof typeof Ionicons.glyphMap;
    label: string;
}

const TabIcon = ({ focused, iconName, label }: TabIconProps) => {
    return (
        <View style={styles.tabIconContainer}>
            <View style={[
                styles.iconWrapper,
                focused && styles.iconWrapperFocused
            ]}>
                {focused ? (
                    <LinearGradient
                        colors={['#E50914', '#B20710']}
                        style={styles.iconGradient}
                        start={{ x: 0, y: 0 }}
                        end={{ x: 1, y: 1 }}
                    >
                        <Ionicons
                            name={iconName}
                            size={24}
                            color="#FFFFFF"
                        />
                    </LinearGradient>
                ) : (
                    <Ionicons
                        name={iconName}
                        size={24}
                        color="#808080"
                    />
                )}
            </View>
            <Text style={[
                styles.tabLabel,
                focused && styles.tabLabelFocused
            ]}>
                {label}
            </Text>
        </View>
    );
};

const CustomTabBar = ({ state, descriptors, navigation }: any) => {
    const getIconName = (routeName: string, focused: boolean): keyof typeof Ionicons.glyphMap => {
        switch (routeName) {
            case 'index':
                return focused ? 'home' : 'home-outline';
            case 'search':
                return focused ? 'search' : 'search-outline';
            case 'matcher':
                return focused ? 'shuffle' : 'shuffle-outline';
            case 'saved':
                return focused ? 'bookmark' : 'bookmark-outline';
            case 'addons':
                return focused ? 'apps' : 'apps-outline';
            case 'profile':
                return focused ? 'person' : 'person-outline';
            default:
                return 'ellipse-outline';
        }
    };

    return (
        <View style={styles.tabBarContainer}>
            <BlurView intensity={100} tint="dark" style={styles.blurContainer}>
                <View style={styles.innerContainer}>
                    {state.routes.map((route: any, index: number) => {
                        const { options } = descriptors[route.key];
                        const label =
                            options.tabBarLabel !== undefined
                                ? options.tabBarLabel
                                : options.title !== undefined
                                    ? options.title
                                    : route.name;

                        const isFocused = state.index === index;
                        const iconName = getIconName(route.name, isFocused);

                        const onPress = () => {
                            const event = navigation.emit({
                                type: 'tabPress',
                                target: route.key,
                                canPreventDefault: true,
                            });

                            if (!isFocused && !event.defaultPrevented) {
                                navigation.navigate(route.name, route.params);
                            }
                        };

                        return (
                            <TouchableOpacity
                                key={route.key}
                                onPress={onPress}
                                style={styles.tabButton}
                                activeOpacity={0.6}
                            >
                                <TabIcon 
                                    focused={isFocused} 
                                    iconName={iconName}
                                    label={label}
                                />
                            </TouchableOpacity>
                        );
                    })}
                </View>
            </BlurView>
        </View>
    );
};

const TabsLayout = () => {
    return (
        <View style={styles.container}>
            <Tabs
                tabBar={props => <CustomTabBar {...props} />}
                screenOptions={{
                    headerShown: false,
                    tabBarStyle: {
                        display: 'none',
                    },
                }}
            >
                <Tabs.Screen
                    name="index"
                    options={{
                        title: 'Home',
                    }}
                />
                <Tabs.Screen
                    name="search"
                    options={{
                        title: 'Search',
                    }}
                />
                <Tabs.Screen
                    name="matcher"
                    options={{
                        title: 'Match',
                    }}
                />
                <Tabs.Screen
                    name="saved"
                    options={{
                        title: 'Saved',
                    }}
                />
                <Tabs.Screen
                    name="addons"
                    options={{
                        title: 'Addons',
                    }}
                />
                <Tabs.Screen
                    name="profile"
                    options={{
                        title: 'Profile',
                    }}
                />
            </Tabs>
        </View>
    );
};

export default TabsLayout;

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#000000',
    },
    tabBarContainer: {
        height: 80,
        marginHorizontal: 16,
        marginBottom: 20,
        borderRadius: 25,
        overflow: 'hidden',
        backgroundColor: 'rgba(0, 0, 0, 0.8)',
        shadowColor: '#000000',
        shadowOffset: { width: 0, height: -4 },
        shadowOpacity: 0.3,
        shadowRadius: 12,
        elevation: 10,
    },
    blurContainer: {
        flex: 1,
        borderRadius: 25,
        borderWidth: 1,
        borderColor: 'rgba(255, 255, 255, 0.08)',
        overflow: 'hidden',
    },
    innerContainer: {
        flex: 1,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-around',
        paddingHorizontal: 4,
        paddingVertical: 8,
    },
    tabButton: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        paddingVertical: 4,
    },
    tabIconContainer: {
        alignItems: 'center',
        justifyContent: 'center',
        gap: 4,
    },
    iconWrapper: {
        width: 40,
        height: 40,
        borderRadius: 20,
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: 'transparent',
    },
    iconWrapperFocused: {
        shadowColor: '#E50914',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.4,
        shadowRadius: 8,
        elevation: 5,
    },
    iconGradient: {
        width: 40,
        height: 40,
        borderRadius: 20,
        alignItems: 'center',
        justifyContent: 'center',
    },
    tabLabel: {
        fontSize: 10,
        fontWeight: '600',
        color: '#808080',
        marginTop: 2,
        letterSpacing: 0.2,
    },
    tabLabelFocused: {
        color: '#FFFFFF',
        fontWeight: '700',
    },
});
