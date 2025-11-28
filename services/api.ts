
import { cacheData, getCachedData, isOnline } from './offlineService';

export const TMDB_CONFIG = {
    BASE_URL: 'https://api.themoviedb.org/3',
    API_KEY: process.env.EXPO_PUBLIC_MOVIE_API_KEY,
    headers: {
        accept: 'application/json',
        Authorization: `Bearer ${process.env.EXPO_PUBLIC_MOVIE_API_KEY}`
    }
}

const fetchWithCache = async (endpoint: string) => {
    const online = await isOnline();

    if (online) {
        try {
            const response = await fetch(endpoint, {
                method: 'GET',
                headers: TMDB_CONFIG.headers,
            });

            if (!response.ok) {
                throw new Error(`Failed to fetch: ${response.statusText}`);
            }

            const data = await response.json();
            await cacheData(endpoint, data);
            return data;
        } catch (error) {
            console.warn('Network request failed, trying cache...', error);
            // Fallback to cache if network fails but we thought we were online
            const cached = await getCachedData(endpoint);
            if (cached) return cached;
            throw error;
        }
    } else {
        const cached = await getCachedData(endpoint);
        if (cached) return cached;
        throw new Error('Offline and no cached data available');
    }
};

export const fetchMovies = async (query: string) => {
    const endpoint = query
        ? `${TMDB_CONFIG.BASE_URL}/search/movie?query=${encodeURIComponent(query)}`
        : `${TMDB_CONFIG.BASE_URL}/discover/movie?sort_by=popularity.desc`;

    const data = await fetchWithCache(endpoint);
    return data?.results || [];
}

// /discover/movie

export const fetchMovieDetails = async (id: number) => {
    const data = await fetchWithCache(`${TMDB_CONFIG.BASE_URL}/movie/${id}`);
    return data;
};

export const fetchTopRatedMovies = async () => {
    const data = await fetchWithCache(`${TMDB_CONFIG.BASE_URL}/movie/top_rated`);
    return data?.results || [];
};

export const fetchUpcomingMovies = async () => {
    const data = await fetchWithCache(`${TMDB_CONFIG.BASE_URL}/movie/upcoming`);
    return data?.results || [];
};

export const fetchNowPlayingMovies = async () => {
    const data = await fetchWithCache(`${TMDB_CONFIG.BASE_URL}/movie/now_playing`);
    return data?.results || [];
};

export const fetchMoviesByGenre = async (genreIds: string) => {
    const data = await fetchWithCache(`${TMDB_CONFIG.BASE_URL}/discover/movie?with_genres=${genreIds}&sort_by=popularity.desc`);
    return data?.results || [];
};

export const fetchWatchProviders = async (id: number) => {
    const data = await fetchWithCache(`${TMDB_CONFIG.BASE_URL}/movie/${id}/watch/providers`);
    return data?.results?.US || null; // Defaulting to US for now
};

export const fetchTrendingMovies = async () => {
    const data = await fetchWithCache(`${TMDB_CONFIG.BASE_URL}/trending/movie/week`);
    return data?.results || [];
};
