import AddonCard from '@/components/AddonCard';
import AddonConfigModal from '@/components/AddonConfigModal';
import { icons } from '@/constants/icons';
import { images } from '@/constants/images';
import { useAddons } from '@/context/AddonContext';
import { AddonManifest } from '@/types/addon';
import { LinearGradient } from 'expo-linear-gradient';
import { useState } from 'react';
import { ActivityIndicator, ScrollView, StatusBar, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { BlurView } from 'expo-blur';
import Animated, { FadeInDown, FadeInUp } from 'react-native-reanimated';

export default function Addons() {
    const { installedAddons, availableAddons, loading, installAddon, uninstallAddon, configureAddon, getAddonConfig } = useAddons();
    const [activeTab, setActiveTab] = useState<'installed' | 'discover'>('discover');
    const [configModalVisible, setConfigModalVisible] = useState(false);
    const [selectedAddon, setSelectedAddon] = useState<AddonManifest | null>(null);

    const handleInstall = async (addon: any) => {
        try {
            await installAddon(addon);
        } catch (error) {
            console.error('Failed to install addon:', error);
        }
    };

    const handleUninstall = async (addonId: string) => {
        try {
            await uninstallAddon(addonId);
        } catch (error) {
            console.error('Failed to uninstall addon:', error);
        }
    };

    return (
        <View style={styles.container}>
            <StatusBar barStyle="light-content" backgroundColor="#000000" translucent />
            
            {/* Futuristic Background */}
            <View style={styles.background}>
                <LinearGradient
                    colors={['#000000', '#0A0A0A', '#000000']}
                    style={StyleSheet.absoluteFill}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 1 }}
                />
            </View>

            <ScrollView 
                showsVerticalScrollIndicator={false} 
                contentContainerStyle={styles.scrollContent}
            >
                {/* Modern Header */}
                <Animated.View 
                    entering={FadeInDown.delay(100).springify()}
                    style={styles.header}
                >
                    <BlurView intensity={100} tint="dark" style={styles.headerBlur}>
                        <View style={styles.headerContent}>
                            <View style={styles.logoContainer}>
                                <LinearGradient
                                    colors={['#E50914', '#B20710']}
                                    style={styles.logoGradient}
                                    start={{ x: 0, y: 0 }}
                                    end={{ x: 1, y: 1 }}
                                >
                                    <Ionicons name="apps" size={24} color="#FFFFFF" />
                                </LinearGradient>
                            </View>
                            <View style={styles.headerText}>
                                <Text style={styles.title}>Addons</Text>
                                <Text style={styles.subtitle}>Extend your movie experience</Text>
                            </View>
                        </View>
                    </BlurView>
                </Animated.View>

                {/* Modern Tab Switcher */}
                <Animated.View 
                    entering={FadeInUp.delay(200).springify()}
                    style={styles.tabContainer}
                >
                    <BlurView intensity={80} tint="dark" style={styles.tabBlur}>
                        <View style={styles.tabContent}>
                            <TouchableOpacity 
                                onPress={() => setActiveTab('discover')} 
                                style={[styles.tabButton, activeTab === 'discover' && styles.tabButtonActive]}
                                activeOpacity={0.7}
                            >
                                {activeTab === 'discover' && (
                                    <LinearGradient
                                        colors={['#E50914', '#B20710']}
                                        style={styles.tabGradient}
                                        start={{ x: 0, y: 0 }}
                                        end={{ x: 1, y: 0 }}
                                    />
                                )}
                                <View style={styles.tabButtonContent}>
                                    <Ionicons 
                                        name="compass-outline" 
                                        size={18} 
                                        color={activeTab === 'discover' ? '#FFFFFF' : '#808080'} 
                                    />
                                    <Text style={[
                                        styles.tabText,
                                        activeTab === 'discover' && styles.tabTextActive
                                    ]}>
                                        Discover
                                    </Text>
                                </View>
                            </TouchableOpacity>

                            <TouchableOpacity 
                                onPress={() => setActiveTab('installed')} 
                                style={[styles.tabButton, activeTab === 'installed' && styles.tabButtonActive]}
                                activeOpacity={0.7}
                            >
                                {activeTab === 'installed' && (
                                    <LinearGradient
                                        colors={['#E50914', '#B20710']}
                                        style={styles.tabGradient}
                                        start={{ x: 0, y: 0 }}
                                        end={{ x: 1, y: 0 }}
                                    />
                                )}
                                <View style={styles.tabButtonContent}>
                                    <Ionicons 
                                        name="checkmark-circle-outline" 
                                        size={18} 
                                        color={activeTab === 'installed' ? '#FFFFFF' : '#808080'} 
                                    />
                                    <Text style={[
                                        styles.tabText,
                                        activeTab === 'installed' && styles.tabTextActive
                                    ]}>
                                        Installed ({installedAddons.length})
                                    </Text>
                                </View>
                            </TouchableOpacity>
                        </View>
                    </BlurView>
                </Animated.View>

                {/* Content Area */}
                <View style={styles.contentArea}>
                    {loading ? (
                        <Animated.View 
                            entering={FadeInUp.delay(300).springify()}
                            style={styles.loadingContainer}
                        >
                            <ActivityIndicator size="large" color="#E50914" />
                            <Text style={styles.loadingText}>Loading addons...</Text>
                        </Animated.View>
                    ) : activeTab === 'discover' ? (
                        <>
                            {availableAddons.length === 0 ? (
                                <Animated.View 
                                    entering={FadeInUp.delay(300).springify()}
                                    style={styles.emptyContainer}
                                >
                                    <View style={styles.emptyIconContainer}>
                                        <LinearGradient
                                            colors={['#E50914', '#B20710']}
                                            style={styles.emptyIconGradient}
                                            start={{ x: 0, y: 0 }}
                                            end={{ x: 1, y: 1 }}
                                        >
                                            <Ionicons name="checkmark-circle" size={48} color="#FFFFFF" />
                                        </LinearGradient>
                                    </View>
                                    <Text style={styles.emptyTitle}>All Addons Installed!</Text>
                                    <Text style={styles.emptyMessage}>
                                        You've installed all available addons. Check back later for new additions! 🎉
                                    </Text>
                                </Animated.View>
                            ) : (
                                availableAddons.map((addon, index) => (
                                    <Animated.View
                                        key={addon.id}
                                        entering={FadeInUp.delay(300 + index * 100).springify()}
                                    >
                                        <AddonCard 
                                            addon={addon} 
                                            isInstalled={false} 
                                            onInstall={() => handleInstall(addon)} 
                                        />
                                    </Animated.View>
                                ))
                            )}
                        </>
                    ) : (
                        <>
                            {installedAddons.length === 0 ? (
                                <Animated.View 
                                    entering={FadeInUp.delay(300).springify()}
                                    style={styles.emptyContainer}
                                >
                                    <View style={styles.emptyIconContainer}>
                                        <LinearGradient
                                            colors={['rgba(229, 9, 20, 0.2)', 'rgba(178, 7, 16, 0.1)']}
                                            style={styles.emptyIconGradient}
                                            start={{ x: 0, y: 0 }}
                                            end={{ x: 1, y: 1 }}
                                        >
                                            <Ionicons name="extension-puzzle-outline" size={48} color="#E50914" />
                                        </LinearGradient>
                                    </View>
                                    <Text style={styles.emptyTitle}>No Addons Installed</Text>
                                    <Text style={styles.emptyMessage}>
                                        Browse the Discover tab to find addons that enhance your movie experience
                                    </Text>
                                    <TouchableOpacity 
                                        onPress={() => setActiveTab('discover')} 
                                        activeOpacity={0.8}
                                        style={styles.browseButton}
                                    >
                                        <LinearGradient 
                                            colors={['#E50914', '#B20710']} 
                                            start={{ x: 0, y: 0 }} 
                                            end={{ x: 1, y: 0 }} 
                                            style={styles.browseButtonGradient}
                                        >
                                            <Ionicons name="compass" size={20} color="#FFFFFF" style={{ marginRight: 8 }} />
                                            <Text style={styles.browseButtonText}>Browse Addons</Text>
                                        </LinearGradient>
                                    </TouchableOpacity>
                                </Animated.View>
                            ) : (
                                installedAddons.map(({ manifest }, index) => (
                                    <Animated.View
                                        key={manifest.id}
                                        entering={FadeInUp.delay(300 + index * 100).springify()}
                                    >
                                        <AddonCard
                                            addon={manifest}
                                            isInstalled={true}
                                            onUninstall={() => handleUninstall(manifest.id)}
                                            onConfigure={() => {
                                                setSelectedAddon(manifest);
                                                setConfigModalVisible(true);
                                            }}
                                        />
                                    </Animated.View>
                                ))
                            )}
                        </>
                    )}
                </View>
            </ScrollView>

            <AddonConfigModal
                visible={configModalVisible}
                addon={selectedAddon}
                currentConfig={selectedAddon ? getAddonConfig(selectedAddon.id) || {} : {}}
                onSave={async (config) => {
                    if (selectedAddon) {
                        await configureAddon(selectedAddon.id, config);
                    }
                }}
                onClose={() => {
                    setConfigModalVisible(false);
                    setSelectedAddon(null);
                }}
            />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#000000',
    },
    background: {
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundColor: '#000000',
    },
    scrollContent: {
        paddingBottom: 120,
    },
    header: {
        paddingTop: 60,
        paddingBottom: 20,
        paddingHorizontal: 20,
        zIndex: 10,
    },
    headerBlur: {
        borderRadius: 20,
        overflow: 'hidden',
        borderWidth: 1,
        borderColor: 'rgba(255, 255, 255, 0.1)',
        padding: 16,
    },
    headerContent: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 16,
    },
    logoContainer: {
        shadowColor: '#E50914',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.5,
        shadowRadius: 8,
        elevation: 8,
    },
    logoGradient: {
        width: 48,
        height: 48,
        borderRadius: 24,
        alignItems: 'center',
        justifyContent: 'center',
    },
    headerText: {
        flex: 1,
    },
    title: {
        fontSize: 28,
        fontWeight: '800',
        color: '#FFFFFF',
        marginBottom: 4,
        letterSpacing: 0.5,
    },
    subtitle: {
        fontSize: 14,
        fontWeight: '400',
        color: '#B3B3B3',
    },
    tabContainer: {
        paddingHorizontal: 20,
        marginBottom: 24,
    },
    tabBlur: {
        borderRadius: 16,
        overflow: 'hidden',
        borderWidth: 1,
        borderColor: 'rgba(255, 255, 255, 0.1)',
        padding: 4,
    },
    tabContent: {
        flexDirection: 'row',
        gap: 4,
    },
    tabButton: {
        flex: 1,
        borderRadius: 12,
        overflow: 'hidden',
        position: 'relative',
    },
    tabButtonActive: {
        shadowColor: '#E50914',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.3,
        shadowRadius: 4,
        elevation: 4,
    },
    tabGradient: {
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
    },
    tabButtonContent: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 8,
        paddingVertical: 14,
        paddingHorizontal: 12,
    },
    tabText: {
        fontSize: 15,
        fontWeight: '600',
        color: '#808080',
    },
    tabTextActive: {
        color: '#FFFFFF',
        fontWeight: '700',
    },
    contentArea: {
        paddingHorizontal: 20,
    },
    loadingContainer: {
        paddingVertical: 60,
        alignItems: 'center',
    },
    loadingText: {
        color: '#FFFFFF',
        marginTop: 16,
        fontSize: 16,
        fontWeight: '500',
    },
    emptyContainer: {
        paddingVertical: 60,
        paddingHorizontal: 32,
        alignItems: 'center',
    },
    emptyIconContainer: {
        marginBottom: 24,
        shadowColor: '#E50914',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 12,
        elevation: 8,
    },
    emptyIconGradient: {
        width: 100,
        height: 100,
        borderRadius: 50,
        alignItems: 'center',
        justifyContent: 'center',
        borderWidth: 2,
        borderColor: 'rgba(229, 9, 20, 0.3)',
    },
    emptyTitle: {
        fontSize: 24,
        fontWeight: '700',
        color: '#FFFFFF',
        marginBottom: 12,
        textAlign: 'center',
    },
    emptyMessage: {
        fontSize: 16,
        fontWeight: '400',
        color: '#B3B3B3',
        textAlign: 'center',
        lineHeight: 24,
        marginBottom: 32,
    },
    browseButton: {
        borderRadius: 16,
        overflow: 'hidden',
        shadowColor: '#E50914',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.4,
        shadowRadius: 12,
        elevation: 8,
    },
    browseButtonGradient: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        paddingVertical: 16,
        paddingHorizontal: 32,
    },
    browseButtonText: {
        color: '#FFFFFF',
        fontSize: 16,
        fontWeight: '700',
        letterSpacing: 0.3,
    },
});
