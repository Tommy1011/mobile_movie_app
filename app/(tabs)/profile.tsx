import TriviaModal from "@/components/TriviaModal";
import { useAuth } from "@/context/AuthContext";
import { BADGES, getStats, getUnlockedBadges, UserStats } from "@/services/badgeService";
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from "expo-linear-gradient";
import { useFocusEffect, useRouter } from "expo-router";
import React, { useCallback, useState } from "react";
import { Alert, Platform, SafeAreaView, ScrollView, StatusBar, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import Animated, { FadeInDown, FadeInUp } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

const Profile = () => {
  const { user, logout } = useAuth();
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const [triviaVisible, setTriviaVisible] = useState(false);
  const [stats, setStats] = useState<UserStats | null>(null);
  const [unlockedBadges, setUnlockedBadges] = useState<string[]>([]);

  useFocusEffect(
    useCallback(() => {
      loadData();
    }, [])
  );

  const loadData = async () => {
    const s = await getStats();
    const b = await getUnlockedBadges();
    setStats(s);
    setUnlockedBadges(b);
  };

  const handleLogout = () => {
    Alert.alert(
      'Sign Out',
      'Are you sure you want to sign out?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Sign Out',
          style: 'destructive',
          onPress: async () => {
            await logout();
          },
        },
      ]
    );
  };

  const getJoinDate = () => {
    if (!user?.metadata?.creationTime) return 'Recently';
    const date = new Date(user.metadata.creationTime);
    return date.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
  };

  const getUserDisplayName = () => {
    if (user?.displayName) return user.displayName;
    if (user?.email) return user.email.split('@')[0];
    return 'Movie Fan';
  };

  const getUserInitials = () => {
    const name = getUserDisplayName();
    return name
      .split(' ')
      .map(n => n[0])
      .join('')
      .toUpperCase()
      .slice(0, 2);
  };

  if (!user) {
    return (
      <View style={styles.container}>
        <StatusBar barStyle="light-content" backgroundColor="#000000" />
        <LinearGradient
          colors={['#000000', '#1A1A1A']}
          style={StyleSheet.absoluteFill}
        />
        <SafeAreaView style={[styles.safeArea, { paddingTop: Platform.OS === 'android' ? insets.top : 0 }]}>
          <ScrollView 
            contentContainerStyle={[
              styles.scrollContent,
              { paddingBottom: Platform.OS === 'android' ? Math.max(insets.bottom, 100) : 100 }
            ]}
            showsVerticalScrollIndicator={false}
          >
            <Animated.View 
              entering={FadeInDown.delay(200).springify()}
              style={styles.signInContainer}
            >
              <View style={styles.signInIconContainer}>
                <LinearGradient
                  colors={['#E50914', '#B20710']}
                  style={styles.signInIconGradient}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 1 }}
                >
                  <Ionicons name="person-outline" size={64} color="#FFFFFF" />
                </LinearGradient>
              </View>

              <Text style={styles.signInTitle}>Welcome to MovieFlix</Text>
              <Text style={styles.signInSubtitle}>
                Sign in to track your movie journey, earn badges, and unlock exclusive features
              </Text>

              <TouchableOpacity
                onPress={() => router.push('/(auth)/login')}
                activeOpacity={0.8}
                style={styles.signInButton}
              >
                <LinearGradient
                  colors={['#E50914', '#B20710']}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 0 }}
                  style={styles.signInButtonGradient}
                >
                  <Text style={styles.signInButtonText}>Sign In</Text>
                  <Ionicons name="arrow-forward" size={20} color="#FFFFFF" style={{ marginLeft: 8 }} />
                </LinearGradient>
              </TouchableOpacity>

              <TouchableOpacity
                onPress={() => router.push('/(auth)/sign-up')}
                style={styles.signUpButton}
                activeOpacity={0.7}
              >
                <Text style={styles.signUpButtonText}>Create Account</Text>
              </TouchableOpacity>
            </Animated.View>
          </ScrollView>
        </SafeAreaView>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#000000" />
      <LinearGradient
        colors={['#000000', '#1A1A1A']}
        style={StyleSheet.absoluteFill}
      />
        <SafeAreaView style={[styles.safeArea, { paddingTop: Platform.OS === 'android' ? insets.top : 0 }]}>
          <ScrollView 
            contentContainerStyle={[
              styles.scrollContent,
              { paddingBottom: Platform.OS === 'android' ? Math.max(insets.bottom, 100) : 100 }
            ]}
            showsVerticalScrollIndicator={false}
          >
          {/* Profile Header */}
          <Animated.View 
            entering={FadeInDown.delay(200).springify()}
            style={styles.profileHeader}
          >
            <View style={styles.avatarContainer}>
              <LinearGradient
                colors={['#E50914', '#B20710']}
                style={styles.avatarGradient}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
              >
                <Text style={styles.avatarText}>{getUserInitials()}</Text>
              </LinearGradient>
            </View>

            <Text style={styles.userName}>{getUserDisplayName()}</Text>
            <Text style={styles.userEmail}>{user.email}</Text>
            <Text style={styles.joinDate}>Member since {getJoinDate()}</Text>
          </Animated.View>

          {/* Stats Section */}
          <Animated.View entering={FadeInUp.delay(300).springify()}>
            <Text style={styles.sectionTitle}>Your Stats</Text>
            <View style={styles.statsGrid}>
              <View style={styles.statCard}>
                <LinearGradient
                  colors={['rgba(229, 9, 20, 0.2)', 'rgba(178, 7, 16, 0.1)']}
                  style={styles.statCardGradient}
                >
                  <Ionicons name="film" size={32} color="#E50914" />
                  <Text style={styles.statValue}>{stats?.movies_watched || 0}</Text>
                  <Text style={styles.statLabel}>Movies Watched</Text>
                </LinearGradient>
              </View>

              <View style={styles.statCard}>
                <LinearGradient
                  colors={['rgba(229, 9, 20, 0.2)', 'rgba(178, 7, 16, 0.1)']}
                  style={styles.statCardGradient}
                >
                  <Ionicons name="trophy" size={32} color="#E50914" />
                  <Text style={styles.statValue}>{unlockedBadges.length}</Text>
                  <Text style={styles.statLabel}>Badges Earned</Text>
                </LinearGradient>
              </View>

              <View style={styles.statCard}>
                <LinearGradient
                  colors={['rgba(229, 9, 20, 0.2)', 'rgba(178, 7, 16, 0.1)']}
                  style={styles.statCardGradient}
                >
                  <Ionicons name="flame" size={32} color="#E50914" />
                  <Text style={styles.statValue}>{stats?.trivia_streak || 0}</Text>
                  <Text style={styles.statLabel}>Trivia Streak</Text>
                </LinearGradient>
              </View>

              <View style={styles.statCard}>
                <LinearGradient
                  colors={['rgba(229, 9, 20, 0.2)', 'rgba(178, 7, 16, 0.1)']}
                  style={styles.statCardGradient}
                >
                  <Ionicons name="star" size={32} color="#E50914" />
                  <Text style={styles.statValue}>{stats?.trivia_wins || 0}</Text>
                  <Text style={styles.statLabel}>Trivia Wins</Text>
                </LinearGradient>
              </View>
            </View>
          </Animated.View>

          {/* Daily Trivia Section */}
          <Animated.View entering={FadeInUp.delay(400).springify()}>
            <Text style={styles.sectionTitle}>Fun Zone</Text>
            <TouchableOpacity
              onPress={() => setTriviaVisible(true)}
              activeOpacity={0.8}
              style={styles.triviaCard}
            >
              <LinearGradient
                colors={['rgba(229, 9, 20, 0.15)', 'rgba(178, 7, 16, 0.1)']}
                style={styles.triviaCardGradient}
              >
                <View style={styles.triviaContent}>
                  <View style={styles.triviaIconContainer}>
                    <Ionicons name="sparkles" size={32} color="#E50914" />
                  </View>
                  <View style={styles.triviaTextContainer}>
                    <Text style={styles.triviaTitle}>Daily Trivia</Text>
                    <Text style={styles.triviaDescription}>Test your movie knowledge and win badges!</Text>
                  </View>
                  <Ionicons name="chevron-forward" size={24} color="#808080" />
                </View>
              </LinearGradient>
            </TouchableOpacity>
          </Animated.View>

          {/* Badges Section */}
          <Animated.View entering={FadeInUp.delay(500).springify()}>
            <View style={styles.badgesHeader}>
              <Text style={styles.sectionTitle}>Achievements</Text>
              <Text style={styles.badgesCount}>{unlockedBadges.length}/{BADGES.length}</Text>
            </View>
            <View style={styles.badgesGrid}>
              {BADGES.map((badge, index) => {
                const isUnlocked = unlockedBadges.includes(badge.id);
                return (
                  <Animated.View
                    key={badge.id}
                    entering={FadeInUp.delay(600 + index * 100).springify()}
                    style={styles.badgeItem}
                  >
                    <View style={[
                      styles.badgeIconContainer,
                      !isUnlocked && styles.badgeIconContainerLocked
                    ]}>
                      {isUnlocked ? (
                        <LinearGradient
                          colors={['#E50914', '#B20710']}
                          style={styles.badgeGradient}
                          start={{ x: 0, y: 0 }}
                          end={{ x: 1, y: 1 }}
                        >
                          <Ionicons 
                            name={badge.icon === 'play' ? 'play' : badge.icon === 'film' ? 'film' : badge.icon === 'trophy' ? 'trophy' : 'star'} 
                            size={28} 
                            color="#FFFFFF" 
                          />
                        </LinearGradient>
                      ) : (
                        <View style={styles.badgeIconLocked}>
                          <Ionicons name="lock-closed" size={24} color="#666" />
                        </View>
                      )}
                    </View>
                    <Text style={[
                      styles.badgeName,
                      !isUnlocked && styles.badgeNameLocked
                    ]}>
                      {badge.name}
                    </Text>
                    {!isUnlocked && (
                      <Text style={styles.badgeLocked}>Locked</Text>
                    )}
                  </Animated.View>
                );
              })}
            </View>
          </Animated.View>

          {/* Account Settings */}
          <Animated.View entering={FadeInUp.delay(700).springify()}>
            <Text style={styles.sectionTitle}>Account</Text>
            <View style={styles.settingsContainer}>
              <TouchableOpacity
                onPress={handleLogout}
                activeOpacity={0.7}
                style={styles.logoutButton}
              >
                <View style={styles.logoutContent}>
                  <Ionicons name="log-out-outline" size={24} color="#E50914" />
                  <Text style={styles.logoutText}>Sign Out</Text>
                </View>
                <Ionicons name="chevron-forward" size={20} color="#808080" />
              </TouchableOpacity>
            </View>
          </Animated.View>
        </ScrollView>
      </SafeAreaView>

      <TriviaModal
        visible={triviaVisible}
        onClose={() => {
          setTriviaVisible(false);
          loadData();
        }}
      />
    </View>
  );
};

