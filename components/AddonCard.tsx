import { AddonCategory, AddonManifest } from '@/types/addon';
import { LinearGradient } from 'expo-linear-gradient';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import LiquidGlass from './LiquidGlass';
import { Ionicons } from '@expo/vector-icons';
import { BlurView } from 'expo-blur';

interface AddonCardProps {
    addon: AddonManifest;
    isInstalled?: boolean;
    onInstall?: () => void;
    onUninstall?: () => void;
    onConfigure?: () => void;
}

const getCategoryColor = (category: AddonCategory): string => {
    switch (category) {
        case AddonCategory.INTEGRATION:
            return '#3B82F6';
        case AddonCategory.THEME:
            return '#A855F7';
        case AddonCategory.METADATA:
            return '#F59E0B';
        case AddonCategory.FEATURE:
            return '#10B981';
        case AddonCategory.SOCIAL:
            return '#EC4899';
        default:
            return '#6B7280';
    }
};

const getCategoryLabel = (category: AddonCategory): string => {
    switch (category) {
        case AddonCategory.INTEGRATION:
            return 'Integration';
        case AddonCategory.THEME:
            return 'Theme';
        case AddonCategory.METADATA:
            return 'Metadata';
        case AddonCategory.FEATURE:
            return 'Feature';
        case AddonCategory.SOCIAL:
            return 'Social';
        default:
            return 'Unknown';
    }
};

export default function AddonCard({ addon, isInstalled, onInstall, onUninstall, onConfigure }: AddonCardProps) {
    const categoryColor = getCategoryColor(addon.category);

    return (
        <View style={styles.cardContainer}>
            <BlurView intensity={80} tint="dark" style={styles.cardBlur}>
                <View style={styles.cardContent}>
                    {/* Header */}
                    <View style={styles.header}>
                        <View style={styles.headerLeft}>
                            <View style={[styles.iconContainer, { backgroundColor: categoryColor + '20' }]}>
                                <Text style={styles.iconEmoji}>{addon.icon}</Text>
                            </View>
                            <View style={styles.headerText}>
                                <Text style={styles.addonName} numberOfLines={1}>
                                    {addon.name}
                                </Text>
                                <View style={styles.metaRow}>
                                    <Text style={styles.metaText}>v{addon.version}</Text>
                                    <View style={styles.metaDot} />
                                    <Text style={styles.metaText}>{addon.author}</Text>
                                </View>
                            </View>
                        </View>
                        <View style={[styles.categoryBadge, { borderColor: categoryColor }]}>
                            <LinearGradient
                                colors={[categoryColor + '30', categoryColor + '10']}
                                style={styles.categoryGradient}
                                start={{ x: 0, y: 0 }}
                                end={{ x: 1, y: 1 }}
                            >
                                <Text style={[styles.categoryText, { color: categoryColor }]}>
                                    {getCategoryLabel(addon.category)}
                                </Text>
                            </LinearGradient>
                        </View>
                    </View>

                    {/* Description */}
                    <Text style={styles.description} numberOfLines={2}>
                        {addon.description}
                    </Text>

                    {/* Capabilities */}
                    {addon.capabilities && addon.capabilities.length > 0 && (
                        <View style={styles.capabilitiesContainer}>
                            <Text style={styles.capabilitiesTitle}>Features:</Text>
                            <View style={styles.capabilitiesList}>
                                {addon.capabilities.slice(0, 3).map((cap) => (
                                    <View key={cap.id} style={styles.capabilityItem}>
                                        <Ionicons name="checkmark-circle" size={14} color="#E50914" />
                                        <Text style={styles.capabilityText} numberOfLines={1}>
                                            {cap.name}
                                        </Text>
                                    </View>
                                ))}
                            </View>
                        </View>
                    )}

                    {/* Actions */}
                    <View style={styles.actionsContainer}>
                        {isInstalled ? (
                            <>
                                {onConfigure && (
                                    <TouchableOpacity
                                        onPress={onConfigure}
                                        style={styles.actionButton}
                                        activeOpacity={0.8}
                                    >
                                        <BlurView intensity={60} tint="dark" style={styles.configureButton}>
                                            <Ionicons name="settings-outline" size={18} color="#FFFFFF" />
                                            <Text style={styles.configureButtonText}>Configure</Text>
                                        </BlurView>
                                    </TouchableOpacity>
                                )}
                                {onUninstall && (
                                    <TouchableOpacity
                                        onPress={onUninstall}
                                        style={styles.actionButton}
                                        activeOpacity={0.8}
                                    >
                                        <View style={styles.uninstallButton}>
                                            <Ionicons name="trash-outline" size={18} color="#E50914" />
                                            <Text style={styles.uninstallButtonText}>Uninstall</Text>
                                        </View>
                                    </TouchableOpacity>
                                )}
                            </>
                        ) : (
                            onInstall && (
                                <TouchableOpacity
                                    onPress={onInstall}
                                    style={styles.installButton}
                                    activeOpacity={0.8}
                                >
                                    <LinearGradient
                                        colors={['#E50914', '#B20710']}
                                        start={{ x: 0, y: 0 }}
                                        end={{ x: 1, y: 0 }}
                                        style={styles.installButtonGradient}
                                    >
                                        <Ionicons name="download-outline" size={18} color="#FFFFFF" />
                                        <Text style={styles.installButtonText}>Install</Text>
                                    </LinearGradient>
                                </TouchableOpacity>
                            )
                        )}
                    </View>
                </View>
            </BlurView>
        </View>
    );
}

