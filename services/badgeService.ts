import AsyncStorage from '@react-native-async-storage/async-storage';

export interface Badge {
    id: string;
    name: string;
    description: string;
    icon: string; // We'll use icon names from our icon set
    condition: (stats: UserStats) => boolean;
}

export interface UserStats {
    movies_watched: number;
    trivia_wins: number;
    trivia_streak: number;
    reviews_written: number;
}

const STATS_KEY = 'user_stats';
const BADGES_KEY = 'user_badges';

export const BADGES: Badge[] = [
    {
        id: 'newbie',
        name: 'Newbie Watcher',
        description: 'Watch your first movie.',
        icon: 'play',
        condition: (stats) => stats.movies_watched >= 1
    },
    {
        id: 'cinephile',
        name: 'Cinephile',
        description: 'Watch 10 movies.',
        icon: 'film',
        condition: (stats) => stats.movies_watched >= 10
    },
    {
        id: 'trivia_novice',
        name: 'Trivia Novice',
        description: 'Win a daily trivia game.',
        icon: 'star',
        condition: (stats) => stats.trivia_wins >= 1
    },
    {
        id: 'trivia_master',
        name: 'Trivia Master',
        description: 'Win 5 daily trivia games.',
        icon: 'trophy',
        condition: (stats) => stats.trivia_wins >= 5
    },
    {
        id: 'critic',
        name: 'Film Critic',
        description: 'Save 5 movies to your list.',
        icon: 'save',
        condition: (stats) => stats.reviews_written >= 5 // Reusing this field for saves for now
    }
];

export const getStats = async (): Promise<UserStats> => {
    try {
        const json = await AsyncStorage.getItem(STATS_KEY);
        return json ? JSON.parse(json) : { movies_watched: 0, trivia_wins: 0, trivia_streak: 0, reviews_written: 0 };
    } catch (e) {
        return { movies_watched: 0, trivia_wins: 0, trivia_streak: 0, reviews_written: 0 };
    }
};

export const getUnlockedBadges = async (): Promise<string[]> => {
    try {
        const json = await AsyncStorage.getItem(BADGES_KEY);
        return json ? JSON.parse(json) : [];
    } catch (e) {
        return [];
    }
};

export const incrementStat = async (stat: keyof UserStats, amount: number = 1): Promise<Badge | null> => {
    const stats = await getStats();
    stats[stat] += amount;
    await AsyncStorage.setItem(STATS_KEY, JSON.stringify(stats));

    return checkNewBadges(stats);
};

const checkNewBadges = async (stats: UserStats): Promise<Badge | null> => {
    const unlocked = await getUnlockedBadges();
    let newBadge: Badge | null = null;

    for (const badge of BADGES) {
        if (!unlocked.includes(badge.id) && badge.condition(stats)) {
            unlocked.push(badge.id);
            newBadge = badge;
            // For now, return the first new badge found. In a real app, we might handle multiple.
            break;
        }
    }

    if (newBadge) {
        await AsyncStorage.setItem(BADGES_KEY, JSON.stringify(unlocked));
    }

    return newBadge;
};