export default Profile;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000000',
  },
  safeArea: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 100,
  },
  // Sign In Styles
  signInContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 32,
    paddingVertical: 60,
  },
  signInIconContainer: {
    marginBottom: 32,
  },
  signInIconGradient: {
    width: 120,
    height: 120,
    borderRadius: 60,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#E50914',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.4,
    shadowRadius: 16,
    elevation: 10,
  },
  signInTitle: {
    fontSize: 32,
    fontWeight: '800',
    color: '#FFFFFF',
    textAlign: 'center',
    marginBottom: 12,
    letterSpacing: 0.5,
  },
  signInSubtitle: {
    fontSize: 16,
    fontWeight: '400',
    color: '#B3B3B3',
    textAlign: 'center',
    lineHeight: 24,
    marginBottom: 40,
  },
  signInButton: {
    borderRadius: 16,
    overflow: 'hidden',
    width: '100%',
    marginBottom: 16,
    shadowColor: '#E50914',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.4,
    shadowRadius: 12,
    elevation: 8,
  },
  signInButtonGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 18,
    paddingHorizontal: 32,
  },
  signInButtonText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '700',
    letterSpacing: 0.5,
  },
  signUpButton: {
    paddingVertical: 16,
    width: '100%',
    alignItems: 'center',
  },
  signUpButtonText: {
    color: '#808080',
    fontSize: 16,
    fontWeight: '600',
  },
  // Profile Header Styles
  profileHeader: {
    alignItems: 'center',
    paddingTop: Platform.OS === 'android' ? 10 : 20,
    paddingBottom: Platform.OS === 'android' ? 24 : 32,
    paddingHorizontal: Platform.OS === 'android' ? 20 : 32,
  },
  avatarContainer: {
    marginBottom: 20,
    shadowColor: '#E50914',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 12,
    elevation: 8,
  },
  avatarGradient: {
    width: 100,
    height: 100,
    borderRadius: 50,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 3,
    borderColor: 'rgba(255, 255, 255, 0.1)',
  },
  avatarText: {
    fontSize: 36,
    fontWeight: '800',
    color: '#FFFFFF',
    letterSpacing: 1,
  },
  userName: {
    fontSize: 28,
    fontWeight: '700',
    color: '#FFFFFF',
    marginBottom: 8,
    letterSpacing: 0.5,
  },
  userEmail: {
    fontSize: 16,
    fontWeight: '400',
    color: '#B3B3B3',
    marginBottom: 8,
  },
  joinDate: {
    fontSize: 14,
    fontWeight: '400',
    color: '#808080',
  },
  // Section Styles
  sectionTitle: {
    fontSize: Platform.OS === 'android' ? 20 : 22,
    fontWeight: '700',
    color: '#FFFFFF',
    marginBottom: Platform.OS === 'android' ? 12 : 16,
    paddingHorizontal: Platform.OS === 'android' ? 16 : 20,
    letterSpacing: 0.3,
  },
  // Stats Styles
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: Platform.OS === 'android' ? 12 : 16,
    gap: Platform.OS === 'android' ? 10 : 12,
    marginBottom: Platform.OS === 'android' ? 24 : 32,
  },
  statCard: {
    width: Platform.OS === 'android' ? '48%' : '47%',
    borderRadius: 16,
    overflow: 'hidden',
  },
  statCardGradient: {
    padding: Platform.OS === 'android' ? 16 : 20,
    alignItems: 'center',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: 'rgba(229, 9, 20, 0.2)',
  },
  statValue: {
    fontSize: 32,
    fontWeight: '800',
    color: '#FFFFFF',
    marginTop: 12,
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 12,
    fontWeight: '600',
    color: '#B3B3B3',
    textAlign: 'center',
  },
  // Trivia Styles
  triviaCard: {
    marginHorizontal: Platform.OS === 'android' ? 16 : 20,
    marginBottom: Platform.OS === 'android' ? 24 : 32,
    borderRadius: 16,
    overflow: 'hidden',
  },
  triviaCardGradient: {
    padding: Platform.OS === 'android' ? 16 : 20,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: 'rgba(229, 9, 20, 0.2)',
  },
  triviaContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  triviaIconContainer: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: 'rgba(229, 9, 20, 0.2)',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 16,
  },
  triviaTextContainer: {
    flex: 1,
  },
  triviaTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#FFFFFF',
    marginBottom: 4,
  },
  triviaDescription: {
    fontSize: 14,
    fontWeight: '400',
    color: '#B3B3B3',
  },
  // Badges Styles
  badgesHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    marginBottom: 16,
  },
  badgesCount: {
    fontSize: 14,
    fontWeight: '600',
    color: '#E50914',
  },
  badgesGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: 16,
    gap: 12,
    marginBottom: 32,
  },
  badgeItem: {
    width: Platform.OS === 'android' ? '31%' : '30%',
    alignItems: 'center',
    marginBottom: Platform.OS === 'android' ? 16 : 20,
  },
  badgeIconContainer: {
    width: 80,
    height: 80,
    borderRadius: 40,
    marginBottom: 12,
    overflow: 'hidden',
  },
  badgeIconContainerLocked: {
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderWidth: 2,
    borderColor: 'rgba(255, 255, 255, 0.1)',
  },
  badgeGradient: {
    width: '100%',
    height: '100%',
    alignItems: 'center',
    justifyContent: 'center',
  },
  badgeIconLocked: {
    width: '100%',
    height: '100%',
    alignItems: 'center',
    justifyContent: 'center',
  },
  badgeName: {
    fontSize: 12,
    fontWeight: '600',
    color: '#FFFFFF',
    textAlign: 'center',
    marginBottom: 4,
  },
  badgeNameLocked: {
    color: '#666',
  },
  badgeLocked: {
    fontSize: 10,
    fontWeight: '500',
    color: '#666',
  },
  // Settings Styles
  settingsContainer: {
    paddingHorizontal: Platform.OS === 'android' ? 16 : 20,
    marginBottom: Platform.OS === 'android' ? 24 : 32,
  },
  logoutButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 20,
    borderRadius: 16,
    backgroundColor: 'rgba(229, 9, 20, 0.1)',
    borderWidth: 1,
    borderColor: 'rgba(229, 9, 20, 0.2)',
  },
  logoutContent: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  logoutText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#E50914',
  },
});