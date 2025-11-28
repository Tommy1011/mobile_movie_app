import { AddonConfig, InstalledAddon } from '@/types/addon';
import AsyncStorage from '@react-native-async-storage/async-storage';

const STORAGE_KEY = '@addons';
const CONFIG_KEY = '@addon_configs';

export const addonStorage = {
    // Get all installed addons
    async getInstalledAddons(): Promise<InstalledAddon[]> {
        try {
            const data = await AsyncStorage.getItem(STORAGE_KEY);
            return data ? JSON.parse(data) : [];
        } catch (error) {
            console.error('Failed to load installed addons:', error);
            return [];
        }
    },

    // Save installed addons
    async saveInstalledAddons(addons: InstalledAddon[]): Promise<void> {
        try {
            await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(addons));
        } catch (error) {
            console.error('Failed to save installed addons:', error);
            throw error;
        }
    },

    // Get addon configuration
    async getAddonConfig(addonId: string): Promise<AddonConfig | null> {
        try {
            const data = await AsyncStorage.getItem(`${CONFIG_KEY}_${addonId}`);
            return data ? JSON.parse(data) : null;
        } catch (error) {
            console.error(`Failed to load config for addon ${addonId}:`, error);
            return null;
        }
    },

    // Save addon configuration
    async saveAddonConfig(addonId: string, config: AddonConfig): Promise<void> {
        try {
            await AsyncStorage.setItem(`${CONFIG_KEY}_${addonId}`, JSON.stringify(config));
        } catch (error) {
            console.error(`Failed to save config for addon ${addonId}:`, error);
            throw error;
        }
    },

    // Remove addon data
    async removeAddon(addonId: string): Promise<void> {
        try {
            await AsyncStorage.removeItem(`${CONFIG_KEY}_${addonId}`);
        } catch (error) {
            console.error(`Failed to remove addon ${addonId}:`, error);
            throw error;
        }
    },

    // Clear all addon data (for debugging)
    async clearAll(): Promise<void> {
        try {
            await AsyncStorage.removeItem(STORAGE_KEY);
            const keys = await AsyncStorage.getAllKeys();
            const configKeys = keys.filter(key => key.startsWith(CONFIG_KEY));
            await AsyncStorage.multiRemove(configKeys);
        } catch (error) {
            console.error('Failed to clear addon data:', error);
            throw error;
        }
    },
};
