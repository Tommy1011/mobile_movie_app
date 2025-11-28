import { ADDON_REGISTRY } from '@/services/addonRegistry';
import { addonStorage } from '@/services/addonStorage';
import { AddonConfig, AddonManifest, AddonStatus, InstalledAddon } from '@/types/addon';
import React, { createContext, ReactNode, useContext, useEffect, useState } from 'react';

interface AddonContextType {
    installedAddons: InstalledAddon[];
    availableAddons: AddonManifest[];
    loading: boolean;
    installAddon: (manifest: AddonManifest) => Promise<void>;
    uninstallAddon: (addonId: string) => Promise<void>;
    enableAddon: (addonId: string) => Promise<void>;
    disableAddon: (addonId: string) => Promise<void>;
    configureAddon: (addonId: string, config: AddonConfig) => Promise<void>;
    getAddonConfig: (addonId: string) => AddonConfig | undefined;
    isAddonInstalled: (addonId: string) => boolean;
    isAddonEnabled: (addonId: string) => boolean;
}

const AddonContext = createContext<AddonContextType | undefined>(undefined);

export const AddonProvider = ({ children }: { children: ReactNode }) => {
    const [installedAddons, setInstalledAddons] = useState<InstalledAddon[]>([]);
    const [loading, setLoading] = useState(true);

    // Load installed addons on mount
    useEffect(() => {
        loadInstalledAddons();
    }, []);

    const loadInstalledAddons = async () => {
        try {
            const addons = await addonStorage.getInstalledAddons();
            setInstalledAddons(addons);
        } catch (error) {
            console.error('Failed to load installed addons:', error);
        } finally {
            setLoading(false);
        }
    };

    const installAddon = async (manifest: AddonManifest) => {
        try {
            const newAddon: InstalledAddon = {
                manifest,
                status: AddonStatus.INSTALLED,
                config: {},
                installedAt: new Date().toISOString(),
                lastUpdated: new Date().toISOString(),
            };

            const updated = [...installedAddons, newAddon];
            await addonStorage.saveInstalledAddons(updated);
            setInstalledAddons(updated);
        } catch (error) {
            console.error('Failed to install addon:', error);
            throw error;
        }
    };

    const uninstallAddon = async (addonId: string) => {
        try {
            const updated = installedAddons.filter(a => a.manifest.id !== addonId);
            await addonStorage.saveInstalledAddons(updated);
            await addonStorage.removeAddon(addonId);
            setInstalledAddons(updated);
        } catch (error) {
            console.error('Failed to uninstall addon:', error);
            throw error;
        }
    };

    const enableAddon = async (addonId: string) => {
        try {
            const updated = installedAddons.map(addon =>
                addon.manifest.id === addonId
                    ? { ...addon, status: AddonStatus.INSTALLED, lastUpdated: new Date().toISOString() }
                    : addon
            );
            await addonStorage.saveInstalledAddons(updated);
            setInstalledAddons(updated);
        } catch (error) {
            console.error('Failed to enable addon:', error);
            throw error;
        }
    };

    const disableAddon = async (addonId: string) => {
        try {
            const updated = installedAddons.map(addon =>
                addon.manifest.id === addonId
                    ? { ...addon, status: AddonStatus.DISABLED, lastUpdated: new Date().toISOString() }
                    : addon
            );
            await addonStorage.saveInstalledAddons(updated);
            setInstalledAddons(updated);
        } catch (error) {
            console.error('Failed to disable addon:', error);
            throw error;
        }
    };

    const configureAddon = async (addonId: string, config: AddonConfig) => {
        try {
            await addonStorage.saveAddonConfig(addonId, config);
            const updated = installedAddons.map(addon =>
                addon.manifest.id === addonId
                    ? { ...addon, config, lastUpdated: new Date().toISOString() }
                    : addon
            );
            await addonStorage.saveInstalledAddons(updated);
            setInstalledAddons(updated);
        } catch (error) {
            console.error('Failed to configure addon:', error);
            throw error;
        }
    };

    const getAddonConfig = (addonId: string): AddonConfig | undefined => {
        const addon = installedAddons.find(a => a.manifest.id === addonId);
        return addon?.config;
    };

    const isAddonInstalled = (addonId: string): boolean => {
        return installedAddons.some(a => a.manifest.id === addonId);
    };

    const isAddonEnabled = (addonId: string): boolean => {
        const addon = installedAddons.find(a => a.manifest.id === addonId);
        return addon?.status === AddonStatus.INSTALLED;
    };

    // Get available addons (not installed)
    const availableAddons = ADDON_REGISTRY.filter(
        addon => !isAddonInstalled(addon.id)
    );

    return (
        <AddonContext.Provider
            value={{
                installedAddons,
                availableAddons,
                loading,
                installAddon,
                uninstallAddon,
                enableAddon,
                disableAddon,
                configureAddon,
                getAddonConfig,
                isAddonInstalled,
                isAddonEnabled,
            }}
        >
            {children}
        </AddonContext.Provider>
    );
};

export const useAddons = () => {
    const context = useContext(AddonContext);
    if (!context) {
        throw new Error('useAddons must be used within an AddonProvider');
    }
    return context;
};
