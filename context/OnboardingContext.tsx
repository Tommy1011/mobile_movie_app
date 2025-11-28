import AsyncStorage from '@react-native-async-storage/async-storage';
import React, { createContext, useContext, useEffect, useState } from 'react';

type OnboardingContextType = {
    isFirstLaunch: boolean;
    isLoading: boolean;
    completeOnboarding: () => Promise<void>;
};

const OnboardingContext = createContext<OnboardingContextType | undefined>(undefined);

export const OnboardingProvider = ({ children }: { children: React.ReactNode }) => {
    const [isFirstLaunch, setIsFirstLaunch] = useState(false);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        checkOnboardingStatus();
    }, []);

    const checkOnboardingStatus = async () => {
        try {
            const value = await AsyncStorage.getItem('hasLaunched');
            setIsFirstLaunch(value === null);
        } catch (error) {
            console.error('Error checking onboarding status:', error);
            setIsFirstLaunch(false);
        } finally {
            setIsLoading(false);
        }
    };

    const completeOnboarding = async () => {
        try {
            await AsyncStorage.setItem('hasLaunched', 'true');
            setIsFirstLaunch(false);
        } catch (error) {
            console.error('Error saving onboarding status:', error);
        }
    };

    return (
        <OnboardingContext.Provider value={{ isFirstLaunch, isLoading, completeOnboarding }}>
            {children}
        </OnboardingContext.Provider>
    );
};

export const useOnboarding = () => {
    const context = useContext(OnboardingContext);
    if (!context) {
        throw new Error('useOnboarding must be used within an OnboardingProvider');
    }
    return context;
};
