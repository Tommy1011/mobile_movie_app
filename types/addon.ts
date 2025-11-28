export enum AddonCategory {
    INTEGRATION = 'integration',
    THEME = 'theme',
    METADATA = 'metadata',
    FEATURE = 'feature',
    SOCIAL = 'social',
}

export enum AddonStatus {
    INSTALLED = 'installed',
    AVAILABLE = 'available',
    DISABLED = 'disabled',
}

export interface AddonCapability {
    id: string;
    name: string;
    description: string;
}

export interface AddonManifest {
    id: string;
    name: string;
    version: string;
    description: string;
    author: string;
    icon: string;
    category: AddonCategory;
    capabilities: AddonCapability[];
    configSchema?: AddonConfigSchema;
    requiresAuth?: boolean;
    homepage?: string;
}

export interface AddonConfigSchema {
    [key: string]: {
        type: 'string' | 'number' | 'boolean' | 'select';
        label: string;
        description?: string;
        required?: boolean;
        default?: any;
        options?: { label: string; value: any }[];
    };
}

export interface AddonConfig {
    [key: string]: any;
}

export interface InstalledAddon {
    manifest: AddonManifest;
    status: AddonStatus;
    config: AddonConfig;
    installedAt: string;
    lastUpdated: string;
}

export interface AddonHooks {
    onInstall?: () => Promise<void>;
    onUninstall?: () => Promise<void>;
    onEnable?: () => Promise<void>;
    onDisable?: () => Promise<void>;
    onConfigure?: (config: AddonConfig) => Promise<void>;
}
