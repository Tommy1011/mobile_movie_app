import { useEffect, useState } from 'react';

interface ImageColors {
    background: string;
    primary: string;
    secondary: string;
    detail: string;
}

const DEFAULT_COLORS: ImageColors = {
    background: '#161622',
    primary: '#FF9C01',
    secondary: '#1e1e2d',
    detail: '#CDCDE0',
};

export const useImageColors = (imageUrl: string | null) => {
    const [colors, setColors] = useState<ImageColors>(DEFAULT_COLORS);

    useEffect(() => {
        // For now, just use default colors
        // In a production app, you could implement server-side color extraction
        // or use a different approach that doesn't require native modules
        setColors(DEFAULT_COLORS);
    }, [imageUrl]);

    return { colors };
};
