import AsyncStorage from '@react-native-async-storage/async-storage';

const SAVED_MOVIES_KEY = '@saved_movies';

export interface SavedMovie {
    id: number;
    title: string;
    poster_path: string;
    vote_average: number;
    release_date?: string;
}

export const getSavedMovies = async (): Promise<SavedMovie[]> => {
    try {
        const savedMovies = await AsyncStorage.getItem(SAVED_MOVIES_KEY);
        return savedMovies ? JSON.parse(savedMovies) : [];
    } catch (error) {
        console.error('Error getting saved movies:', error);
        return [];
    }
};

export const saveMovie = async (movie: SavedMovie): Promise<void> => {
    try {
        const savedMovies = await getSavedMovies();
        const isAlreadySaved = savedMovies.some(m => m.id === movie.id);

        if (!isAlreadySaved) {
            const updatedMovies = [...savedMovies, movie];
            await AsyncStorage.setItem(SAVED_MOVIES_KEY, JSON.stringify(updatedMovies));
        }
    } catch (error) {
        console.error('Error saving movie:', error);
    }
};

export const unsaveMovie = async (id: number): Promise<void> => {
    try {
        const savedMovies = await getSavedMovies();
        const updatedMovies = savedMovies.filter(m => m.id !== id);
        await AsyncStorage.setItem(SAVED_MOVIES_KEY, JSON.stringify(updatedMovies));
    } catch (error) {
        console.error('Error unsaving movie:', error);
    }
};

export const isMovieSaved = async (id: number): Promise<boolean> => {
    try {
        const savedMovies = await getSavedMovies();
        return savedMovies.some(m => m.id === id);
    } catch (error) {
        console.error('Error checking if movie is saved:', error);
        return false;
    }
};
