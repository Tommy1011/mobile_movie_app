import { getSavedMovies, SavedMovie, saveMovie, unsaveMovie } from '@/services/storage';
import React, { createContext, useContext, useEffect, useState } from 'react';

interface SavedMoviesContextType {
    savedMovies: SavedMovie[];
    saveMovieToList: (movie: SavedMovie) => Promise<void>;
    unsaveMovieFromList: (id: number) => Promise<void>;
    isMovieSaved: (id: number) => boolean;
    refreshSavedMovies: () => Promise<void>;
}

const SavedMoviesContext = createContext<SavedMoviesContextType | undefined>(undefined);

export const SavedMoviesProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [savedMovies, setSavedMovies] = useState<SavedMovie[]>([]);

    const loadSavedMovies = async () => {
        const movies = await getSavedMovies();
        setSavedMovies(movies);
    };

    useEffect(() => {
        loadSavedMovies();
    }, []);

    const saveMovieToList = async (movie: SavedMovie) => {
        await saveMovie(movie);
        await loadSavedMovies();
    };

    const unsaveMovieFromList = async (id: number) => {
        await unsaveMovie(id);
        await loadSavedMovies();
    };

    const isMovieSavedCheck = (id: number): boolean => {
        return savedMovies.some(m => m.id === id);
    };

    const refreshSavedMovies = async () => {
        await loadSavedMovies();
    };

    return (
        <SavedMoviesContext.Provider
            value={{
                savedMovies,
                saveMovieToList,
                unsaveMovieFromList,
                isMovieSaved: isMovieSavedCheck,
                refreshSavedMovies,
            }}
        >
            {children}
        </SavedMoviesContext.Provider>
    );
};

export const useSavedMovies = () => {
    const context = useContext(SavedMoviesContext);
    if (!context) {
        throw new Error('useSavedMovies must be used within SavedMoviesProvider');
    }
    return context;
};
