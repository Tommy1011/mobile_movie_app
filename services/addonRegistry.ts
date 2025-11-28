import { AddonCategory, AddonManifest } from '@/types/addon';

// Curated registry of approved, legal addons
export const ADDON_REGISTRY: AddonManifest[] = [
    {
        id: 'trakt-integration',
        name: 'Trakt.tv',
        version: '1.0.0',
        description: 'Track your watched movies, get personalized recommendations, and sync your watch history with Trakt.tv',
        author: 'MovieFlix Team',
        icon: '📊',
        category: AddonCategory.INTEGRATION,
        requiresAuth: true,
        homepage: 'https://trakt.tv',
        capabilities: [
            {
                id: 'sync-history',
                name: 'Sync Watch History',
                description: 'Automatically sync your watched movies to Trakt.tv',
            },
            {
                id: 'recommendations',
                name: 'Personalized Recommendations',
                description: 'Get movie recommendations based on your watch history',
            },
            {
                id: 'stats',
                name: 'Watch Statistics',
                description: 'View detailed statistics about your watching habits',
            },
        ],
        configSchema: {
            autoSync: {
                type: 'boolean',
                label: 'Auto-sync watch history',
                description: 'Automatically sync when you finish watching',
                default: true,
            },
            syncInterval: {
                type: 'select',
                label: 'Sync interval',
                options: [
                    { label: 'Real-time', value: 'realtime' },
                    { label: 'Every hour', value: 'hourly' },
                    { label: 'Daily', value: 'daily' },
                ],
                default: 'realtime',
            },
        },
    },
    {
        id: 'dark-theme-pack',
        name: 'Dark Theme Collection',
        version: '1.0.0',
        description: 'Premium dark themes with beautiful color schemes and gradients',
        author: 'MovieFlix Team',
        icon: '🎨',
        category: AddonCategory.THEME,
        capabilities: [
            {
                id: 'midnight-blue',
                name: 'Midnight Blue',
                description: 'Deep blue theme with purple accents',
            },
            {
                id: 'neon-nights',
                name: 'Neon Nights',
                description: 'Cyberpunk-inspired neon theme',
            },
            {
                id: 'forest-dark',
                name: 'Forest Dark',
                description: 'Dark green nature-inspired theme',
            },
        ],
        configSchema: {
            activeTheme: {
                type: 'select',
                label: 'Active Theme',
                options: [
                    { label: 'Midnight Blue', value: 'midnight-blue' },
                    { label: 'Neon Nights', value: 'neon-nights' },
                    { label: 'Forest Dark', value: 'forest-dark' },
                ],
                default: 'midnight-blue',
            },
        },
    },
    {
        id: 'enhanced-metadata',
        name: 'Enhanced Metadata',
        version: '1.0.0',
        description: 'Additional ratings and information from IMDb, Rotten Tomatoes, and Metacritic',
        author: 'MovieFlix Team',
        icon: '⭐',
        category: AddonCategory.METADATA,
        capabilities: [
            {
                id: 'imdb-ratings',
                name: 'IMDb Ratings',
                description: 'Show IMDb ratings alongside TMDB ratings',
            },
            {
                id: 'rotten-tomatoes',
                name: 'Rotten Tomatoes Scores',
                description: 'Display Tomatometer and Audience scores',
            },
            {
                id: 'metacritic',
                name: 'Metacritic Scores',
                description: 'Show Metascore and user ratings',
            },
        ],
        configSchema: {
            showIMDb: {
                type: 'boolean',
                label: 'Show IMDb ratings',
                default: true,
            },
            showRT: {
                type: 'boolean',
                label: 'Show Rotten Tomatoes',
                default: true,
            },
            showMetacritic: {
                type: 'boolean',
                label: 'Show Metacritic',
                default: false,
            },
        },
    },
    {
        id: 'letterboxd-integration',
        name: 'Letterboxd',
        version: '1.0.0',
        description: 'Connect with Letterboxd to import your watchlist and ratings',
        author: 'MovieFlix Team',
        icon: '📝',
        category: AddonCategory.INTEGRATION,
        requiresAuth: true,
        homepage: 'https://letterboxd.com',
        capabilities: [
            {
                id: 'import-watchlist',
                name: 'Import Watchlist',
                description: 'Sync your Letterboxd watchlist',
            },
            {
                id: 'import-ratings',
                name: 'Import Ratings',
                description: 'Import your movie ratings',
            },
        ],
    },
    {
        id: 'social-sharing',
        name: 'Social Sharing',
        version: '1.0.0',
        description: 'Share your favorite movies and lists with friends',
        author: 'MovieFlix Team',
        icon: '🔗',
        category: AddonCategory.SOCIAL,
        capabilities: [
            {
                id: 'share-lists',
                name: 'Share Lists',
                description: 'Create and share custom movie lists',
            },
            {
                id: 'recommendations',
                name: 'Friend Recommendations',
                description: 'Get recommendations from friends',
            },
        ],
    },
];

export const getAddonById = (id: string): AddonManifest | undefined => {
    return ADDON_REGISTRY.find(addon => addon.id === id);
};

export const getAddonsByCategory = (category: AddonCategory): AddonManifest[] => {
    return ADDON_REGISTRY.filter(addon => addon.category === category);
};