const styles = StyleSheet.create({
    cardContainer: {
        marginBottom: 16,
        borderRadius: 20,
        overflow: 'hidden',
    },
    cardBlur: {
        borderRadius: 20,
        borderWidth: 1,
        borderColor: 'rgba(255, 255, 255, 0.1)',
        overflow: 'hidden',
    },
    cardContent: {
        padding: 20,
    },
    header: {
        flexDirection: 'row',
        alignItems: 'flex-start',
        justifyContent: 'space-between',
        marginBottom: 16,
    },
    headerLeft: {
        flexDirection: 'row',
        alignItems: 'center',
        flex: 1,
        marginRight: 12,
    },
    iconContainer: {
        width: 56,
        height: 56,
        borderRadius: 16,
        alignItems: 'center',
        justifyContent: 'center',
        marginRight: 12,
    },
    iconEmoji: {
        fontSize: 28,
    },
    headerText: {
        flex: 1,
    },
    addonName: {
        fontSize: 18,
        fontWeight: '700',
        color: '#FFFFFF',
        marginBottom: 6,
    },
    metaRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 6,
    },
    metaText: {
        fontSize: 12,
        fontWeight: '500',
        color: '#808080',
    },
    metaDot: {
        width: 3,
        height: 3,
        borderRadius: 1.5,
        backgroundColor: '#808080',
    },
    categoryBadge: {
        borderRadius: 12,
        borderWidth: 1.5,
        overflow: 'hidden',
    },
    categoryGradient: {
        paddingHorizontal: 12,
        paddingVertical: 6,
    },
    categoryText: {
        fontSize: 11,
        fontWeight: '700',
        letterSpacing: 0.3,
    },
    description: {
        fontSize: 14,
        fontWeight: '400',
        color: '#B3B3B3',
        lineHeight: 20,
        marginBottom: 16,
    },
    capabilitiesContainer: {
        marginBottom: 16,
    },
    capabilitiesTitle: {
        fontSize: 12,
        fontWeight: '600',
        color: '#FFFFFF',
        marginBottom: 8,
        letterSpacing: 0.3,
    },
    capabilitiesList: {
        gap: 6,
    },
    capabilityItem: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
    },
    capabilityText: {
        fontSize: 13,
        fontWeight: '400',
        color: '#B3B3B3',
        flex: 1,
    },
    actionsContainer: {
        flexDirection: 'row',
        gap: 10,
    },
    actionButton: {
        flex: 1,
        borderRadius: 14,
        overflow: 'hidden',
    },
    configureButton: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 8,
        paddingVertical: 14,
        paddingHorizontal: 16,
        backgroundColor: 'rgba(255, 255, 255, 0.1)',
        borderWidth: 1,
        borderColor: 'rgba(255, 255, 255, 0.2)',
    },
    configureButtonText: {
        fontSize: 15,
        fontWeight: '600',
        color: '#FFFFFF',
    },
    uninstallButton: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 8,
        paddingVertical: 14,
        paddingHorizontal: 16,
        backgroundColor: 'rgba(229, 9, 20, 0.1)',
        borderWidth: 1,
        borderColor: 'rgba(229, 9, 20, 0.3)',
        borderRadius: 14,
    },
    uninstallButtonText: {
        fontSize: 15,
        fontWeight: '600',
        color: '#E50914',
    },
    installButton: {
        flex: 1,
        borderRadius: 14,
        overflow: 'hidden',
        shadowColor: '#E50914',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.4,
        shadowRadius: 8,
        elevation: 6,
    },
    installButtonGradient: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 8,
        paddingVertical: 14,
        paddingHorizontal: 16,
    },
    installButtonText: {
        fontSize: 15,
        fontWeight: '700',
        color: '#FFFFFF',
        letterSpacing: 0.3,
    },
});
