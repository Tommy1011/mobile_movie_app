import { AddonProvider } from "@/context/AddonContext";
import { AuthProvider, useAuth } from "@/context/AuthContext";
import { OnboardingProvider, useOnboarding } from "@/context/OnboardingContext";
import { SavedMoviesProvider } from "@/context/SavedMoviesContext";
import { Stack, useRouter, useSegments } from "expo-router";
import { useEffect } from "react";
import { ActivityIndicator, View } from "react-native";
import './globals.css';

const MainLayout = () => {
  const { user, loading } = useAuth();
  const { isFirstLaunch, isLoading: isOnboardingLoading } = useOnboarding();
  const segments = useSegments();
  const router = useRouter();

  useEffect(() => {
    if (loading || isOnboardingLoading) return;

    const inAuthGroup = segments[0] === '(auth)';
    const inOnboardingGroup = segments[0] === '(onboarding)';

    if (isFirstLaunch && !inOnboardingGroup) {
      router.replace('/(onboarding)');
    } else if (!isFirstLaunch) {
      if (inOnboardingGroup) {
        // If we are in onboarding but it's not first launch (just finished), go to login or tabs
        if (user) {
          router.replace('/(tabs)');
        } else {
          router.replace('/(auth)/login');
        }
      } else if (!user && !inAuthGroup) {
        router.replace('/(auth)/login');
      } else if (user && inAuthGroup) {
        router.replace('/(tabs)');
      }
    }
  }, [user, loading, segments, isFirstLaunch, isOnboardingLoading]);

  if (loading || isOnboardingLoading) {
    return (
      <View className="flex-1 justify-center items-center bg-primary">
        <ActivityIndicator size="large" color="#FFD700" />
      </View>
    );
  }

  return (
    <SavedMoviesProvider>
      <AddonProvider>
        <Stack>
          <Stack.Screen
            name="(tabs)"
            options={{ headerShown: false }}
          />
          <Stack.Screen
            name="(auth)"
            options={{ headerShown: false }}
          />
          <Stack.Screen
            name="(onboarding)"
            options={{ headerShown: false }}
          />
          <Stack.Screen
            name="movies/[id]"
            options={{ headerShown: false }}
          />
        </Stack>
      </AddonProvider>
    </SavedMoviesProvider>
  );
};

export default function RootLayout() {
  return (
    <OnboardingProvider>
      <AuthProvider>
        <MainLayout />
      </AuthProvider>
    </OnboardingProvider>
  );
}